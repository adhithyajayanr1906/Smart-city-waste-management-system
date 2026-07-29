import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { 
  LayoutDashboard, 
  Trash2, 
  Users, 
  Truck, 
  MessageSquare, 
  LogOut 
} from 'lucide-react'

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { user, logout } = useAuth()

  const allLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'OPERATOR', 'DRIVER', 'CITIZEN'] },
    { to: '/bins', label: 'Smart Bins', icon: Trash2, roles: ['ADMIN', 'OPERATOR'] },
    { to: '/drivers', label: 'Drivers Fleet', icon: Users, roles: ['ADMIN', 'OPERATOR'] },
    { to: '/trucks', label: 'Trucks', icon: Truck, roles: ['ADMIN', 'OPERATOR'] },
    { to: '/complaints', label: 'Complaints', icon: MessageSquare, roles: ['ADMIN', 'OPERATOR', 'DRIVER', 'CITIZEN'] }
  ]

  const links = allLinks.filter(link => 
    user && link.roles.includes(user.role)
  )

  const getInitials = (name) => {
    if (!name) return 'U'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return (
    <aside className={`sidebar ${isOpen ? 'active' : ''}`}>
      <div className="sidebar-header">
        <div style={{ fontSize: '1.75rem' }}>♻️</div>
        <span className="sidebar-brand">EcoSync</span>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => {
          const Icon = link.icon
          return (
            <NavLink 
              key={link.to} 
              to={link.to} 
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={() => toggleSidebar(false)}
            >
              <Icon size={20} />
              <span>{link.label}</span>
            </NavLink>
          )
        })}
      </nav>

      {user && (
        <div className="sidebar-footer">
          <div className="user-profile-badge">
            <div className="user-avatar">
              {getInitials(user.name)}
            </div>
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-role">{user.role}</span>
            </div>
          </div>
          <button onClick={logout} className="btn-logout">
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      )}
    </aside>
  )
}

export default Sidebar
