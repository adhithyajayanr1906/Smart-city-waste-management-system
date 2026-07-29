import React from 'react'

const ErrorState = ({ message, onRetry }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2.5rem',
      background: 'rgba(239, 68, 68, 0.05)',
      border: '1px solid rgba(239, 68, 68, 0.15)',
      borderRadius: '12px',
      maxWidth: '500px',
      margin: '2rem auto',
      textAlign: 'center',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
    }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
      <h3 style={{ margin: '0 0 0.5rem 0', fontWeight: '600', color: 'var(--status-danger)' }}>Something went wrong</h3>
      <p style={{ margin: '0 0 1.5rem 0', color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.4' }}>
        {message || 'An error occurred while loading this section.'}
      </p>
      {onRetry && (
        <button 
          onClick={onRetry}
          style={{
            padding: '0.6rem 1.5rem',
            background: 'var(--status-danger)',
            color: '#fff',
            borderRadius: '6px',
            fontWeight: '600',
            fontSize: '0.875rem',
            transition: 'opacity 0.2s',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => e.target.style.opacity = 0.9}
          onMouseOut={(e) => e.target.style.opacity = 1}
        >
          Try Again
        </button>
      )}
    </div>
  )
}

export default ErrorState
