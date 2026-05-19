import { useState } from 'react';
import type { Repo } from '../types';
import type { UserPreferences } from '../services/matcher';
import { REVIEW_CHECKLIST } from '../data/mock';
import { Navbar } from './Navbar';
import { AsciiDivider } from './AsciiDivider';
import { ReviewChecklist } from './ReviewChecklist';
import { useAuth } from '../context/AuthContext';

interface SubmissionViewProps {
  repo: Repo;
  onBack: () => void;
  onSubmit: (points: number, feedback: string, checklist: { id: string; label: string; checked: boolean }[]) => void;
  prefs?: UserPreferences;
  onPrefsChange?: (prefs: UserPreferences) => void;
}

export const SubmissionView = ({ repo, onBack, onSubmit, prefs, onPrefsChange }: SubmissionViewProps) => {
  const { user } = useAuth();
  const safeUser = user!;
  const [feedback, setFeedback] = useState("");
  const [checklist, setChecklist] = useState(
    REVIEW_CHECKLIST.map(item => ({ ...item, checked: false }))
  );
  const maxChars = 500;
  const progress = Math.min(100, (feedback.length / maxChars) * 100);
  const isReady = feedback.length >= 20;

  const counterClass = progress > 90 ? 'char-counter--danger' :
                       progress > 70 ? 'char-counter--warning' : '';

  const fillClass = progress > 90 ? 'progress-fill--danger' :
                    progress > 70 ? 'progress-fill--warning' : '';

  const toggleChecklist = (id: string) => {
    setChecklist(prev => prev.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const checkedCount = checklist.filter(c => c.checked).length;

  return (
    <>
      <Navbar user={safeUser} onViewChange={onBack} currentView="review" prefs={prefs} onPrefsChange={onPrefsChange} />
      <div className="view-container">
        <div className="submission-container" style={{ marginTop: 'var(--space-8)' }}>
          <div className="submission-header">
            <div className="row" style={{ gap: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>
              <span className="badge badge--accent">{repo.langIcon}</span>
              <span className={`difficulty-pill difficulty-pill--${repo.difficulty}`}>{repo.difficulty}</span>
              <span className="badge badge--muted">{repo.timeEstimate}</span>
            </div>
            <h2>{repo.name}</h2>
            <div className="submission-meta">
              ARCHITECTURAL REVIEW &nbsp;//&nbsp; REWARD: <span className="text-accent">+{repo.karma} KARMA</span>
            </div>
          </div>

          <AsciiDivider />

          <ReviewChecklist items={checklist} onChange={toggleChecklist} />

          <textarea
            autoFocus
            className="textarea"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value.slice(0, maxChars))}
            placeholder="Enter technical review findings..."
            style={{ height: '250px', marginBottom: 'var(--space-5)' }}
          />

          <div style={{ marginBottom: 'var(--space-8)' }}>
            <div className={`char-counter ${counterClass}`}>
              <span>PROTOCOL COMPLIANCE · {checkedCount}/{checklist.length} checklist items</span>
              <span>{feedback.length} / {maxChars}</span>
            </div>
            <div className="progress-track">
              <div className={`progress-fill ${fillClass}`} style={{ width: `${progress}%` }}></div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <button className="btn btn--ghost" onClick={onBack} style={{ marginRight: 'var(--space-3)' }}>
              Cancel
            </button>
            <button
              className={`btn btn--primary btn--lg ${isReady ? 'btn--pulse' : ''}`}
              onClick={() => onSubmit(repo.karma, feedback, checklist)}
              disabled={!isReady}
            >
              Commit Review
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
