import React, { useEffect, useState } from 'react';
import './toast.css';

export type ToastType = 'info' | 'success' | 'error' | 'warning';

export type ToastProps = {
  title: string;
  description?: string;
  duration?: number; // ms
  onClose?: () => void;
  type?: ToastType;
  show?: boolean;
};

export const Toast: React.FC<ToastProps> = ({
  title,
  description,
  duration = 4000,
  onClose,
  type = 'info',
  show = true
}) => {
  const [isVisible, setIsVisible] = useState(show);

  useEffect(() => {
    if (!show) return;
    setIsVisible(true);

    const hideTimer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onClose?.(), 300);
    }, duration);

    return () => clearTimeout(hideTimer);
  }, [show, duration, onClose]);

  if (!isVisible) return null;

  return (
    <div className={`toast toast-${type}`} role="status" aria-live="polite">
      <div className="toast-body">
        <strong>{title}</strong>
        {description && <div className="toast-desc">{description}</div>}
      </div>
      <button
        className="toast-close"
        onClick={() => {
          setIsVisible(false);
          setTimeout(() => onClose?.(), 300);
        }}
        aria-label="Close"
      >
        ×
      </button>
    </div>
  );
};

export default Toast;
