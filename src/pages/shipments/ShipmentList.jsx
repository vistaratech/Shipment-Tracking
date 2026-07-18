import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ship, Plus, Filter, Globe, Eye } from 'lucide-react';
import db from '../../database/db';
import DataTable from '../../components/ui/DataTable';
import { HealthBadge, ShippingMethodBadge } from '../../components/ui/Badge';
import { STAGE_MAP } from '../../config/constants';
import { format } from 'date-fns';

export default function ShipmentList() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    db.shipments.toArray().then(async (data) => {
      // Enrich with customer names
      const customers = await db.customers.toArray();
      const custMap = Object.fromEntries(customers.map(c => [c.id, c.company_name]));
      const enriched = data.map(s => ({
        ...s,
        customer_name: custMap[s.customer_id] || 'Unknown',
        status_label: STAGE_MAP[s.current_status]?.label || s.current_status,
      }));
      setShipments(enriched.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
      setLoading(false);
    });
  }, []);

  const columns = [
    { key: 'shipment_number', label: 'Shipment #', accessor: 'shipment_number', render: (row) => (
      <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--accent-primary)' }}>{row.shipment_number}</span>
    )},
    { key: 'customer', label: 'Customer', accessor: 'customer_name' },
    { key: 'status', label: 'Status', accessor: 'status_label', render: (row) => (
      <span className={`badge badge-primary badge-dot`}>{row.status_label}</span>
    )},
    { key: 'method', label: 'Method', accessor: 'shipping_method', render: (row) => <ShippingMethodBadge method={row.shipping_method} /> },
    { key: 'health', label: 'Health', accessor: 'health_status', render: (row) => <HealthBadge health={row.health_status} /> },
    { key: 'origin', label: 'Origin', accessor: 'origin_port', render: (row) => (
      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{row.origin_port || '—'}</span>
    )},
    { key: 'destination', label: 'Destination', accessor: 'destination_port', render: (row) => (
      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{row.destination_port || '—'}</span>
    )},
    { key: 'eta', label: 'ETA', accessor: (row) => row.estimated_arrival, render: (row) => (
      <span style={{ fontSize: 'var(--text-sm)' }}>{row.estimated_arrival ? format(new Date(row.estimated_arrival), 'dd MMM yyyy') : '—'}</span>
    )},
    { key: 'actions', label: '', sortable: false, width: 80, render: (row) => (
      <div className="table-actions">
        <button className="btn btn-ghost btn-icon btn-sm" onClick={(e) => { e.stopPropagation(); navigate('/tracking?shipment=' + row.id); }} title="Track">
          <Globe size={14} />
        </button>
        <button className="btn btn-ghost btn-icon btn-sm" onClick={(e) => { e.stopPropagation(); navigate('/shipments?id=' + row.id); }} title="View">
          <Eye size={14} />
        </button>
      </div>
    )},
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><Ship size={28} style={{ color: 'var(--accent-primary)' }} /> Shipments</h1>
          <p className="page-subtitle">Manage and track all shipments across the supply chain</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => navigate('/tracking')}>
            <Globe size={16} /> Live Tracking
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={shipments}
        searchPlaceholder="Search shipments..."
        onRowClick={(row) => navigate('/tracking?shipment=' + row.id)}
        exportable
        onExport={() => {}}
      />
    </div>
  );
}
