import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

const Layout = ({ children, title }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-container">
      {/* Overlay for mobile active sidebar */}
      {sidebarOpen && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 99,
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar isOpen={sidebarOpen} toggleSidebar={setSidebarOpen} />

      <div className="main-content">
        <Navbar toggleSidebar={setSidebarOpen} title={title} />
        <main className="content-body">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
