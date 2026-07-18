import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ship, Package, CheckCircle, Clock, FileText, HelpCircle, ArrowUpRight } from 'lucide-react';
import db from '../../database/db';
import StatCard from '../../components/ui/StatCard';
import { StatusBadge, HealthBadge, ShippingMethodBadge } from '../../components/ui/Badge';
import { useAuth } from '../../context/AuthContext';
import { STAGE_MAP, SHIPMENT_STAGES } from '../../config/constants';
import { format } from 'date-fns';

export default function CustomerDashboard() {
  const [data, setData] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    // Find customer record for this user
    const customer = await db.customers.where('user_id').equals(user.id).first();
    if (!customer) {
      setData({ noCustomer: true });
      return;
    }

    const [orders, shipments, documents, payments] = await Promise.all([
      db.orders.where('customer_id').equals(customer.id).toArray(),
      db.shipments.where('customer_id').equals(customer.id).toArray(),
      db.documents.filter(d => orders.some(o => o.id === d.order_id)).toArray(),
      db.payments.where('customer_id').equals(customer.id).toArray(),
    ]);

    const activeShipments = shipments.filter(s => s.current_status !== 'DELIVERED');
    const deliveredShipments = shipments.filter(s => s.current_status === 'DELIVERED');

    setData({
      customer, orders, shipments, documents, payments,
      activeShipments, deliveredShipments,
      activeCount: activeShipments.length,
      deliveredCount: deliveredShipments.length,
      totalOrders: orders.length,
      totalPaid: payments.filter(p => p.status === 'completed').reduce((s, p) => s + p.amount, 0),
    });
  }

  if (!data) return <div className="page-header"><h1 className="page-title">Loading...</h1></div>;
  if (data.noCustomer) return (
    <div className="empty-state">
      <div className="empty-state-icon"><Package /></div>
      <h2 className="empty-state-title">No Customer Profile</h2>
      <p className="empty-state-description">Your account is not linked to a customer profile. Please contact admin.</p>
    </div>
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="page-subtitle">{data.customer.company_name} — Track your shipments and manage orders</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => navigate('/tracking')}>
            <Ship size={16} /> Track Shipments
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="stats-grid">
        <StatCard label="Active Shipments" value={data.activeCount} icon={Ship} color="primary" onClick={() => navigate('/shipments')} />
        <StatCard label="Delivered" value={data.deliveredCount} icon={CheckCircle} color="success" />
        <StatCard label="Total Orders" value={data.totalOrders} icon={Package} color="info" />
        <StatCard label="Total Paid" value={`₹${(data.totalPaid / 100000).toFixed(1)}L`} icon={Clock} color="warning" />
      </div>

      {/* Active Shipments */}
      {data.activeShipments.length > 0 && (
        <div className="card" style={{ marginBottom: 'var(--space-2xl)' }}>
          <div className="card-header">
            <h3 className="card-title">🚢 Active Shipments</h3>
          </div>
          {data.activeShipments.map((s) => {
            const stageIndex = SHIPMENT_STAGES.findIndex(st => st.id === s.current_status);
            const progress = ((stageIndex + 1) / SHIPMENT_STAGES.length) * 100;

            return (
              <div key={s.id} style={{ padding: 'var(--space-xl)', borderBottom: '1px solid var(--border-light)', cursor: 'pointer' }}
                onClick={() => navigate('/tracking')}>
                <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-md)' }}>
                  <div>
                    <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)' }}>{s.shipment_number}</span>
                    <span style={{ marginLeft: 'var(--space-md)' }}><HealthBadge health={s.health_status} /></span>
                  </div>
                  <ShippingMethodBadge method={s.shipping_method} />
                </div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>
                  {s.origin_port} → {s.destination_port}
                </div>
                {/* Stage progress */}
                <div className="stage-progress">
                  {SHIPMENT_STAGES.map((stage, i) => (
                    <div key={stage.id}
                      className={`stage-dot ${i <= stageIndex ? 'completed' : ''} ${i === stageIndex ? 'current' : ''}`}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between" style={{ marginTop: 'var(--space-sm)', fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                  <span>{STAGE_MAP[s.current_status]?.label}</span>
                  <span>ETA: {s.estimated_delivery ? format(new Date(s.estimated_delivery), 'dd MMM yyyy') : 'TBD'}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-base)' }}>
        {[
          { label: 'My Orders', icon: Package, path: '/orders', color: 'var(--accent-primary)' },
          { label: 'Documents', icon: FileText, path: '/documents', color: 'var(--accent-success)' },
          { label: 'Support', icon: HelpCircle, path: '/support', color: 'var(--accent-warning)' },
          { label: 'Notifications', icon: Clock, path: '/notifications', color: 'var(--accent-purple)' },
        ].map((action) => (
          <div key={action.label} className="card" style={{ padding: 'var(--space-xl)', cursor: 'pointer', textAlign: 'center' }}
            onClick={() => navigate(action.path)}>
            <action.icon size={28} style={{ color: action.color, marginBottom: 'var(--space-md)' }} />
            <div style={{ fontWeight: 600 }}>{action.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
