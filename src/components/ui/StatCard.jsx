import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({ label, value, icon: Icon, color, change, changeLabel, onClick }) {
  const colorMap = {
    primary: { bg: 'var(--accent-primary-soft)', fg: 'var(--accent-primary)' },
    success: { bg: 'var(--accent-success-soft)', fg: 'var(--accent-success)' },
    warning: { bg: 'var(--accent-warning-soft)', fg: 'var(--accent-warning)' },
    danger: { bg: 'var(--accent-danger-soft)', fg: 'var(--accent-danger)' },
    info: { bg: 'var(--accent-info-soft)', fg: 'var(--accent-info)' },
    purple: { bg: 'var(--accent-purple-soft)', fg: 'var(--accent-purple)' },
  };

  const c = colorMap[color] || colorMap.primary;

  return (
    <div
      className="stat-card"
      style={{ '--stat-color': c.fg, cursor: onClick ? 'pointer' : 'default' }}
      onClick={onClick}
    >
      <div className="stat-card-content">
        <div className="stat-card-label">{label}</div>
        <div className="stat-card-value">{value}</div>
        {change !== undefined && (
          <div className={`stat-card-change ${change >= 0 ? 'positive' : 'negative'}`}>
            {change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(change)}% {changeLabel || 'vs last month'}
          </div>
        )}
      </div>
      {Icon && (
        <div className="stat-card-icon" style={{ background: c.bg }}>
          <Icon style={{ color: c.fg }} />
        </div>
      )}
    </div>
  );
}
