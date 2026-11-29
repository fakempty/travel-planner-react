interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Сталася помилка',
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="error-state" role="alert">
      <h3 className="error-state__title">{title}</h3>
      <p className="error-state__message">{message}</p>
      {onRetry && (
        <button
          type="button"
          className="btn btn--primary"
          onClick={onRetry}
        >
          Повторити спробу
        </button>
      )}
    </div>
  );
}
