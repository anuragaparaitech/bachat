const ACCESS = "bachat_admin_access";
const REFRESH = "bachat_admin_refresh";

const isBrowser = () => typeof window !== "undefined";

export const tokenStore = {
  getAccess: () => (isBrowser() ? localStorage.getItem(ACCESS) : null),
  getRefresh: () => (isBrowser() ? localStorage.getItem(REFRESH) : null),
  set(access: string, refresh?: string) {
    if (!isBrowser()) return;
    localStorage.setItem(ACCESS, access);
    if (refresh) localStorage.setItem(REFRESH, refresh);
  },
  clear() {
    if (!isBrowser()) return;
    localStorage.removeItem(ACCESS);
    localStorage.removeItem(REFRESH);
  },
};