import { api } from "./api";
import { tokenStore } from "./token";

export type AdminUser = { id: string; name: string; email: string; role: string };

export async function login(email: string, password: string) {
  const data = await api.post<{
    accessToken: string;
    refreshToken?: string;
    user: AdminUser;
  }>("/auth/login", { email, password });
  tokenStore.set(data.accessToken, data.refreshToken);
  localStorage.setItem("bachat_admin_user", JSON.stringify(data.user));
  return data.user;
}

export function logout() {
  tokenStore.clear();
  localStorage.removeItem("bachat_admin_user");
  window.location.href = "/login";
}

export function getStoredUser(): AdminUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("bachat_admin_user");
  return raw ? JSON.parse(raw) : null;
}