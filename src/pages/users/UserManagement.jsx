import { useState, useEffect } from 'react';
import { UserCog, Plus, Shield, Edit, Trash2 } from 'lucide-react';
import db from '../../database/db';
import DataTable from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/Badge';
import { ROLE_LABELS, ROLE_COLORS } from '../../config/roles';
import { format } from 'date-fns';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    db.users.toArray().then(data => setUsers(data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))));
  }, []);

  const columns = [
    { key: 'name', label: 'User', accessor: 'name', render: (r) => (
      <div className="flex items-center gap-md">
        <div style={{
          width: 36, height: 36, borderRadius: 'var(--radius-full)',
          background: ROLE_COLORS[r.role] || 'var(--accent-primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontWeight: 700, fontSize: 'var(--text-sm)', flexShrink: 0,
        }}>
          {r.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
        </div>
        <div>
          <div style={{ fontWeight: 600 }}>{r.name}</div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{r.email}</div>
        </div>
      </div>
    )},
    { key: 'role', label: 'Role', accessor: 'role', render: (r) => (
      <span className="badge" style={{
        background: ROLE_COLORS[r.role] + '18', color: ROLE_COLORS[r.role],
        fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4,
      }}>
        <Shield size={11} /> {ROLE_LABELS[r.role]}
      </span>
    )},
    { key: 'department', label: 'Department', accessor: 'department', render: (r) => <span style={{ color: 'var(--text-secondary)' }}>{r.department || '—'}</span> },
    { key: 'phone', label: 'Phone', accessor: 'phone', render: (r) => <span style={{ fontSize: 'var(--text-sm)', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{r.phone}</span> },
    { key: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'created', label: 'Joined', accessor: (r) => r.created_at, render: (r) => <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{format(new Date(r.created_at), 'dd MMM yyyy')}</span> },
    { key: 'actions', label: '', sortable: false, width: 80, render: () => (
      <div className="table-actions">
        <button className="btn btn-ghost btn-icon btn-sm" title="Edit"><Edit size={14} /></button>
        <button className="btn btn-ghost btn-icon btn-sm" title="Delete" style={{ color: 'var(--accent-danger)' }}><Trash2 size={14} /></button>
      </div>
    )},
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><UserCog size={28} style={{ color: 'var(--accent-purple)' }} /> User Management</h1>
          <p className="page-subtitle">Manage platform users and role assignments</p>
        </div>
        <div className="page-actions"><button className="btn btn-primary"><Plus size={16} /> Add User</button></div>
      </div>
      <DataTable columns={columns} data={users} searchPlaceholder="Search users..." />
    </div>
  );
}
