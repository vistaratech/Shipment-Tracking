export const APP_NAME = 'ShipFlow';
export const APP_VERSION = '1.0.0';
export const APP_TAGLINE = 'China-to-India Import & Shipment Management';

export const CURRENCY_INR = '₹';
export const CURRENCY_CNY = '¥';
export const CURRENCY_USD = '$';
export const DEFAULT_EXCHANGE_RATE = 11.52; // 1 CNY = 11.52 INR approx

export const GST_RATES = [0, 5, 12, 18, 28];
export const DEFAULT_GST_RATE = 18;

export const SHIPMENT_STAGES = [
  { id: 'ORDER_CREATED', label: 'Order Created', icon: 'FileText', color: '#6B7280', seq: 1 },
  { id: 'SUPPLIER_CONFIRMED', label: 'Supplier Confirmed', icon: 'CheckCircle2', color: '#8B5CF6', seq: 2 },
  { id: 'PRODUCT_PURCHASED', label: 'Product Purchased', icon: 'ShoppingCart', color: '#3B82F6', seq: 3 },
  { id: 'QUALITY_INSPECTION', label: 'Quality Inspection', icon: 'Search', color: '#F59E0B', seq: 4 },
  { id: 'PACKED', label: 'Packed', icon: 'Package', color: '#10B981', seq: 5 },
  { id: 'WAREHOUSE_RECEIVED', label: 'Warehouse Received', icon: 'Warehouse', color: '#06B6D4', seq: 6 },
  { id: 'CONTAINER_ASSIGNED', label: 'Container Assigned', icon: 'Container', color: '#8B5CF6', seq: 7 },
  { id: 'PORT_REACHED', label: 'Port Reached', icon: 'Anchor', color: '#3B82F6', seq: 8 },
  { id: 'CUSTOMS_CLEARANCE_CN', label: 'Customs Clearance (CN)', icon: 'Shield', color: '#F59E0B', seq: 9 },
  { id: 'SHIP_DEPARTED', label: 'Ship Departed', icon: 'Ship', color: '#4F63F4', seq: 10 },
  { id: 'IN_TRANSIT', label: 'In Transit', icon: 'Navigation', color: '#06B6D4', seq: 11 },
  { id: 'INDIAN_PORT_ARRIVAL', label: 'Indian Port Arrival', icon: 'MapPin', color: '#10B981', seq: 12 },
  { id: 'CUSTOMS_CLEARED_IN', label: 'Customs Cleared (IN)', icon: 'ShieldCheck', color: '#F59E0B', seq: 13 },
  { id: 'WAREHOUSE_ARRIVAL_IN', label: 'Warehouse Arrival (IN)', icon: 'Warehouse', color: '#8B5CF6', seq: 14 },
  { id: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', icon: 'Truck', color: '#3B82F6', seq: 15 },
  { id: 'DELIVERED', label: 'Delivered', icon: 'CheckCircle', color: '#10B981', seq: 16 },
];

export const STAGE_MAP = Object.fromEntries(SHIPMENT_STAGES.map(s => [s.id, s]));

export const HEALTH_STATUSES = [
  { id: 'on_track', label: 'On Track', color: '#10B981', bg: 'rgba(16,185,129,0.1)' },
  { id: 'at_risk', label: 'At Risk', color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
  { id: 'delayed', label: 'Delayed', color: '#EF4444', bg: 'rgba(239,68,68,0.1)' },
  { id: 'critical', label: 'Critical', color: '#DC2626', bg: 'rgba(220,38,38,0.15)' },
];

export const SHIPPING_METHODS = [
  { id: 'sea', label: 'Sea Freight', icon: 'Ship', color: '#3B82F6' },
  { id: 'air', label: 'Air Freight', icon: 'Plane', color: '#8B5CF6' },
  { id: 'rail', label: 'Rail Freight', icon: 'Train', color: '#F59E0B' },
  { id: 'road', label: 'Road Freight', icon: 'Truck', color: '#10B981' },
];

export const ORDER_STATUSES = [
  { id: 'draft', label: 'Draft', color: '#6B7280' },
  { id: 'confirmed', label: 'Confirmed', color: '#3B82F6' },
  { id: 'processing', label: 'Processing', color: '#F59E0B' },
  { id: 'shipped', label: 'Shipped', color: '#8B5CF6' },
  { id: 'in_transit', label: 'In Transit', color: '#06B6D4' },
  { id: 'delivered', label: 'Delivered', color: '#10B981' },
  { id: 'cancelled', label: 'Cancelled', color: '#EF4444' },
];

export const PAYMENT_STATUSES = [
  { id: 'unpaid', label: 'Unpaid', color: '#EF4444' },
  { id: 'partial', label: 'Partial', color: '#F59E0B' },
  { id: 'paid', label: 'Paid', color: '#10B981' },
];

export const PAYMENT_METHODS = [
  { id: 'bank_transfer', label: 'Bank Transfer' },
  { id: 'upi', label: 'UPI' },
  { id: 'credit_card', label: 'Credit Card' },
  { id: 'cash', label: 'Cash' },
  { id: 'lc', label: 'Letter of Credit' },
];

export const DOCUMENT_TYPES = [
  { id: 'proforma_invoice', label: 'Proforma Invoice' },
  { id: 'commercial_invoice', label: 'Commercial Invoice' },
  { id: 'purchase_order', label: 'Purchase Order' },
  { id: 'packing_list', label: 'Packing List' },
  { id: 'bill_of_lading', label: 'Bill of Lading' },
  { id: 'export_declaration', label: 'Export Declaration' },
  { id: 'bill_of_entry', label: 'Bill of Entry' },
  { id: 'customs_clearance', label: 'Customs Clearance' },
  { id: 'gst_invoice', label: 'GST Invoice' },
  { id: 'qc_report', label: 'QC Report' },
  { id: 'delivery_challan', label: 'Delivery Challan' },
  { id: 'proof_of_delivery', label: 'Proof of Delivery' },
  { id: 'insurance', label: 'Insurance Certificate' },
  { id: 'other', label: 'Other' },
];

export const TICKET_CATEGORIES = [
  { id: 'delay', label: 'Delay', icon: 'Clock' },
  { id: 'damage', label: 'Damage', icon: 'AlertTriangle' },
  { id: 'document', label: 'Document Issue', icon: 'FileX' },
  { id: 'payment', label: 'Payment Issue', icon: 'CreditCard' },
  { id: 'quality', label: 'Quality Issue', icon: 'AlertOctagon' },
  { id: 'other', label: 'Other', icon: 'HelpCircle' },
];

export const TICKET_STATUSES = [
  { id: 'open', label: 'Open', color: '#3B82F6' },
  { id: 'in_progress', label: 'In Progress', color: '#F59E0B' },
  { id: 'waiting', label: 'Waiting', color: '#8B5CF6' },
  { id: 'resolved', label: 'Resolved', color: '#10B981' },
  { id: 'closed', label: 'Closed', color: '#6B7280' },
];

export const CONTAINER_TYPES = [
  { id: '20ft', label: '20ft Standard', maxWeight: 21770, maxVolume: 33.2 },
  { id: '40ft', label: '40ft Standard', maxWeight: 26680, maxVolume: 67.7 },
  { id: '40ft_hc', label: '40ft High Cube', maxWeight: 26460, maxVolume: 76.3 },
  { id: 'reefer', label: 'Reefer', maxWeight: 27400, maxVolume: 59.3 },
];

export const NOTIFICATION_TYPES = [
  'shipment_update', 'order_update', 'document', 'payment', 'system', 'alert',
];

export const PAGINATION_OPTIONS = [10, 25, 50, 100];
export const DEFAULT_PAGE_SIZE = 25;

// Key GPS coordinates for the China-India shipping route
export const ROUTE_POINTS = {
  guangzhou: { lat: 23.1291, lng: 113.2644, name: 'Guangzhou, China' },
  shenzhen: { lat: 22.5431, lng: 114.0579, name: 'Shenzhen, China' },
  shanghai: { lat: 31.2304, lng: 121.4737, name: 'Shanghai, China' },
  yiwu: { lat: 29.3068, lng: 120.0750, name: 'Yiwu, China' },
  hongKong: { lat: 22.3193, lng: 114.1694, name: 'Hong Kong' },
  singapore: { lat: 1.3521, lng: 103.8198, name: 'Singapore' },
  colombo: { lat: 6.9271, lng: 79.8612, name: 'Colombo, Sri Lanka' },
  mumbai: { lat: 19.0760, lng: 72.8777, name: 'Mumbai (JNPT), India' },
  chennai: { lat: 13.0827, lng: 80.2707, name: 'Chennai Port, India' },
  kolkata: { lat: 22.5726, lng: 88.3639, name: 'Kolkata Port, India' },
  delhi: { lat: 28.7041, lng: 77.1025, name: 'New Delhi, India' },
  bangalore: { lat: 12.9716, lng: 77.5946, name: 'Bangalore, India' },
  hyderabad: { lat: 17.3850, lng: 78.4867, name: 'Hyderabad, India' },
};
