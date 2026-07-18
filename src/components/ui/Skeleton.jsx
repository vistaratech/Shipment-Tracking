export default function Skeleton({ type = 'text', count = 1, width, height, className = '' }) {
  const types = {
    text: { h: 14, w: '100%', mb: 'var(--space-sm)' },
    title: { h: 24, w: 200, mb: 'var(--space-md)' },
    card: { h: 120, w: '100%', mb: 0, radius: 'var(--radius-xl)' },
    avatar: { h: 40, w: 40, mb: 0, radius: '50%' },
    stat: { h: 100, w: '100%', mb: 0, radius: 'var(--radius-xl)' },
    chart: { h: 280, w: '100%', mb: 0, radius: 'var(--radius-xl)' },
    table: { h: 48, w: '100%', mb: 2, radius: 'var(--radius-sm)' },
  };

  const t = types[type] || types.text;
  const items = Array.from({ length: count }, (_, i) => i);

  return (
    <>
      {items.map((_, i) => (
        <div
          key={i}
          className={`skeleton ${className}`}
          style={{
            width: width || t.w,
            height: height || t.h,
            marginBottom: t.mb,
            borderRadius: t.radius || 'var(--radius-md)',
            ...(i === items.length - 1 && type === 'text' ? { width: '60%' } : {}),
          }}
        />
      ))}
    </>
  );
}

export function StatsSkeleton({ count = 4 }) {
  return (
    <div className="stats-grid">
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} type="stat" />
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="card" style={{ padding: 'var(--space-xl)' }}>
      <Skeleton type="title" />
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} type="table" />
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  return <Skeleton type="chart" />;
}
