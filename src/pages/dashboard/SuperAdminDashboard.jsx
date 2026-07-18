import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Ship, Package, Users, TrendingUp, AlertTriangle, Truck, Globe,
  ArrowUpRight, Clock, DollarSign, ShoppingCart, Warehouse,
  CheckCircle, BarChart3
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
  ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import db from '../../database/db';
import StatCard from '../../components/ui/StatCard';
import { StatsSkeleton } from '../../components/ui/Skeleton';
import { HealthBadge, StatusBadge, ShippingMethodBadge } from '../../components/ui/Badge';
import { useAuth } from '../../context/AuthContext';
import { SHIPMENT_STAGES, STAGE_MAP } from '../../config/constants';
import { format, subDays } from 'date-fns';

const COLORS = ['#4F63F4', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#EC4899', '#F97316'];
const fmt = (n) => {
  if (n >= 10000000) return '₹' + (n / 10000000).toFixed(2) + ' Cr';
  if (n >= 100000) return '₹' + (n / 100000).toFixed(1) + ' L';
  if (n >= 1000) return '₹' + (n / 1000).toFixed(0) + 'K';
  return '₹' + n.toLocaleString('en-IN');
};

export default function SuperAdminDashboard() {
  const [data, setData] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    const [orders, shipments, customers, suppliers, payments] = await Promise.all([
      db.orders.toArray(), db.shipments.toArray(), db.customers.toArray(),
      db.suppliers.toArray(), db.payments.toArray(),
    ]);

    const totalRevenue = orders.reduce((s, o) => s + (o.total_amount || 0), 0);
    const totalPaid = payments.filter(p => p.status === 'completed').reduce((s, p) => s + p.amount, 0);
    const activeShipments = shipments.filter(s => s.current_status !== 'DELIVERED');
    const delayedShipments = shipments.filter(s => s.health_status === 'delayed' || s.health_status === 'at_risk' || s.health_status === 'critical');
    const deliveredCount = shipments.filter(s => s.current_status === 'DELIVERED').length;

    // Status distribution for donut
    const statusDist = {};
    shipments.forEach(s => {
      const label = STAGE_MAP[s.current_status]?.label || s.current_status;
      statusDist[label] = (statusDist[label] || 0) + 1;
    });
    const statusChartData = Object.entries(statusDist).map(([name, value]) => ({ name, value }));

    // Monthly revenue
    const monthlyData = [];
    for (let i = 5; i >= 0; i--) {
      const d = subDays(new Date(), i * 30);
      const month = format(d, 'MMM');
      const mOrders = orders.filter(o => {
        const od = new Date(o.created_at);
        return od.getMonth() === d.getMonth() && od.getFullYear() === d.getFullYear();
      });
      const revenue = mOrders.reduce((s, o) => s + (o.total_amount || 0), 0);
      monthlyData.push({ month, revenue: Math.round(revenue / 100000), orders: mOrders.length });
    }

    // Shipping method distribution
    const methodDist = {};
    shipments.forEach(s => {
      const m = s.shipping_method || 'sea';
      methodDist[m] = (methodDist[m] || 0) + 1;
    });
    const methodData = Object.entries(methodDist).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1), value,
    }));

    // Recent shipments
    const recentShipments = [...shipments]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 5);

    setData({
      activeShipments: activeShipments.length,
      totalRevenue, totalPaid, delayedCount: delayedShipments.length,
      deliveredCount, customerCount: customers.length,
      supplierCount: suppliers.length, orderCount: orders.length,
      shipmentCount: shipments.length, pendingPayments: totalRevenue - totalPaid,
      statusChartData, monthlyData, methodData, recentShipments,
    });
  }

  if (!data) {
    return (
      <div className="animate-fade-in">
        <div className="page-header">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">Loading...</p>
          </div>
        </div>
        <StatsSkeleton count={4} />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="page-subtitle">Here's what's happening across your logistics operations today.</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary" onClick={() => navigate('/analytics')}>
            <BarChart3 size={16} /> Analytics
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/tracking')}>
            <Globe size={16} /> Live Tracking
          </button>
        </div>
      </div>

      {/* Primary KPIs */}
      <div className="stats-grid">
        <StatCard label="Active Shipments" value={data.activeShipments} icon={Ship} color="primary" change={12} onClick={() => navigate('/shipments')} />
        <StatCard label="Total Revenue" value={fmt(data.totalRevenue)} icon={DollarSign} color="success" change={8.5} />
        <StatCard label="Delayed Shipments" value={data.delayedCount} icon={AlertTriangle} color={data.delayedCount > 0 ? 'danger' : 'success'} />
        <StatCard label="Delivered" value={data.deliveredCount} icon={CheckCircle} color="info" change={15} />
      </div>

      {/* Secondary KPIs */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
        <StatCard label="Total Orders" value={data.orderCount} icon={ShoppingCart} color="primary" />
        <StatCard label="Customers" value={data.customerCount} icon={Users} color="success" />
        <StatCard label="Suppliers" value={data.supplierCount} icon={Warehouse} color="warning" />
        <StatCard label="Pending Payments" value={fmt(data.pendingPayments)} icon={Clock} color="danger" />
      </div>

      {/* Charts Row */}
      <div className="charts-grid">
        {/* Monthly Revenue */}
        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Monthly Revenue (₹ Lakhs)</h3>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={data.monthlyData}>
              <defs>
                <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F63F4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4F63F4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={11} />
              <Tooltip contentStyle={{ background: 'var(--bg-card-solid)', border: '1px solid var(--border-color)', borderRadius: 12, fontSize: 13 }} />
              <Area type="monotone" dataKey="revenue" stroke="#4F63F4" fill="url(#gradRevenue)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Shipment Status Distribution */}
        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Shipment Status Distribution</h3>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={data.statusChartData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" paddingAngle={3}
                label={({ name, percent }) => `${name.split(' ')[0]} ${(percent * 100).toFixed(0)}%`}
                labelLine={{ stroke: 'var(--text-tertiary)' }}>
                {data.statusChartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: 'var(--bg-card-solid)', border: '1px solid var(--border-color)', borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Shipments Table */}
      <div className="card" style={{ marginBottom: 'var(--space-2xl)' }}>
        <div className="card-header">
          <h3 className="card-title">Recent Shipments</h3>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/shipments')}>
            View All <ArrowUpRight size={14} />
          </button>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Shipment #</th>
                <th>Status</th>
                <th>Method</th>
                <th>Health</th>
                <th>Origin</th>
                <th>Destination</th>
                <th>ETA</th>
              </tr>
            </thead>
            <tbody>
              {data.recentShipments.map((s) => (
                <tr key={s.id} onClick={() => navigate(`/shipments?id=${s.id}`)} style={{ cursor: 'pointer' }}>
                  <td style={{ fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)' }}>{s.shipment_number}</td>
                  <td><StatusBadge status={s.current_status?.toLowerCase()} /></td>
                  <td><ShippingMethodBadge method={s.shipping_method} /></td>
                  <td><HealthBadge health={s.health_status} /></td>
                  <td style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{s.origin_port}</td>
                  <td style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{s.destination_port}</td>
                  <td style={{ fontSize: 'var(--text-sm)' }}>
                    {s.estimated_arrival ? format(new Date(s.estimated_arrival), 'dd MMM yyyy') : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
