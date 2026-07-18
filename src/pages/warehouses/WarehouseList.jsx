import { useState, useEffect } from 'react';
import { Warehouse, MapPin } from 'lucide-react';
import db from '../../database/db';
import StatCard from '../../components/ui/StatCard';
import { StatusBadge } from '../../components/ui/Badge';

export default function WarehouseList() {
  const [warehouses, setWarehouses] = useState([]);
  useEffect(() => { db.warehouses.toArray().then(setWarehouses); }, []);

  const cn = warehouses.filter(w => w.type === 'china');
  const inw = warehouses.filter(w => w.type === 'india');

  const WarehouseCard = ({ wh }) => {
    const utilization = wh.capacity_sqm ? Math.round((wh.used_sqm / wh.capacity_sqm) * 100) : 0;
    const color = utilization > 80 ? 'var(--accent-danger)' : utilization > 60 ? 'var(--accent-warning)' : 'var(--accent-success)';

    return (
      <div className="card" style={{ padding: 'var(--space-xl)' }}>
        <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-lg)' }}>
          <div>
            <h3 style={{ fontWeight: 700, fontSize: 'var(--text-lg)' }}>{wh.name}</h3>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
              <MapPin size={12} /> {wh.city}, {wh.country}
            </div>
          </div>
          <StatusBadge status={wh.status} />
        </div>
        <div style={{ marginBottom: 'var(--space-md)' }}>
          <div className="flex items-center justify-between" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-xs)' }}>
            <span>Capacity Utilization</span>
            <span style={{ fontWeight: 700, color }}>{utilization}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: `${utilization}%`, background: color }} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>
          <div><span style={{ color: 'var(--text-tertiary)' }}>Total</span><br /><strong>{wh.capacity_sqm?.toLocaleString()} sqm</strong></div>
          <div><span style={{ color: 'var(--text-tertiary)' }}>Used</span><br /><strong>{wh.used_sqm?.toLocaleString()} sqm</strong></div>
          <div><span style={{ color: 'var(--text-tertiary)' }}>Code</span><br /><strong style={{ fontFamily: 'var(--font-mono)' }}>{wh.code}</strong></div>
          <div><span style={{ color: 'var(--text-tertiary)' }}>Type</span><br /><strong style={{ textTransform: 'capitalize' }}>{wh.type}</strong></div>
        </div>
      </div>
    );
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><Warehouse size={28} style={{ color: 'var(--accent-purple)' }} /> Warehouses</h1>
          <p className="page-subtitle">China and India warehouse operations</p>
        </div>
      </div>
      {cn.length > 0 && (
        <>
          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-base)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>🇨🇳 China Warehouses</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: 'var(--space-base)', marginBottom: 'var(--space-2xl)' }}>
            {cn.map(w => <WarehouseCard key={w.id} wh={w} />)}
          </div>
        </>
      )}
      {inw.length > 0 && (
        <>
          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-base)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>🇮🇳 India Warehouses</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: 'var(--space-base)' }}>
            {inw.map(w => <WarehouseCard key={w.id} wh={w} />)}
          </div>
        </>
      )}
    </div>
  );
}
