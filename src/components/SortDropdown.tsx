import { useState, useEffect, useRef } from 'react';
import type { SortOption } from '../types';

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export const SortDropdown = ({ value, onChange }: SortDropdownProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const options: { value: SortOption; label: string }[] = [
    { value: 'recent', label: 'Recently updated' },
    { value: 'karma', label: 'Highest karma' },
    { value: 'stars', label: 'Most stars' },
    { value: 'difficulty', label: 'Difficulty' },
  ];

  return (
    <div className="sort-dropdown" ref={ref}>
      <button
        className={`sort-trigger ${open ? 'sort-trigger--open' : ''}`}
        onClick={() => setOpen(!open)}
      >
        Sort: {options.find(o => o.value === value)?.label}
        <span className="sort-trigger__chevron">▾</span>
      </button>
      {open && (
        <div className="sort-menu">
          {options.map(opt => (
            <button
              key={opt.value}
              className={`sort-menu__item ${value === opt.value ? 'sort-menu__item--active' : ''}`}
              onClick={() => { onChange(opt.value); setOpen(false); }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
