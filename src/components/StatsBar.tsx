import type { User } from '../types';

interface StatsBarProps {
  user: User;
}

export const StatsBar = ({ user: _user }: StatsBarProps) => (
  <div className="stats-bar">
    <div className="stat-card">
      <div className="stat-card__label">Reviews Completed</div>
      <div className="stat-card__value">47</div>
      <div className="stat-card__delta">+3 this week</div>
    </div>
    <div className="stat-card">
      <div className="stat-card__label">Karma This Week</div>
      <div className="stat-card__value stat-card__value--accent">185</div>
      <div className="stat-card__delta">+22% vs last week</div>
    </div>
    <div className="stat-card">
      <div className="stat-card__label">Current Streak</div>
      <div className="stat-card__value">12</div>
      <div className="stat-card__delta">days in a row</div>
    </div>
    <div className="stat-card">
      <div className="stat-card__label">Avg Review Score</div>
      <div className="stat-card__value">4.6</div>
      <div className="stat-card__delta">out of 5.0</div>
    </div>
  </div>
);
