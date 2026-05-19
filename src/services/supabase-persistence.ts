import { supabase } from './supabase';
import type { User, SavedReview, KarmaTransaction } from '../types';
import type { UserPreferences } from './matcher';
import { DEFAULT_PREFS } from './matcher';

function ensureSupabase() {
  if (!supabase) throw new Error('Supabase not configured');
  return supabase;
}

export async function getSupabaseUser(): Promise<User | null> {
  const { data: { user } } = await ensureSupabase().auth.getUser();
  if (!user) return null;

  // Try to find an existing user row
  const { data } = await ensureSupabase()
    .from('users')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (data) {
    return {
      username: (data as any).username.toUpperCase(),
      karma: (data as any).karma,
    };
  }

  // Auto-create user row for first-time OAuth users
  const username = (
    (user.user_metadata?.user_name as string) ||
    (user.email?.split('@')[0]) ||
    `user_${user.id.slice(0, 8)}`
  ).toLowerCase();

  await ensureSupabase()
    .from('users')
    .upsert({ id: user.id, username, karma: 0 } as any);

  // Create default preferences
  await ensureSupabase()
    .from('user_preferences')
    .upsert({ user_id: user.id, languages: [], max_difficulty: 'hard' } as any);

  return { username: username.toUpperCase(), karma: 0 };
}

export async function saveSupabaseUser(user: User): Promise<void> {
  const { data: { user: authUser } } = await ensureSupabase().auth.getUser();
  if (!authUser) return;

  await ensureSupabase()
    .from('users')
    .upsert({
      id: authUser.id,
      username: user.username.toLowerCase(),
      karma: user.karma,
    } as any);
}

export async function getSupabaseReviews(): Promise<SavedReview[]> {
  const { data: { user } } = await ensureSupabase().auth.getUser();
  if (!user) return [];

  const { data } = await ensureSupabase()
    .from('reviews')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  return (data as any[])?.map((r: any) => ({
    id: r.id,
    repoId: r.repo_id,
    repoName: r.repo_name,
    repoLang: r.repo_lang,
    feedback: r.feedback,
    checklist: r.checklist as SavedReview['checklist'],
    karmaEarned: r.karma_earned,
    timestamp: r.created_at,
  })) || [];
}

export async function saveSupabaseReview(review: SavedReview): Promise<void> {
  const { data: { user } } = await ensureSupabase().auth.getUser();
  if (!user) return;

  await ensureSupabase()
    .from('reviews')
    .insert({
      user_id: user.id,
      repo_id: review.repoId,
      repo_name: review.repoName,
      repo_lang: review.repoLang,
      feedback: review.feedback,
      checklist: review.checklist as any,
      karma_earned: review.karmaEarned,
    } as any);
}

export async function getSupabaseKarmaTransactions(): Promise<KarmaTransaction[]> {
  const { data: { user } } = await ensureSupabase().auth.getUser();
  if (!user) return [];

  const { data } = await ensureSupabase()
    .from('karma_transactions')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  return (data as any[])?.map((t: any) => ({
    id: t.id,
    username: t.user_id,
    amount: t.amount,
    reason: t.reason,
    reviewId: t.review_id,
    timestamp: t.created_at,
  })) || [];
}

export async function addSupabaseKarmaTransaction(txn: KarmaTransaction): Promise<void> {
  const { data: { user } } = await ensureSupabase().auth.getUser();
  if (!user) return;

  await ensureSupabase()
    .from('karma_transactions')
    .insert({
      id: txn.id,
      user_id: user.id,
      amount: txn.amount,
      reason: txn.reason,
      review_id: txn.reviewId,
    } as any);
}

export async function getSupabasePreferences(): Promise<UserPreferences> {
  const { data: { user } } = await ensureSupabase().auth.getUser();
  if (!user) return DEFAULT_PREFS;

  const { data } = await ensureSupabase()
    .from('user_preferences')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (!data) return DEFAULT_PREFS;

  return {
    languages: (data as any).languages || [],
    maxDifficulty: (data as any).max_difficulty || 'hard',
  };
}

export async function saveSupabasePreferences(prefs: UserPreferences): Promise<void> {
  const { data: { user } } = await ensureSupabase().auth.getUser();
  if (!user) return;

  await ensureSupabase()
    .from('user_preferences')
    .upsert({
      user_id: user.id,
      languages: prefs.languages,
      max_difficulty: prefs.maxDifficulty,
    } as any);
}

export function computeKarmaFromTransactions(txns: KarmaTransaction[]): number {
  return txns.reduce((sum, t) => sum + t.amount, 0);
}
