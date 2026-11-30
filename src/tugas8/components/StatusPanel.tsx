interface StatusPanelProps {
  kind: 'loading' | 'error' | 'empty' | 'info';
  title: string;
  message: string;
  onRetry?: () => void;
}

export function StatusPanel({ kind, title, message, onRetry }: StatusPanelProps) {
  return (
    <div
      className={`tugas8-status-panel is-${kind}`}
      role={kind === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      {kind === 'loading' && <span className="tugas8-spinner" aria-hidden="true" />}
      <div>
        <h2>{title}</h2>
        <p>{message}</p>
        {onRetry && (
          <button type="button" className="tugas8-button" onClick={onRetry}>
            Coba lagi
          </button>
        )}
      </div>
    </div>
  );
}
