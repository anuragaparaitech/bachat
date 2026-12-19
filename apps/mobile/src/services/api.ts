import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { tokenStorage } from './tokenStorage';

// Android emulator reaches your computer at 10.0.2.2.
// On a real phone use your PC's IP (run `ipconfig`), e.g. http://192.168.1.5:5000/api/v1
// Check the backend port with your backend teammate.
export const API_BASE_URL = __DEV__
  ? 'http://10.0.2.2:5000/api/v1'
  : 'https://your-production-url/api/v1';

export const api = axios.create({ baseURL: API_BASE_URL, timeout: 20000 });

// Called when refresh fails: the app should send the user to Login
let onSessionExpired: () => void = () => {};
export const setSessionExpiredHandler = (fn: () => void) => {
  onSessionExpired = fn;
};

// 1) Add the access token to every request
api.interceptors.request.use(async (config) => {
  const tokens = await tokenStorage.get();
  if (tokens?.accessToken) {
    config.headers.Authorization = `Bearer ${tokens.accessToken}`;
  }
  return config;
});

// 2) Get a new access token (only one refresh at a time)
let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  const tokens = await tokenStorage.get();
  if (!tokens?.refreshToken) throw new Error('No refresh token');
  // plain axios, so this call skips our interceptors
  const res = await axios.post(`${API_BASE_URL}/auth/refresh`, {
    refreshToken: tokens.refreshToken,
  });
  const d = res.data.data; // responses are wrapped: { success, data }
  await tokenStorage.set(d.accessToken, d.refreshToken ?? tokens.refreshToken);
  return d.accessToken;
}

type Retryable = InternalAxiosRequestConfig & { _retry?: boolean };

// 3) On 401: refresh once, then repeat the failed request
api.interceptors.response.use(
  (r) => r,
  async (error: AxiosError) => {
    const original = error.config as Retryable | undefined;
    const isAuthCall = original?.url?.includes('/auth/');

    if (error.response?.status === 401 && original && !original._retry && !isAuthCall) {
      original._retry = true;
      try {
        refreshPromise =
          refreshPromise ??
          refreshAccessToken().finally(() => {
            refreshPromise = null;
          });
        const newToken = await refreshPromise;
        original.headers.Authorization = `Bearer ${newToken}`;
        return api(original);
      } catch {
        await tokenStorage.clear();
        onSessionExpired();
      }
    }
    return Promise.reject(error);
  }
);

// Reads the message from the backend error format
export const getErrorMessage = (e: any, fallback = 'Something went wrong') =>
  e?.response?.data?.error?.message ?? fallback;
