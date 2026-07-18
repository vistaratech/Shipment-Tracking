import { useState, useEffect } from 'react';
import { BarChart3, Ship, DollarSign, Users, Package, TrendingUp, AlertTriangle, CheckCircle, Clock, Truck } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import db from '../../database/db';
import StatCard from '../../components/ui/StatCard';
import { StatsSkeleton } from '../../components/ui/Skeleton';
import { format, subDays } from 'date-fns';

const COLORS = ['#4F63F4', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#EC4899', '#F97316'];

export default function AnalyticsDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    const [orders, shipments, customers, suppliers, payments] = await Promise.all([
      db.orders.toArray(), db.shipments.toArray(), db.customers.toArray(),
      db.suppliers.toArray(), db.payments.toArray(),
    ]);

    const totalRevenue = orders.reduce((s, o) => s + (o.total_amount || 0), 0);
    const totalCost = orders.reduce((s, o) => s + (o.subtotal_inr || 0) + (o.shipping_cost || 0), 0);
    const profit = totalRevenue - totalCost;

    // Monthly trend
    const monthly = [];
    for (let i = 5; i >= 0; i--) {
      const d = subDays(new Date(), i * 30);
      const m = format(d, 'MMM');
      const mOrd = orders.filter(o => { const od = new Date(o.created_at); return od.getMonth() === d.getMonth(); });
      monthly.push({ month: m, revenue: Math.round(mOrd.reduce((s, o) => s + (o.total_amount || 0), 0) / 100000), orders: mOrd.length, shipments: shipments.filter(s => { const sd = new Date(s.created_at); return sd.getMonth() === d.getMonth(); }).length });
    }

    // Supplier performance radar
    const supplierPerf = suppliers.map(s => ({ name: s.company_name.split(' ')[0], onTime: s.on_time_rate, quality: 100 - s.defect_rate, orders: Math.min(s.total_orders * 2, 100), rating: s.rating * 20 }));

    // Shipping method distribution
    const methodDist = {};
    shipments.forEach(s => { const m = s.shipping_method || 'sea'; methodDist[m] = (methodDist[m] || 0) + 1; });
    const methodData = Object.entries(methodDist).map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value }));

    // Customer revenue
    const custRevenue = customers.slice(0, 6).map(c => {
      const cOrders = orders.filter(o => o.customer_id === c.id);
      return { name: c.company_name.split(' ').slice(0, 2).join(' '), revenue: Math.round(cOrders.reduce((s, o) => s + (o.total_amount || 0), 0) / 100000) };
    }).sort((a, b) => b.revenue - a.revenue);

    setData({
      totalRevenue, profit, totalOrders: orders.length, activeShipments: shipments.filter(s => s.current_status !== 'DELIVERED').length,
      deliveredCount: shipments.filter(s => s.current_status === 'DELIVERED').length,
      delayedCount: shipments.filter(s => ['delayed', 'at_risk', 'critical'].includes(s.health_status)).length,
      customerCount: customers.length, supplierCount: suppliers.length,
      avgOrderValue: Math.round(totalRevenue / (orders.length || 1)),
      monthly, supplierPerf, methodData, custRevenue,
    });
  }

  if (!data) return <div className="animate-fade-in"><div className="page-header"><h1 className="page-title">Analytics</h1></div><StatsSkeleton count={4} /></div>;

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><BarChart3 size={28} style={{ color: 'var(--accent-primary)' }} /> Analytics</h1>
          <p className="page-subtitle">Business intelligence and performance metrics</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard label="Total Revenue" value={`₹${(data.totalRevenue / 10000000).toFixed(2)} Cr`} icon={DollarSign} color="success" change={12} />
        <StatCard label="Gross Profit" value={`₹${(data.profit / 100000).toFixed(1)} L`} icon={TrendingUp} color="primary" change={8} />
        <StatCard label="Active Shipments" value={data.activeShipments} icon={Ship} color="info" />
        <StatCard label="Avg Order Value" value={`₹${(data.avgOrderValue / 100000).toFixed(1)} L`} icon={Package} color="purple" />
      </div>

      <div className="charts-grid">
        <div className="chart-container">
          <div className="chart-header"><h3 className="chart-title">Revenue & Orders Trend (₹ Lakhs)</h3></div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data.monthly}>
              <defs>
                <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4F63F4" stopOpacity={0.3}/><stop offset="95%" stopColor="#4F63F4" stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis stroke="var(--text-tertiary)" fontSize={11} />
              <Tooltip contentStyle={{ background: 'var(--bg-card-solid)', border: '1px solid var(--border-color)', borderRadius: 12 }} />
              <Legend />
              <Area type="monotone" dataKey="revenue" stroke="#4F63F4" fill="url(#gRev)" strokeWidth={2.5} name="Revenue" />
              <Line type="monotone" dataKey="orders" stroke="#10B981" strokeWidth={2} name="Orders" dot={{ r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <div className="chart-header"><h3 className="chart-title">Shipping Method Split</h3></div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={data.methodData} cx="50%" cy="50%" innerRadius={65} outerRadius={105} dataKey="value" paddingAngle={4}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {data.methodData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <div className="chart-header"><h3 className="chart-title">Top Customers by Revenue (₹ Lakhs)</h3></div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.custRevenue} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis type="number" stroke="var(--text-tertiary)" fontSize={11} />
              <YAxis type="category" dataKey="name" width={120} stroke="var(--text-tertiary)" fontSize={11} />
              <Tooltip contentStyle={{ background: 'var(--bg-card-solid)', border: '1px solid var(--border-color)', borderRadius: 12 }} />
              <Bar dataKey="revenue" fill="#4F63F4" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <div className="chart-header"><h3 className="chart-title">Supplier Performance</h3></div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={data.supplierPerf}>
              <PolarGrid stroke="var(--border-color)" />
              <PolarAngleAxis dataKey="name" stroke="var(--text-secondary)" fontSize={11} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="var(--border-light)" fontSize={10} />
              <Radar name="On-Time %" dataKey="onTime" stroke="#10B981" fill="#10B981" fillOpacity={0.15} />
              <Radar name="Quality %" dataKey="quality" stroke="#4F63F4" fill="#4F63F4" fillOpacity={0.15} />
              <Legend />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
