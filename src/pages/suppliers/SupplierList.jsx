import { useState, useEffect } from 'react';
import { Factory, Plus, Star } from 'lucide-react';
import db from '../../database/db';
import DataTable from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/Badge';

export default function SupplierList() {
  const [suppliers, setSuppliers] = useState([]);
  useEffect(() => { db.suppliers.toArray().then(setSuppliers); }, []);

  const columns = [
    { key: 'company', label: 'Company', accessor: 'company_name', render: (r) => <span style={{ fontWeight: 600 }}>{r.company_name}</span> },
    { key: 'contact', label: 'Contact', accessor: 'contact_person' },
    { key: 'city', label: 'City', accessor: 'city' },
    { key: 'categories', label: 'Categories', accessor: (r) => r.product_categories?.join(', '), render: (r) => <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{r.product_categories?.join(', ')}</span> },
    { key: 'rating', label: 'Rating', accessor: 'rating', render: (r) => (
      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <Star size={12} style={{ color: '#F59E0B', fill: '#F59E0B' }} /> {r.rating}
      </span>
    )},
    { key: 'ontime', label: 'On-Time %', accessor: 'on_time_rate', render: (r) => <span style={{ fontWeight: 600, color: r.on_time_rate >= 90 ? 'var(--accent-success)' : 'var(--accent-warning)' }}>{r.on_time_rate}%</span> },
    { key: 'orders', label: 'Orders', accessor: 'total_orders' },
    { key: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><Factory size={28} style={{ color: 'var(--accent-warning)' }} /> Suppliers</h1>
          <p className="page-subtitle">Manage Chinese suppliers and performance</p>
        </div>
        <div className="page-actions"><button className="btn btn-primary"><Plus size={16} /> Add Supplier</button></div>
      </div>
      <DataTable columns={columns} data={suppliers} searchPlaceholder="Search suppliers..." exportable onExport={() => {}} />
    </div>
  );
}
