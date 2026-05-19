import type { User, View } from '../types';
import type { UserPreferences } from '../services/matcher';
import { KarmaBreakdown } from './KarmaBreakdown';
import { PreferencesDropdown } from './PreferencesDropdown';

interface NavbarProps {
  user: User;
  onViewChange: (view: View) => void;
  currentView: View;
  prefs?: UserPreferences;
  onPrefsChange?: (prefs: UserPreferences) => void;
}

export const Navbar = ({ user, onViewChange, currentView, prefs, onPrefsChange }: NavbarProps) => {
  const allLanguages = ['Python', 'Java', 'JavaScript', 'Rust', 'Go', 'TypeScript', 'SQL', 'Swift'];

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <span className="navbar__brand-logo">⚓</span>
        CodeHarbor
      </div>

      <div className="navbar__links">
        <button
          className={`navbar__link ${currentView === 'dashboard' ? 'navbar__link--active' : ''}`}
          onClick={() => onViewChange('dashboard')}
        >
          Feed
        </button>
        <button className="navbar__link">My Reviews</button>
        <button className="navbar__link">Submissions</button>
      </div>

      <div className="navbar__actions">
        {prefs && onPrefsChange && (
          <PreferencesDropdown
            prefs={prefs}
            onChange={onPrefsChange}
            allLanguages={allLanguages}
          />
        )}
        <KarmaBreakdown user={user} />
        <button className="navbar__notification">
          🔔
          <span className="navbar__notification-dot"></span>
        </button>
        <div className="navbar__avatar">{user.username[0].toUpperCase()}</div>
      </div>
    </nav>
  );
};
