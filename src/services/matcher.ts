import type { Repo } from '../types';

export interface UserPreferences {
  languages: string[];
  maxDifficulty: 'easy' | 'medium' | 'hard';
}

export function matchRepos(repos: Repo[], prefs: UserPreferences): Repo[] {
  const difficultyOrder = { easy: 0, medium: 1, hard: 2 };
  const maxLevel = difficultyOrder[prefs.maxDifficulty];

  return repos
    .filter(r => {
      if (prefs.languages.length > 0 && !prefs.languages.includes(r.lang)) return false;
      if (difficultyOrder[r.difficulty] > maxLevel) return false;
      return true;
    })
    .sort((a, b) => {
      if (a.lang !== b.lang) return a.lang.localeCompare(b.lang);
      return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
    });
}

export const DEFAULT_PREFS: UserPreferences = {
  languages: [],
  maxDifficulty: 'hard',
};
