import { useState, useEffect } from 'react';
import { Users, Plus } from 'lucide-react';
import db from '../../database/db';
import DataTable from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/Badge';

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);
  useEffect(() => { db.customers.toArray().then(setCustomers); }, []);

  const columns = [
    { key: 'company', label: 'Company', accessor: 'company_name', render: (r) => <span style={{ fontWeight: 600 }}>{r.company_name}</span> },
    { key: 'contact', label: 'Contact', accessor: 'contact_person' },
    { key: 'email', label: 'Email', accessor: 'email', render: (r) => <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{r.email}</span> },
    { key: 'city', label: 'City', accessor: 'city' },
    { key: 'type', label: 'Type', accessor: 'customer_type', render: (r) => <span className={`badge badge-${r.customer_type === 'enterprise' ? 'purple' : r.customer_type === 'premium' ? 'primary' : 'neutral'}`} style={{ textTransform: 'capitalize' }}>{r.customer_type}</span> },
    { key: 'outstanding', label: 'Outstanding', accessor: (r) => r.outstanding_balance, render: (r) => <span style={{ fontWeight: 600, color: r.outstanding_balance > 0 ? 'var(--accent-danger)' : 'var(--accent-success)' }}>₹{(r.outstanding_balance/100000).toFixed(1)}L</span> },
    { key: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><Users size={28} style={{ color: 'var(--accent-primary)' }} /> Customers</h1>
          <p className="page-subtitle">Manage your customer relationships</p>
        </div>
        <div className="page-actions"><button className="btn btn-primary"><Plus size={16} /> Add Customer</button></div>
      </div>
      <DataTable columns={columns} data={customers} searchPlaceholder="Search customers..." exportable onExport={() => {}} />
    </div>
  );
}
