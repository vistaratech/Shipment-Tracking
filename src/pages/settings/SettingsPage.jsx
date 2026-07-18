import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><Settings size={28} style={{ color: 'var(--text-secondary)' }} /> Settings</h1>
          <p className="page-subtitle">Platform configuration and preferences</p>
        </div>
      </div>
      <div className="card" style={{ padding: 'var(--space-xl)' }}>
        <h3 className="card-title" style={{ marginBottom: 'var(--space-lg)' }}>Company Profile</h3>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Company Name</label><input className="form-input" defaultValue="ShipFlow Logistics Pvt Ltd" /></div>
          <div className="form-group"><label className="form-label">Email</label><input className="form-input" defaultValue="info@shipflow.com" /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label className="form-label">Phone</label><input className="form-input" defaultValue="+91 22 4567 8900" /></div>
          <div className="form-group"><label className="form-label">GSTIN</label><input className="form-input" defaultValue="27AADCS1234F1ZP" /></div>
        </div>
        <div className="form-group"><label className="form-label">Address</label><textarea className="form-textarea" defaultValue="15th Floor, World Trade Centre, Cuffe Parade, Mumbai 400005" rows={3} /></div>
        <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-lg)' }}>
          <button className="btn btn-primary">Save Changes</button>
          <button className="btn btn-secondary">Cancel</button>
        </div>
      </div>
    </div>
  );
}
