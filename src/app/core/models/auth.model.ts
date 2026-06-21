export interface LoginPayload {
  email: string;
  password: string;
}

export type UserRole = 'admin' | 'editor';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}
