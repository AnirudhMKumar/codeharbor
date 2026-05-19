import { describe, it, expect } from 'vitest';
import { matchRepos, DEFAULT_PREFS } from './matcher';
import type { Repo } from '../types';

const MOCK_REPOS: Repo[] = [
  { id: 1, name: 'PyLib', lang: 'Python', difficulty: 'easy', langIcon: 'PY', karma: 10, stars: 100, forks: 20, updated: '1d', timeEstimate: '30m', desc: 'A Python lib' },
  { id: 2, name: 'RustCore', lang: 'Rust', difficulty: 'hard', langIcon: 'RS', karma: 40, stars: 500, forks: 80, updated: '2h', timeEstimate: '2h', desc: 'Rust core' },
  { id: 3, name: 'JSUtil', lang: 'JavaScript', difficulty: 'medium', langIcon: 'JS', karma: 20, stars: 200, forks: 40, updated: '3h', timeEstimate: '1h', desc: 'JS utils' },
  { id: 4, name: 'GoAPI', lang: 'Go', difficulty: 'medium', langIcon: 'GO', karma: 30, stars: 300, forks: 60, updated: '5h', timeEstimate: '1.5h', desc: 'Go API' },
  { id: 5, name: 'TSFramework', lang: 'TypeScript', difficulty: 'hard', langIcon: 'TS', karma: 35, stars: 400, forks: 70, updated: '1h', timeEstimate: '2h', desc: 'TS framework' },
];

describe('matchRepos', () => {
  it('returns all repos when no filters active', () => {
    const result = matchRepos(MOCK_REPOS, DEFAULT_PREFS);
    expect(result).toHaveLength(5);
  });

  it('filters by single language', () => {
    const result = matchRepos(MOCK_REPOS, { languages: ['Python'], maxDifficulty: 'hard' });
    expect(result).toHaveLength(1);
    expect(result[0].lang).toBe('Python');
  });

  it('filters by multiple languages', () => {
    const result = matchRepos(MOCK_REPOS, { languages: ['Python', 'Rust'], maxDifficulty: 'hard' });
    expect(result).toHaveLength(2);
    expect(result.map(r => r.lang)).toEqual(['Python', 'Rust']);
  });

  it('filters by maxDifficulty easy', () => {
    const result = matchRepos(MOCK_REPOS, { languages: [], maxDifficulty: 'easy' });
    expect(result).toHaveLength(1);
    expect(result[0].difficulty).toBe('easy');
  });

  it('filters by maxDifficulty medium excludes hard', () => {
    const result = matchRepos(MOCK_REPOS, { languages: [], maxDifficulty: 'medium' });
    expect(result).toHaveLength(3);
    expect(result.every(r => r.difficulty !== 'hard')).toBe(true);
  });

  it('combines language + difficulty filters', () => {
    const result = matchRepos(MOCK_REPOS, { languages: ['Rust', 'TypeScript'], maxDifficulty: 'medium' });
    expect(result).toHaveLength(0);
  });

  it('sorts by language then difficulty', () => {
    const result = matchRepos(MOCK_REPOS, { languages: ['Go', 'JavaScript'], maxDifficulty: 'hard' });
    expect(result).toHaveLength(2);
    expect(result[0].lang).toBe('Go');
    expect(result[1].lang).toBe('JavaScript');
  });

  it('returns empty array when no repos match', () => {
    const result = matchRepos(MOCK_REPOS, { languages: ['Swift'], maxDifficulty: 'hard' });
    expect(result).toHaveLength(0);
  });
});
