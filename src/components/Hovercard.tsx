import { useState, useEffect, useRef } from 'react';
import type { User } from '../types';
import { AsciiDivider } from './AsciiDivider';

interface HovercardProps {
  position: { x: number; y: number } | null;
  user: User;
}

export const Hovercard = ({ position, user }: HovercardProps) => {
  const [visible, setVisible] = useState(false);
  const [flip, setFlip] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (position) {
      timerRef.current = setTimeout(() => setVisible(true), 200);
      if (position.y + 300 > window.innerHeight) {
        setFlip(true);
      } else {
        setFlip(false);
      }
    } else {
      setVisible(false);
      setFlip(false);
    }
    return () => clearTimeout(timerRef.current);
  }, [position]);

  if (!position || !visible) return null;

  const x = Math.min(position.x + 20, window.innerWidth - 320);
  const y = flip ? position.y - 320 : position.y + 20;

  return (
    <div className={`hovercard ${flip ? 'hovercard--flip' : ''}`} style={{ left: x, top: y }}>
      <div className="row" style={{ gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
        <div className="avatar avatar--lg">{user.username[0].toUpperCase()}</div>
        <div>
          <div className="text-accent" style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-medium)' }}>
            {user.username}
          </div>
          <div className="text-mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--muted)' }}>
            IDENT: 0x82...F29
          </div>
        </div>
      </div>

      <AsciiDivider char="-" />

      <div className="text-mono" style={{ fontSize: 'var(--text-xs)', lineHeight: 2, marginTop: 'var(--space-4)' }}>
        <div>REVIEWS: <span className="text-accent">██████▒▒░░</span> 142</div>
        <div>UPVOTES: <span className="text-accent">████████▒▒</span> 98%</div>
        <div>STREAK:  <span className="text-accent">███▒▒▒▒▒▒▒</span> 12 DAYS</div>
      </div>
    </div>
  );
};
