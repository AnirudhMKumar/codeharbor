import { describe, it, expect, beforeEach } from 'vitest';
import {
  getUser, saveUser,
  getReviews, saveReview,
  getKarmaTransactions, addKarmaTransaction,
  getPreferences, savePreferences,
  computeKarma,
} from './persistence';
import type { User, SavedReview, KarmaTransaction } from '../types';

const TEST_USER: User = { username: 'TESTUSER', karma: 500 };

const TEST_REVIEW: SavedReview = {
  id: 'review-1',
  repoId: 1,
  repoName: 'TestRepo',
  repoLang: 'TypeScript',
  feedback: 'Great code',
  checklist: [{ id: '1', label: 'Check', checked: true }],
  karmaEarned: 25,
  timestamp: '2026-01-01T00:00:00.000Z',
};

const TEST_TXN: KarmaTransaction = {
  id: 'txn-1',
  username: 'TESTUSER',
  amount: 25,
  reason: 'Review: TestRepo',
  reviewId: 'review-1',
  timestamp: '2026-01-01T00:00:00.000Z',
};

describe('persistence', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('user', () => {
    it('saves and retrieves user', () => {
      saveUser(TEST_USER);
      expect(getUser()).toEqual(TEST_USER);
    });

    it('overwrites previous user', () => {
      saveUser(TEST_USER);
      saveUser({ username: 'OTHER', karma: 100 });
      expect(getUser()).toEqual({ username: 'OTHER', karma: 100 });
    });
  });

  describe('reviews', () => {
    it('returns empty array when no reviews', () => {
      expect(getReviews()).toEqual([]);
    });

    it('saves and retrieves reviews', () => {
      saveReview(TEST_REVIEW);
      const reviews = getReviews();
      expect(reviews).toHaveLength(1);
      expect(reviews[0]).toEqual(TEST_REVIEW);
    });

    it('appends multiple reviews', () => {
      saveReview(TEST_REVIEW);
      saveReview({ ...TEST_REVIEW, id: 'review-2', repoName: 'Repo2' });
      expect(getReviews()).toHaveLength(2);
    });
  });

  describe('karma transactions', () => {
    it('returns empty array when no transactions', () => {
      expect(getKarmaTransactions()).toEqual([]);
    });

    it('adds and retrieves transactions', () => {
      addKarmaTransaction(TEST_TXN);
      const txns = getKarmaTransactions();
      expect(txns).toHaveLength(1);
      expect(txns[0]).toEqual(TEST_TXN);
    });
  });

  describe('computeKarma', () => {
    it('returns 0 when no transactions', () => {
      expect(computeKarma('NOBODY')).toBe(0);
    });

    it('sums transactions for a user', () => {
      addKarmaTransaction({ ...TEST_TXN, id: 'txn-1', amount: 25 });
      addKarmaTransaction({ ...TEST_TXN, id: 'txn-2', amount: 15 });
      addKarmaTransaction({ ...TEST_TXN, id: 'txn-3', username: 'OTHER', amount: 100 });
      expect(computeKarma('TESTUSER')).toBe(40);
    });
  });

  describe('preferences', () => {
    it('returns defaults when no prefs saved', () => {
      const prefs = getPreferences();
      expect(prefs.languages).toEqual([]);
      expect(prefs.maxDifficulty).toBe('hard');
    });

    it('saves and retrieves preferences', () => {
      savePreferences({ languages: ['Python', 'Rust'], maxDifficulty: 'medium' });
      const prefs = getPreferences();
      expect(prefs.languages).toEqual(['Python', 'Rust']);
      expect(prefs.maxDifficulty).toBe('medium');
    });
  });
});
