import { describe, it, expect, beforeEach } from 'vitest';
import { login, logout, getMockUsers } from './auth';

describe('auth', () => {
  beforeEach(() => {
    logout();
  });

  it('logs in with default user', () => {
    const user = login();
    expect(user).not.toBeNull();
    expect(user.username).toBe('ANIRUDH');
    expect(user.karma).toBe(1025);
  });

  it('logs in with specific username', () => {
    const user = login('sarahchen');
    expect(user.username).toBe('sarahchen');
    expect(user.karma).toBe(620);
  });

  it('creates user with 0 karma for unknown username', () => {
    const user = login('newbie');
    expect(user.username).toBe('newbie');
    expect(user.karma).toBe(0);
  });

  it('returns mock users list', () => {
    const users = getMockUsers();
    expect(users.length).toBe(4);
    expect(users[0].username).toBe('ANIRUDH');
  });
});
