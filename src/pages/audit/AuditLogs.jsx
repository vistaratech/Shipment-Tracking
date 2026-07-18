import { useState, useEffect } from 'react';
import { ShieldCheck, Filter } from 'lucide-react';
import db from '../../database/db';
import DataTable from '../../components/ui/DataTable';
import { format } from 'date-fns';

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    Promise.all([db.auditLogs.toArray(), db.users.toArray()]).then(([auditData, usersData]) => {
      const userMap = Object.fromEntries(usersData.map(u => [u.id, u.name]));
      setLogs(auditData.map(l => ({
        ...l,
        user_name: userMap[l.userId] || 'System',
      })).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    });
  }, []);

  const actionColors = {
    create: 'var(--accent-success)', update: 'var(--accent-warning)',
    delete: 'var(--accent-danger)', view: 'var(--accent-info)',
    login: 'var(--accent-primary)', logout: 'var(--text-secondary)',
  };

  const columns = [
    { key: 'timestamp', label: 'Timestamp', accessor: (r) => r.createdAt, render: (r) => (
      <span style={{ fontSize: 'var(--text-sm)', fontFamily: 'var(--font-mono)' }}>
        {format(new Date(r.createdAt), 'dd MMM yyyy HH:mm:ss')}
      </span>
    )},
    { key: 'user', label: 'User', accessor: 'user_name', render: (r) => <span style={{ fontWeight: 600 }}>{r.user_name}</span> },
    { key: 'action', label: 'Action', accessor: 'action', render: (r) => (
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: '2px 10px', borderRadius: 'var(--radius-full)',
        background: (actionColors[r.action] || 'var(--text-secondary)') + '15',
        color: actionColors[r.action] || 'var(--text-secondary)',
        fontSize: 'var(--text-xs)', fontWeight: 600, textTransform: 'uppercase',
      }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />
        {r.action}
      </span>
    )},
    { key: 'entity', label: 'Entity', accessor: 'entity', render: (r) => (
      <span className="badge badge-neutral" style={{ textTransform: 'capitalize' }}>{r.entity}</span>
    )},
    { key: 'entityId', label: 'Entity ID', accessor: 'entityId', render: (r) => (
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
        {r.entityId || '—'}
      </span>
    )},
    { key: 'changes', label: 'Changes', accessor: (r) => r.changes ? JSON.stringify(r.changes) : '', render: (r) => {
      if (!r.changes) return <span style={{ color: 'var(--text-muted)' }}>—</span>;
      return (
        <span style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
          {Object.entries(r.changes).map(([k, v]) => `${k}: ${v.old}→${v.new}`).join(', ')}
        </span>
      );
    }},
    { key: 'ip', label: 'IP Address', accessor: 'ip_address', render: (r) => (
      <span style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)' }}>{r.ip_address || '—'}</span>
    )},
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><ShieldCheck size={28} style={{ color: 'var(--accent-success)' }} /> Audit Logs</h1>
          <p className="page-subtitle">Complete system activity log for security and compliance</p>
        </div>
      </div>
      <DataTable columns={columns} data={logs} searchPlaceholder="Search logs..." pageSize={50} exportable onExport={() => {}} />
    </div>
  );
}
