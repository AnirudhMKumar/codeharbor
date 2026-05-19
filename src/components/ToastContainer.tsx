import type { Toast } from '../types';

interface ToastContainerProps {
  toasts: Toast[];
  onDismiss: (id: number) => void;
}

export const ToastContainer = ({ toasts, onDismiss: _onDismiss }: ToastContainerProps) => (
  <div className="toast-container">
    {toasts.map(toast => (
      <div
        key={toast.id}
        className={`toast toast--${toast.type} ${toast.exiting ? 'toast--exiting' : ''}`}
      >
        <span className="toast__icon">{toast.type === 'success' ? '✓' : '✕'}</span>
        <span className="toast__message"><strong>{toast.title}</strong> — {toast.message}</span>
      </div>
    ))}
  </div>
);
