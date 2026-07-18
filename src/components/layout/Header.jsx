import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Sun, Moon, Menu, Settings, User, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';
import { ROLE_LABELS, ROLE_COLORS } from '../../config/roles';
import db from '../../database/db';

export default function Header() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { sidebarCollapsed, toggleCollapse, setSidebarOpen, globalSearch, setGlobalSearch } = useApp();
  const [unreadCount, setUnreadCount] = useState(0);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    db.notifications.where({ user_id: user.id, is_read: 0 }).count()
      .then(setUnreadCount)
      .catch(() => {
        db.notifications.filter(n => n.user_id === user.id && !n.is_read).count()
          .then(setUnreadCount).catch(() => setUnreadCount(0));
      });
  }, [user]);

  if (!user) return null;

  const initials = user.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || '??';

  return (
    <header className={`header ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="header-left">
        <button className="header-collapse-btn" onClick={() => {
          if (window.innerWidth < 768) {
            setSidebarOpen(prev => !prev);
          } else {
            toggleCollapse();
          }
        }}>
          <Menu size={18} />
        </button>
        <div className="header-search">
          <Search className="header-search-icon" />
          <input
            type="text"
            className="header-search-input"
            placeholder="Search shipments, orders, customers..."
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="header-right">
        <button className="header-icon-btn" onClick={toggleTheme} title={isDark ? 'Light Mode' : 'Dark Mode'}>
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button className="header-icon-btn" onClick={() => navigate('/notifications')} title="Notifications">
          <Bell size={18} />
          {unreadCount > 0 && <span className="badge-dot" />}
        </button>

        <div className="dropdown" style={{ position: 'relative' }}>
          <button
            className="header-avatar-btn"
            style={{ background: ROLE_COLORS[user.role] || 'var(--gradient-primary)' }}
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            {initials}
          </button>

          {showProfileMenu && (
            <>
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 99 }}
                onClick={() => setShowProfileMenu(false)}
              />
              <div className="dropdown-menu" style={{ zIndex: 100 }}>
                <div style={{ padding: 'var(--space-md) var(--space-base)', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>{user.name}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{user.email}</div>
                  <span className="badge badge-primary" style={{ marginTop: 4, display: 'inline-flex' }}>
                    {ROLE_LABELS[user.role]}
                  </span>
                </div>
                <div className="dropdown-item" onClick={() => { setShowProfileMenu(false); navigate('/settings'); }}>
                  <Settings size={16} /> Settings
                </div>
                <div className="dropdown-divider" />
                <div className="dropdown-item" onClick={() => { setShowProfileMenu(false); logout(); }} style={{ color: 'var(--accent-danger)' }}>
                  <LogOut size={16} /> Sign Out
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
