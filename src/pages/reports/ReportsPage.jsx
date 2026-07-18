import { ClipboardList, Download, FileText, BarChart3, Ship, DollarSign } from 'lucide-react';

const reports = [
  { title: 'Monthly Shipment Summary', description: 'Overview of all shipments, status, and delays for the month', icon: Ship, color: 'var(--accent-primary)' },
  { title: 'Revenue Report', description: 'Order revenue, payments received, and outstanding balances', icon: DollarSign, color: 'var(--accent-success)' },
  { title: 'Supplier Performance', description: 'On-time rates, defect rates, and supplier ratings', icon: BarChart3, color: 'var(--accent-warning)' },
  { title: 'Customs & Compliance', description: 'Customs clearance times, duty payments, and compliance status', icon: FileText, color: 'var(--accent-danger)' },
  { title: 'Warehouse Utilization', description: 'Capacity usage across China and India warehouses', icon: ClipboardList, color: 'var(--accent-purple)' },
  { title: 'Customer Statement', description: 'Per-customer order history, payments, and outstanding dues', icon: FileText, color: 'var(--accent-info)' },
];

export default function ReportsPage() {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><ClipboardList size={28} style={{ color: 'var(--accent-info)' }} /> Reports</h1>
          <p className="page-subtitle">Generate and download business reports</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--space-base)' }}>
        {reports.map((report) => (
          <div key={report.title} className="card" style={{ padding: 'var(--space-xl)', display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <div className="flex items-center gap-md">
              <div style={{
                width: 44, height: 44, borderRadius: 'var(--radius-lg)',
                background: report.color + '15', display: 'flex',
                alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <report.icon size={20} style={{ color: report.color }} />
              </div>
              <div>
                <h3 style={{ fontWeight: 700, fontSize: 'var(--text-lg)' }}>{report.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{report.description}</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'auto' }}>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}><Download size={14} /> PDF</button>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}><Download size={14} /> Excel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
