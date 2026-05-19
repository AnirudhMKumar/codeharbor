import { useState } from 'react';
import type { Repo, User, SortOption, SavedReview } from '../types';
import type { UserPreferences } from '../services/matcher';
import { REPOS } from '../data/mock';
import { matchRepos } from '../services/matcher';
import { Navbar } from './Navbar';
import { StatsBar } from './StatsBar';
import { SortDropdown } from './SortDropdown';
import { SkeletonCard } from './SkeletonCard';
import { EmptyState } from './EmptyState';
import { ActivityFeed } from './ActivityFeed';

interface DashboardViewProps {
  user: User;
  onSelectRepo: (repo: Repo) => void;
  isLoading: boolean;
  reviews: SavedReview[];
  prefs: UserPreferences;
  onPrefsChange: (prefs: UserPreferences) => void;
}

export const DashboardView = ({ user, onSelectRepo, isLoading, reviews, prefs, onPrefsChange }: DashboardViewProps) => {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState<SortOption>('recent');

  const matched = matchRepos(REPOS, prefs);
  const languages = ['all', ...new Set(REPOS.map(r => r.lang))];
  let filtered = filter === 'all' ? matched : matched.filter(r => r.lang === filter);

  if (sort === 'karma') {
    filtered = [...filtered].sort((a, b) => b.karma - a.karma);
  } else if (sort === 'stars') {
    filtered = [...filtered].sort((a, b) => b.stars - a.stars);
  } else if (sort === 'difficulty') {
    const order = { hard: 0, medium: 1, easy: 2 };
    filtered = [...filtered].sort((a, b) => order[a.difficulty] - order[b.difficulty]);
  }

  const hasActiveFilters = prefs.languages.length > 0 || prefs.maxDifficulty !== 'hard';

  return (
    <>
      <Navbar user={user} onViewChange={() => {}} currentView="dashboard" prefs={prefs} onPrefsChange={onPrefsChange} />
      <div className="view-container">
        <StatsBar user={user} />

        <h2 className="section-heading" style={{ marginTop: 'var(--space-8)' }}>
          Matched Projects
          {hasActiveFilters && (
            <span className="text-muted" style={{ fontWeight: 'var(--font-regular)', marginLeft: 8, textTransform: 'none', letterSpacing: 0 }}>
              — {matched.length} of {REPOS.length} repos match your preferences
            </span>
          )}
        </h2>

        <div className="filter-bar">
          {languages.map(lang => (
            <button
              key={lang}
              className={`filter-pill ${filter === lang ? 'filter-pill--active' : ''}`}
              onClick={() => setFilter(lang)}
            >
              {filter === lang && <span className="filter-pill__dot" />}
              {lang === 'all' ? 'All' : lang}
            </button>
          ))}
          <SortDropdown value={sort} onChange={setSort} />
        </div>

        {isLoading ? (
          <div className="repo-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            filter={hasActiveFilters ? 'your preferences' : filter}
            onClear={() => {
              setFilter('all');
              if (hasActiveFilters) onPrefsChange({ languages: [], maxDifficulty: 'hard' });
            }}
          />
        ) : (
          <div className="repo-grid">
            {filtered.map((repo, i) => (
              <div key={repo.id} className={`repo-card fade-in-up stagger-${Math.min(i + 1, 8)}`}>
                <div className="card">
                  <div className="repo-card__header">
                    <span className="badge badge--accent">{repo.langIcon}</span>
                    <span className={`difficulty-pill difficulty-pill--${repo.difficulty}`}>
                      {repo.difficulty}
                    </span>
                  </div>
                  <h3 className="repo-card__title">{repo.name}</h3>
                  <p className="repo-card__desc">{repo.desc}</p>
                  <div className="repo-card__stats">
                    <span className="repo-card__stat">
                      <span className="repo-card__stat-icon">★</span> {repo.stars}
                    </span>
                    <span className="repo-card__stat">
                      <span className="repo-card__stat-icon">⎋</span> {repo.forks}
                    </span>
                    <span className="repo-card__stat">
                      <span className="repo-card__stat-icon">◷</span> {repo.updated}
                    </span>
                    <span className="repo-card__stat" style={{ marginLeft: 'auto' }}>
                      ◆ +{repo.karma}
                    </span>
                  </div>
                  <div className="repo-card__actions">
                    <button className="btn btn--ghost btn--sm">Details</button>
                    <button className="btn btn--primary btn--sm" onClick={() => onSelectRepo(repo)}>Claim Review</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <ActivityFeed reviews={reviews} />
      </div>
    </>
  );
};
