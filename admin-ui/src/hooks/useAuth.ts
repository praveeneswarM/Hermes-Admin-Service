// Authentication Hook removed - fully handled by Hermes Auth Service SSO
export function useAuth() {
  return {
    user: { id: 'sso_admin', email: 'admin@hermes.com', role: 'ADMIN' },
    loading: false,
    login: async () => {},
    logout: () => {},
    isAuthenticated: true,
  };
}
