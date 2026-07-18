import { useState, useEffect } from 'react';
import { Bell, Check, CheckCheck, Trash2 } from 'lucide-react';
import db from '../../database/db';
import { useAuth } from '../../context/AuthContext';
import { format, formatDistanceToNow } from 'date-fns';

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');
  const { user } = useAuth();

  useEffect(() => { loadNotifications(); }, [user]);

  async function loadNotifications() {
    if (!user) return;
    const all = await db.notifications.where('user_id').equals(user.id).toArray();
    setNotifications(all.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
  }

  async function markAsRead(id) {
    await db.notifications.update(id, { is_read: true, read_at: new Date().toISOString() });
    loadNotifications();
  }

  async function markAllRead() {
    const unread = notifications.filter(n => !n.is_read);
    await Promise.all(unread.map(n => db.notifications.update(n.id, { is_read: true, read_at: new Date().toISOString() })));
    loadNotifications();
  }

  const filtered = filter === 'all' ? notifications : filter === 'unread' ? notifications.filter(n => !n.is_read) : notifications.filter(n => n.type === filter);
  const unreadCount = notifications.filter(n => !n.is_read).length;

  const typeColors = {
    shipment_update: 'var(--accent-primary)', order_update: 'var(--accent-success)',
    document: 'var(--accent-info)', payment: 'var(--accent-warning)',
    system: 'var(--accent-purple)', alert: 'var(--accent-danger)',
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><Bell size={28} style={{ color: 'var(--accent-warning)' }} /> Notifications</h1>
          <p className="page-subtitle">{unreadCount} unread notifications</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary" onClick={markAllRead}><CheckCheck size={16} /> Mark All Read</button>
        </div>
      </div>

      {/* Filters */}
      <div className="tabs">
        {['all', 'unread', 'shipment_update', 'order_update', 'payment', 'system'].map(f => (
          <button key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f === 'unread' ? `Unread (${unreadCount})` : f.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="card">
        {filtered.length === 0 ? (
          <div className="empty-state" style={{ padding: 'var(--space-3xl)' }}>
            <div className="empty-state-icon"><Bell /></div>
            <h3 className="empty-state-title">No notifications</h3>
            <p className="empty-state-description">You're all caught up!</p>
          </div>
        ) : (
          filtered.map((n) => (
            <div key={n.id} style={{
              padding: 'var(--space-base) var(--space-xl)',
              borderBottom: '1px solid var(--border-light)',
              display: 'flex', gap: 'var(--space-md)', alignItems: 'flex-start',
              background: n.is_read ? 'transparent' : 'var(--accent-primary-soft)',
              cursor: 'pointer',
              transition: 'background var(--transition-fast)',
            }} onClick={() => !n.is_read && markAsRead(n.id)}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%', marginTop: 6, flexShrink: 0,
                background: n.is_read ? 'transparent' : (typeColors[n.type] || 'var(--accent-primary)'),
                border: n.is_read ? '2px solid var(--border-color)' : 'none',
              }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: n.is_read ? 400 : 600, fontSize: 'var(--text-base)' }}>{n.title}</div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 2 }}>{n.message}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: 4 }}>
                  {formatDistanceToNow(new Date(n.created_at), { addSuffix: true })}
                </div>
              </div>
              {!n.is_read && (
                <button className="btn btn-ghost btn-icon btn-sm" onClick={(e) => { e.stopPropagation(); markAsRead(n.id); }}>
                  <Check size={14} />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
