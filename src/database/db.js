import Dexie from 'dexie';

const db = new Dexie('ShipFlowDB');

db.version(1).stores({
  users: '++id, email, role, status',
  customers: '++id, user_id, company_name, email, status, city',
  suppliers: '++id, user_id, company_name, email, status',
  products: '++id, sku, name, category, supplier_id, status',
  orders: '++id, order_number, customer_id, supplier_id, status, payment_status, created_at',
  orderItems: '++id, order_id, product_id',
  shipments: '++id, shipment_number, order_id, customer_id, current_status, shipping_method, health_status, created_at',
  trackingUpdates: '++id, shipment_id, status, timestamp, updated_by',
  containers: '++id, container_number, status',
  warehouses: '++id, code, type, status',
  inventory: '++id, warehouse_id, product_id, shipment_id, status',
  documents: '++id, order_id, shipment_id, type, status',
  payments: '++id, order_id, customer_id, status',
  notifications: '++id, user_id, type, is_read, created_at',
  supportTickets: '++id, ticket_number, customer_id, status',
  messages: '++id, ticket_id, sender_id, receiver_id',
  auditLogs: '++id, userId, action, entity, createdAt',
  settings: '++id, &key, category',
  shipmentRoutes: '++id, shipment_id, sequence',
});

export default db;
