import { useState, useEffect } from 'react';
import { FileText, Download, Eye, Filter } from 'lucide-react';
import db from '../../database/db';
import DataTable from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/Badge';
import { DOCUMENT_TYPES } from '../../config/constants';
import { format } from 'date-fns';

export default function DocumentCenter() {
  const [documents, setDocuments] = useState([]);
  useEffect(() => { db.documents.toArray().then(d => setDocuments(d.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)))); }, []);

  const typeMap = Object.fromEntries(DOCUMENT_TYPES.map(d => [d.id, d.label]));

  const columns = [
    { key: 'title', label: 'Document', accessor: 'title', render: (r) => (
      <div className="flex items-center gap-md">
        <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'var(--accent-danger-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <FileText size={16} style={{ color: 'var(--accent-danger)' }} />
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{r.title}</div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{r.file_name}</div>
        </div>
      </div>
    )},
    { key: 'type', label: 'Type', accessor: 'type', render: (r) => <span className="badge badge-neutral">{typeMap[r.type] || r.type}</span> },
    { key: 'version', label: 'Ver', accessor: 'version', render: (r) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)' }}>v{r.version}</span> },
    { key: 'size', label: 'Size', accessor: 'file_size', render: (r) => <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{r.file_size ? (r.file_size / 1024).toFixed(0) + ' KB' : '—'}</span> },
    { key: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'date', label: 'Date', accessor: (r) => r.created_at, render: (r) => <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{format(new Date(r.created_at), 'dd MMM yyyy')}</span> },
    { key: 'actions', label: '', sortable: false, width: 60, render: () => (
      <button className="btn btn-ghost btn-icon btn-sm" title="Download"><Download size={14} /></button>
    )},
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><FileText size={28} style={{ color: 'var(--accent-danger)' }} /> Documents</h1>
          <p className="page-subtitle">All shipment and order documents in one place</p>
        </div>
      </div>
      <DataTable columns={columns} data={documents} searchPlaceholder="Search documents..." exportable onExport={() => {}} />
    </div>
  );
}
