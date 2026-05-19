import type { ChecklistItem } from '../types';

interface ReviewChecklistProps {
  items: ChecklistItem[];
  onChange: (id: string) => void;
}

export const ReviewChecklist = ({ items, onChange }: ReviewChecklistProps) => (
  <div className="review-checklist">
    <div className="review-checklist__title">Review Checklist</div>
    {items.map(item => (
      <div
        key={item.id}
        className={`checklist-item ${item.checked ? 'checklist-item--checked' : ''}`}
        onClick={() => onChange(item.id)}
      >
        <div className="checklist-item__checkbox">✓</div>
        <span className="checklist-item__label">{item.label}</span>
      </div>
    ))}
  </div>
);
