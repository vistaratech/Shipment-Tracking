import { useState, useEffect } from 'react';
import { HelpCircle, Plus, MessageSquare, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import db from '../../database/db';
import DataTable from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import { format, formatDistanceToNow } from 'date-fns';

export default function SupportTickets() {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState({});

  useEffect(() => {
    Promise.all([
      db.supportTickets.toArray(),
      db.customers.toArray(),
      db.users.toArray(),
    ]).then(([tix, customers, allUsers]) => {
      const custMap = Object.fromEntries(customers.map(c => [c.id, c.company_name]));
      const userMap = Object.fromEntries(allUsers.map(u => [u.id, u.name]));
      setUsers(userMap);
      setTickets(tix.map(t => ({
        ...t,
        customer_name: custMap[t.customer_id] || 'Unknown',
        assigned_name: userMap[t.assigned_to] || 'Unassigned',
      })).sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
    });
  }, []);

  async function openTicket(ticket) {
    setSelectedTicket(ticket);
    const msgs = await db.messages.where('ticket_id').equals(ticket.id).toArray();
    setMessages(msgs.sort((a, b) => new Date(a.created_at) - new Date(b.created_at)));
  }

  const priorityColors = {
    low: 'var(--accent-info)', normal: 'var(--accent-primary)',
    high: 'var(--accent-warning)', urgent: 'var(--accent-danger)',
  };

  const columns = [
    { key: 'ticket_number', label: 'Ticket #', accessor: 'ticket_number', render: (r) => (
      <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--accent-primary)' }}>{r.ticket_number}</span>
    )},
    { key: 'subject', label: 'Subject', accessor: 'subject', render: (r) => (
      <div>
        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{r.subject}</div>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: 2 }}>{r.customer_name}</div>
      </div>
    )},
    { key: 'category', label: 'Category', accessor: 'category', render: (r) => (
      <span className="badge badge-neutral" style={{ textTransform: 'capitalize' }}>{r.category}</span>
    )},
    { key: 'priority', label: 'Priority', accessor: 'priority', render: (r) => (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 'var(--text-sm)', fontWeight: 600, color: priorityColors[r.priority] || 'var(--text-secondary)', textTransform: 'capitalize' }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: priorityColors[r.priority] }} />{r.priority}
      </span>
    )},
    { key: 'status', label: 'Status', accessor: 'status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'assigned', label: 'Assigned To', accessor: 'assigned_name', render: (r) => (
      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{r.assigned_name}</span>
    )},
    { key: 'date', label: 'Created', accessor: (r) => r.created_at, render: (r) => (
      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
        {formatDistanceToNow(new Date(r.created_at), { addSuffix: true })}
      </span>
    )},
  ];

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title"><HelpCircle size={28} style={{ color: 'var(--accent-warning)' }} /> Support Tickets</h1>
          <p className="page-subtitle">Customer issues and resolution tracking</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary"><Plus size={16} /> New Ticket</button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={tickets}
        searchPlaceholder="Search tickets..."
        onRowClick={openTicket}
      />

      {/* Ticket Detail Modal */}
      <Modal
        isOpen={!!selectedTicket}
        onClose={() => setSelectedTicket(null)}
        title={selectedTicket?.ticket_number || ''}
        size="lg"
        footer={
          <div style={{ display: 'flex', gap: 'var(--space-sm)', width: '100%' }}>
            <input className="form-input" placeholder="Type a reply..." style={{ flex: 1 }} />
            <button className="btn btn-primary">Send</button>
          </div>
        }
      >
        {selectedTicket && (
          <div>
            {/* Header info */}
            <div style={{ marginBottom: 'var(--space-xl)', paddingBottom: 'var(--space-lg)', borderBottom: '1px solid var(--border-color)' }}>
              <h3 style={{ fontWeight: 700, fontSize: 'var(--text-lg)', marginBottom: 'var(--space-sm)' }}>{selectedTicket.subject}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>{selectedTicket.description}</p>
              <div style={{ display: 'flex', gap: 'var(--space-xl)', flexWrap: 'wrap' }}>
                <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>Status</span><br /><StatusBadge status={selectedTicket.status} /></div>
                <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>Priority</span><br /><span style={{ fontWeight: 600, color: priorityColors[selectedTicket.priority], textTransform: 'capitalize' }}>{selectedTicket.priority}</span></div>
                <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>Assigned To</span><br /><span style={{ fontWeight: 600 }}>{selectedTicket.assigned_name}</span></div>
                <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>Created</span><br /><span style={{ fontSize: 'var(--text-sm)' }}>{format(new Date(selectedTicket.created_at), 'dd MMM yyyy HH:mm')}</span></div>
              </div>
            </div>

            {/* Messages */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
              {messages.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-tertiary)', padding: 'var(--space-2xl)' }}>
                  No messages yet
                </div>
              ) : messages.map((msg, i) => (
                <div key={i} style={{
                  padding: 'var(--space-md) var(--space-base)',
                  background: 'var(--bg-input)',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '3px solid var(--accent-primary)',
                }}>
                  <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-xs)' }}>
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{users[msg.sender_id] || 'Unknown'}</span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                      {formatDistanceToNow(new Date(msg.created_at), { addSuffix: true })}
                    </span>
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{msg.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
