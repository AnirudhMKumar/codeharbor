import type { User } from '../types';

const MOCK_USERS: User[] = [
  { username: 'ANIRUDH', karma: 1025 },
  { username: 'mknair', karma: 840 },
  { username: 'sarahchen', karma: 620 },
  { username: 'jdoe', karma: 310 },
];

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export function login(username?: string): User {
  const name = username || 'ANIRUDH';
  const existing = MOCK_USERS.find(u => u.username === name);
  return existing ? { ...existing } : { username: name, karma: 0 };
}

export function logout(): void {
  /* no-op for mock */
}

export function getMockUsers(): User[] {
  return [...MOCK_USERS];
}

export const isMockAuth = import.meta.env.VITE_AUTH_MOCK !== 'false';
