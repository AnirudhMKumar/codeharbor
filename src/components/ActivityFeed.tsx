import { RECENT_ACTIVITY } from '../data/mock';
import type { SavedReview } from '../types';

function timeAgo(iso: string): string {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

interface ActivityFeedProps {
  reviews: SavedReview[];
}

export const ActivityFeed = ({ reviews }: ActivityFeedProps) => {
  const userEntries = reviews.map(r => ({
    user: 'AN',
    username: 'you',
    action: 'completed review on',
    repo: r.repoName,
    karma: `+${r.karmaEarned}`,
    time: timeAgo(r.timestamp),
  }));

  const all = [...userEntries, ...RECENT_ACTIVITY];

  return (
    <div className="activity-feed">
      <h2 className="section-heading">Recent Activity</h2>
      <div className="activity-feed__list">
        {all.map((item, i) => (
          <div key={i} className="activity-item">
            <div className="activity-item__avatar">{item.user}</div>
            <div className="activity-item__content">
              <strong>{item.username}</strong> {item.action} <strong>{item.repo}</strong>
              {item.karma && <span className="text-accent"> {item.karma}</span>}
            </div>
            <span className="activity-item__time">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
