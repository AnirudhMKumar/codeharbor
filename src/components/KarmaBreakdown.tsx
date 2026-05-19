import { useState, useEffect, useRef } from 'react';
import type { User } from '../types';
import { getKarmaTransactions, computeKarma } from '../services/persistence';

interface KarmaBreakdownProps {
  user: User;
}

export const KarmaBreakdown = ({ user }: KarmaBreakdownProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const txns = getKarmaTransactions().filter(t => t.username === user.username);
  const computedKarma = computeKarma(user.username);
  const displayKarma = computedKarma || user.karma;
  const reviewTxns = txns.filter(t => t.reviewId);
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const weekEarned = txns.filter(t => new Date(t.timestamp).getTime() > weekAgo).reduce((s, t) => s + t.amount, 0);

  return (
    <div className="navbar__karma" ref={ref} onClick={() => setOpen(!open)}>
      ◆ {displayKarma.toLocaleString()}
      {open && (
        <div className="karma-breakdown">
          <div className="karma-breakdown__header">Karma Breakdown</div>
          <div className="karma-breakdown__row">
            <span className="karma-breakdown__label">Reviews completed</span>
            <span className="karma-breakdown__value">{reviewTxns.length}</span>
          </div>
          {reviewTxns.length > 0 && (
            <>
              <div className="karma-breakdown__row">
                <span className="karma-breakdown__label">Earned this week</span>
                <span className="karma-breakdown__value karma-breakdown__value--accent">+{weekEarned}</span>
              </div>
              <div style={{ maxHeight: 160, overflowY: 'auto', marginTop: 8 }}>
                {txns.slice(0, 8).map(txn => (
                  <div key={txn.id} className="karma-breakdown__row" style={{ fontSize: 'var(--text-xs)' }}>
                    <span className="karma-breakdown__label" style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {txn.reason}
                    </span>
                    <span className="karma-breakdown__value karma-breakdown__value--accent">+{txn.amount}</span>
                  </div>
                ))}
              </div>
            </>
          )}
          {reviewTxns.length === 0 && (
            <>
              <div className="karma-breakdown__row">
                <span className="karma-breakdown__label">Upvotes received</span>
                <span className="karma-breakdown__value">142</span>
              </div>
              <div className="karma-breakdown__row">
                <span className="karma-breakdown__label">Current streak</span>
                <span className="karma-breakdown__value karma-breakdown__value--accent">12 days</span>
              </div>
              <div className="karma-breakdown__row">
                <span className="karma-breakdown__label">Avg review score</span>
                <span className="karma-breakdown__value">4.6 / 5.0</span>
              </div>
              <div className="karma-breakdown__row">
                <span className="karma-breakdown__label">Earned this week</span>
                <span className="karma-breakdown__value karma-breakdown__value--accent">+185</span>
              </div>
            </>
          )}
          <div className="karma-breakdown__footer">
            Protocol v4.2 · Est. 2026
          </div>
        </div>
      )}
    </div>
  );
};
