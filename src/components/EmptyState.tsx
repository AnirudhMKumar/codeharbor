interface EmptyStateProps {
  filter: string;
  onClear: () => void;
}

export const EmptyState = ({ filter, onClear }: EmptyStateProps) => (
  <div className="empty-state">
    <div className="empty-state__icon">⚓</div>
    <div className="empty-state__title">No repos match "{filter}"</div>
    <div className="empty-state__desc">
      Try selecting a different language or clear the filter to see all available reviews.
    </div>
    <button className="btn btn--ghost" style={{ marginTop: 'var(--space-6)' }} onClick={onClear}>
      Clear filter
    </button>
  </div>
);
