import { NavLink, useLocation } from 'react-router-dom';
import { LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import menuConfig from '../../config/menu';
import { hasPermission, ROLE_LABELS, ROLE_COLORS } from '../../config/roles';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { sidebarCollapsed, toggleCollapse, sidebarOpen, setSidebarOpen } = useApp();
  const location = useLocation();

  if (!user) return null;

  const initials = user.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || '??';

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-mobile-overlay"
          onClick={() => setSidebarOpen(false)}
          style={{
            display: 'none',
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 299,
          }}
        />
      )}

      <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${sidebarOpen ? 'mobile-open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <img src="/logo.svg" alt="ShipFlow" />
          <span className="sidebar-logo-text">ShipFlow</span>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {menuConfig.map((section) => {
            const visibleItems = section.items.filter(item =>
              hasPermission(user.role, item.permission)
            );
            if (visibleItems.length === 0) return null;

            return (
              <div key={section.section} className="sidebar-section">
                <div className="sidebar-section-title">{section.section}</div>
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);

                  return (
                    <NavLink
                      key={item.id}
                      to={item.path}
                      className={`sidebar-item ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        if (window.innerWidth < 768) setSidebarOpen(false);
                      }}
                    >
                      <Icon className="sidebar-item-icon" />
                      <span className="sidebar-item-label">{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* Collapse toggle */}
        <div style={{ padding: '0 var(--space-sm)', marginBottom: 'var(--space-sm)', display: 'flex', justifyContent: sidebarCollapsed ? 'center' : 'flex-end' }}>
          <button
            className="btn btn-ghost btn-icon btn-sm"
            onClick={toggleCollapse}
            title={sidebarCollapsed ? 'Expand' : 'Collapse'}
          >
            {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* User info */}
        <div className="sidebar-user">
          <div className="sidebar-avatar" style={{ background: ROLE_COLORS[user.role] || 'var(--gradient-primary)' }}>
            {initials}
          </div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{user.name}</div>
            <div className="sidebar-user-role">{ROLE_LABELS[user.role] || user.role}</div>
          </div>
          {!sidebarCollapsed && (
            <button
              className="btn btn-ghost btn-icon btn-sm"
              onClick={logout}
              title="Logout"
              style={{ marginLeft: 'auto' }}
            >
              <LogOut size={16} />
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
