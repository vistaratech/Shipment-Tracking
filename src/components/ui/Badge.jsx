export function Badge({ children, variant = 'neutral', dot = false, className = '' }) {
  return (
    <span className={`badge badge-${variant} ${dot ? 'badge-dot' : ''} ${className}`}>
      {children}
    </span>
  );
}

export function HealthBadge({ health }) {
  const map = {
    on_track: { variant: 'success', label: 'On Track' },
    at_risk: { variant: 'warning', label: 'At Risk' },
    delayed: { variant: 'danger', label: 'Delayed' },
    critical: { variant: 'danger', label: 'Critical' },
  };
  const h = map[health] || map.on_track;
  return <Badge variant={h.variant} dot>{h.label}</Badge>;
}

export function StatusBadge({ status }) {
  const map = {
    active: 'success', inactive: 'neutral', draft: 'neutral',
    confirmed: 'primary', processing: 'warning', shipped: 'purple',
    in_transit: 'info', delivered: 'success', cancelled: 'danger',
    unpaid: 'danger', partial: 'warning', paid: 'success',
    open: 'primary', in_progress: 'warning', waiting: 'purple',
    resolved: 'success', closed: 'neutral', suspended: 'danger',
    blacklisted: 'danger',
    pending: 'warning', completed: 'success', failed: 'danger', refunded: 'info',
    available: 'success', loading: 'warning', unloading: 'warning', empty: 'neutral',
    qc_pending: 'warning', qc_passed: 'success', qc_failed: 'danger',
    packed: 'info', dispatched: 'purple', received: 'success',
  };
  const variant = map[status] || 'neutral';
  const label = status?.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Unknown';
  return <Badge variant={variant} dot>{label}</Badge>;
}

export function ShippingMethodBadge({ method }) {
  const map = {
    sea: { variant: 'primary', label: '🚢 Sea' },
    air: { variant: 'purple', label: '✈️ Air' },
    rail: { variant: 'warning', label: '🚂 Rail' },
    road: { variant: 'success', label: '🚛 Road' },
  };
  const m = map[method] || { variant: 'neutral', label: method };
  return <Badge variant={m.variant}>{m.label}</Badge>;
}

export default Badge;
