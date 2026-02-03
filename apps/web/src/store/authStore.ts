// Auth store removed — stub to avoid runtime errors after removing auth pages
export const useAuthStore: any = () => ({
  isLoading: false,
  isLoggedIn: false,
  loadSession: () => {},
  login: (_email?: string, _name?: string) => {},
  logout: () => {},
  setUser: (_: any) => {},
  user: null,
});

