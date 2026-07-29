import React from 'react'

const Loader = ({ size = 'medium', color = 'var(--accent-primary)', text }) => {
  const dimensions = {
    small: '24px',
    medium: '40px',
    large: '60px'
  }

  const spinnerSize = dimensions[size] || dimensions.medium

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', justifyItems: 'center' }}>
      <div 
        style={{
          width: spinnerSize,
          height: spinnerSize,
          border: '3px solid rgba(255, 255, 255, 0.05)',
          borderTopColor: color,
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}
      />
      {text && <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>{text}</p>}
      
      {/* Dynamic Keyframes inject */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default Loader
