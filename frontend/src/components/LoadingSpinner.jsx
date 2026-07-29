/**
 * LoadingSpinner.jsx
 * Reusable loading indicator used while pages fetch data.
 */
function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div className="state-box" role="status">
      <div className="spinner" aria-hidden="true"></div>
      <p>{message}</p>
      <style>{`
        .spinner {
          width: 34px;
          height: 34px;
          margin: 0 auto 12px;
          border: 3px solid var(--color-border);
          border-top-color: var(--color-primary);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default LoadingSpinner;
