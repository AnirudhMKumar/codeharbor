import { useState, useRef, useEffect } from 'react';
import type { UserPreferences } from '../services/matcher';

interface PreferencesDropdownProps {
  prefs: UserPreferences;
  onChange: (prefs: UserPreferences) => void;
  allLanguages: string[];
}

export const PreferencesDropdown = ({ prefs, onChange, allLanguages }: PreferencesDropdownProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const toggleLang = (lang: string) => {
    const next = prefs.languages.includes(lang)
      ? prefs.languages.filter(l => l !== lang)
      : [...prefs.languages, lang];
    onChange({ ...prefs, languages: next });
  };

  const cycleDifficulty = () => {
    const order: Array<'easy' | 'medium' | 'hard'> = ['easy', 'medium', 'hard'];
    const idx = order.indexOf(prefs.maxDifficulty);
    onChange({ ...prefs, maxDifficulty: order[(idx + 1) % 3] });
  };

  const hasFilters = prefs.languages.length > 0 || prefs.maxDifficulty !== 'hard';

  return (
    <div className="navbar__prefs" ref={ref}>
      <button
        className={`navbar__prefs-btn ${hasFilters ? 'navbar__prefs-btn--active' : ''}`}
        onClick={() => setOpen(!open)}
        title="Review preferences"
      >
        ⚙
      </button>
      {open && (
        <div className="prefs-dropdown">
          <div className="prefs-dropdown__section">
            <span className="prefs-dropdown__label">Languages</span>
            <div className="prefs-dropdown__chips">
              {allLanguages.map(lang => (
                <button
                  key={lang}
                  className={`prefs-chip ${prefs.languages.includes(lang) ? 'prefs-chip--active' : ''}`}
                  onClick={() => toggleLang(lang)}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
          <div className="prefs-dropdown__section">
            <span className="prefs-dropdown__label">Max difficulty</span>
            <button className="prefs-dropdown__cycle" onClick={cycleDifficulty}>
              {prefs.maxDifficulty} ▸
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
