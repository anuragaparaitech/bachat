// Request context interface for authenticated mobile and admin API routes.
export interface AuthUserContext {
  userId: string;
  activeRole: 'buyer' | 'seller' | 'admin' | 'inspector';
  permissions?: string[];
}
