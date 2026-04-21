import { useEffect } from 'react';

export default function Toast({ message, show, onClose }) {
  // Auto-dismiss after 5 seconds
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 80,
        right: 20,
        zIndex: 9999,
        minWidth: 300,
        maxWidth: 420,
      }}
    >
      <div
        className="d-flex align-items-start gap-3 p-3 rounded-3 shadow-lg text-light"
        style={{ background: '#1e1b4b', border: '1px solid #6c63ff' }}
      >
        <div
          className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
          style={{ width: 36, height: 36, background: 'rgba(108,99,255,0.2)' }}
        >
          <i className="bi bi-newspaper text-primary" />
        </div>
        <div className="flex-grow-1">
          <p className="mb-0 fw-semibold small text-primary">Breaking News</p>
          <p className="mb-0 small text-light" style={{ lineHeight: 1.4 }}>{message}</p>
        </div>
        <button
          onClick={onClose}
          className="btn-close btn-close-white"
          style={{ fontSize: '0.65rem', marginTop: 2 }}
        />
      </div>
    </div>
  );
}
