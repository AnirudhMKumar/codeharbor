export interface Repo {
  id: number;
  name: string;
  lang: string;
  langIcon: string;
  desc: string;
  karma: number;
  stars: number;
  forks: number;
  updated: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeEstimate: string;
}

export interface ActivityItem {
  user: string;
  username: string;
  action: string;
  repo: string;
  karma: string;
  time: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  checked?: boolean;
}

export interface User {
  username: string;
  karma: number;
}

export interface Toast {
  id: number;
  type: 'success' | 'error';
  title: string;
  message: string;
  exiting?: boolean;
}

export type View = 'auth' | 'dashboard' | 'review';
export type LoadingState = false | 'entering' | 'exiting';
export type SortOption = 'recent' | 'karma' | 'stars' | 'difficulty';

export interface SavedReview {
  id: string;
  repoId: number;
  repoName: string;
  repoLang: string;
  feedback: string;
  checklist: { id: string; label: string; checked: boolean }[];
  karmaEarned: number;
  timestamp: string;
}

export interface KarmaTransaction {
  id: string;
  username: string;
  amount: number;
  reason: string;
  reviewId?: string;
  timestamp: string;
}
