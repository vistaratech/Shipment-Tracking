import { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Eye } from 'lucide-react';
import db from '../../database/db';
import DataTable from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/Badge';
import { format } from 'date-fns';

const fmt = (n) => '₹' + (n || 0).toLocaleString('en-IN');

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    db.orders.toArray().then(async (data) => {
      const customers = await db.customers.toArray();
      const custMap = Object.fromEntries(customers.map(c => [c.id, c.company_name]));
      setOrders(data.map(o => ({ ...o, customer_name: custMap[o.customer_id] || 'Unknown' }))
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
    });
  }, []);

  const columns = [
    { key: 'order_number', label: 'Order #', accessor: 'order_number', render: (r) => <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--accent-primary)' }}>{r.order_number}</span> },
    { key: 'customer', label: 'Customer', accessor: 'customer_name' },
    { key: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'payment', label: 'Payment', accessor: 'payment_status', render: (r) => <StatusBadge status={r.payment_status} /> },
    { key: 'total', label: 'Total', accessor: (r) => r.total_amount, render: (r) => <span style={{ fontWeight: 600 }}>{fmt(r.total_amount)}</span> },
    { key: 'method', label: 'Ship Via', accessor: 'shipping_method', render: (r) => <span className="badge badge-neutral" style={{ textTransform: 'capitalize' }}>{r.shipping_method}</span> },
    { key: 'date', label: 'Date', accessor: (r) => r.created_at, render: (r) => <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{format(new Date(r.created_at), 'dd MMM yyyy')}</span> },
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><ShoppingCart size={28} style={{ color: 'var(--accent-primary)' }} /> Orders</h1>
          <p className="page-subtitle">Manage import orders from customers</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary"><Plus size={16} /> New Order</button>
        </div>
      </div>
      <DataTable columns={columns} data={orders} searchPlaceholder="Search orders..." exportable onExport={() => {}} />
    </div>
  );
}
