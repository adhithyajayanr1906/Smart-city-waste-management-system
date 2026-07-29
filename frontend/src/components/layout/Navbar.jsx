import React from 'react'
import { Menu, Bell, Sun } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

const Navbar = ({ toggleSidebar, title = "Smart Waste Management" }) => {
  const { user } = useAuth()

  return (
    <header className="navbar">
      <button 
        className="mobile-nav-toggle" 
        onClick={() => toggleSidebar(true)}
        aria-label="Open menu"
      >
        <Menu size={24} />
      </button>

      <h2 style={{ fontSize: '1.25rem', fontWeight: '600', margin: 0 }}>
        {title}
      </h2>

      <div className="navbar-actions">
        <Sun size={20} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
        
        <div className="notification-badge-container">
          <Bell size={20} style={{ color: 'var(--text-muted)' }} />
          <span className="badge">3</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'var(--status-active)'
          }}></div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            System Online
          </span>
        </div>
      </div>
    </header>
  )
}

export default Navbar
