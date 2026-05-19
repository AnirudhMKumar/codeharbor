import type { User, SavedReview, KarmaTransaction } from '../types';
import type { UserPreferences } from './matcher';
import { DEFAULT_PREFS } from './matcher';

const VERSION = 'v1';
const KEYS = {
  user: `codeharbor_user_${VERSION}`,
  reviews: `codeharbor_reviews_${VERSION}`,
  karmaTxns: `codeharbor_karma_txns_${VERSION}`,
  prefs: `codeharbor_prefs_${VERSION}`,
} as const;

const DEFAULT_USER: User = { username: 'ANIRUDH', karma: 1025 };

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getUser(): User {
  return safeParse<User>(localStorage.getItem(KEYS.user), DEFAULT_USER);
}

export function saveUser(user: User): void {
  try {
    localStorage.setItem(KEYS.user, JSON.stringify(user));
  } catch { /* quota exceeded — silent */ }
}

export function getReviews(): SavedReview[] {
  return safeParse<SavedReview[]>(localStorage.getItem(KEYS.reviews), []);
}

export function saveReview(review: SavedReview): void {
  try {
    const existing = getReviews();
    localStorage.setItem(KEYS.reviews, JSON.stringify([review, ...existing]));
  } catch { /* quota exceeded — silent */ }
}

export function clearAll(): void {
  Object.values(KEYS).forEach(key => localStorage.removeItem(key));
}

export function getKarmaTransactions(): KarmaTransaction[] {
  return safeParse<KarmaTransaction[]>(localStorage.getItem(KEYS.karmaTxns), []);
}

export function addKarmaTransaction(txn: KarmaTransaction): void {
  try {
    const existing = getKarmaTransactions();
    localStorage.setItem(KEYS.karmaTxns, JSON.stringify([txn, ...existing]));
  } catch { /* quota exceeded — silent */ }
}

export function computeKarma(username: string): number {
  return getKarmaTransactions()
    .filter(t => t.username === username)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getPreferences(): UserPreferences {
  return safeParse<UserPreferences>(localStorage.getItem(KEYS.prefs), DEFAULT_PREFS);
}

export function savePreferences(prefs: UserPreferences): void {
  try {
    localStorage.setItem(KEYS.prefs, JSON.stringify(prefs));
  } catch { /* quota exceeded — silent */ }
}
