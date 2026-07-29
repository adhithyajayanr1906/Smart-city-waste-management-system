/**
 * AdminLayout.jsx
 * Wraps every admin page with the sidebar (desktop) / collapsible menu (mobile)
 * plus a shared content area. Not explicitly listed in the spec's component
 * list, but required to implement section 10 ("reusable admin layout") without
 * duplicating sidebar/topbar markup on every admin page.
 */
import { useState } from "react";
import AdminSidebar from "./AdminSidebar";

function AdminLayout({ title, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-layout">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {sidebarOpen && (
        <div
          className="modal-overlay"
          style={{ background: "rgba(0,0,0,0.3)" }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="admin-main">
        <div className="admin-topbar">
          <strong>🌿 Smart Waste Admin</strong>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setSidebarOpen((open) => !open)}
          >
            ☰ Menu
          </button>
        </div>

        <div className="admin-content">
          {title && <h2 className="admin-page-title">{title}</h2>}
          {children}
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
