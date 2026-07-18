export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  CN_SUPPLIER: 'cn_supplier',
  CN_WAREHOUSE: 'cn_warehouse',
  SHIPPING_AGENT: 'shipping_agent',
  CUSTOMS: 'customs',
  IN_WAREHOUSE: 'in_warehouse',
  SALES: 'sales',
  DELIVERY: 'delivery',
  CUSTOMER: 'customer',
};

export const ROLE_LABELS = {
  [ROLES.SUPER_ADMIN]: 'Super Admin',
  [ROLES.ADMIN]: 'Admin',
  [ROLES.CN_SUPPLIER]: 'China Supplier',
  [ROLES.CN_WAREHOUSE]: 'China Warehouse',
  [ROLES.SHIPPING_AGENT]: 'Shipping Agent',
  [ROLES.CUSTOMS]: 'Customs Team',
  [ROLES.IN_WAREHOUSE]: 'India Warehouse',
  [ROLES.SALES]: 'Sales Team',
  [ROLES.DELIVERY]: 'Delivery Team',
  [ROLES.CUSTOMER]: 'Customer',
};

export const ROLE_COLORS = {
  [ROLES.SUPER_ADMIN]: '#EF4444',
  [ROLES.ADMIN]: '#8B5CF6',
  [ROLES.CN_SUPPLIER]: '#F59E0B',
  [ROLES.CN_WAREHOUSE]: '#06B6D4',
  [ROLES.SHIPPING_AGENT]: '#3B82F6',
  [ROLES.CUSTOMS]: '#10B981',
  [ROLES.IN_WAREHOUSE]: '#EC4899',
  [ROLES.SALES]: '#4F63F4',
  [ROLES.DELIVERY]: '#F97316',
  [ROLES.CUSTOMER]: '#6366F1',
};

export const ROLE_ICONS = {
  [ROLES.SUPER_ADMIN]: 'ShieldAlert',
  [ROLES.ADMIN]: 'Shield',
  [ROLES.CN_SUPPLIER]: 'Factory',
  [ROLES.CN_WAREHOUSE]: 'Warehouse',
  [ROLES.SHIPPING_AGENT]: 'Ship',
  [ROLES.CUSTOMS]: 'ShieldCheck',
  [ROLES.IN_WAREHOUSE]: 'Building2',
  [ROLES.SALES]: 'TrendingUp',
  [ROLES.DELIVERY]: 'Truck',
  [ROLES.CUSTOMER]: 'User',
};

// Stage-to-role responsibility mapping
export const STAGE_RESPONSIBILITY = {
  ORDER_CREATED: [ROLES.SALES, ROLES.CUSTOMER, ROLES.ADMIN],
  SUPPLIER_CONFIRMED: [ROLES.CN_SUPPLIER, ROLES.ADMIN],
  PRODUCT_PURCHASED: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
  QUALITY_INSPECTION: [ROLES.CN_WAREHOUSE, ROLES.ADMIN],
  PACKED: [ROLES.CN_WAREHOUSE, ROLES.ADMIN],
  WAREHOUSE_RECEIVED: [ROLES.CN_WAREHOUSE, ROLES.ADMIN],
  CONTAINER_ASSIGNED: [ROLES.SHIPPING_AGENT, ROLES.ADMIN],
  PORT_REACHED: [ROLES.SHIPPING_AGENT, ROLES.ADMIN],
  CUSTOMS_CLEARANCE_CN: [ROLES.CUSTOMS, ROLES.ADMIN],
  SHIP_DEPARTED: [ROLES.SHIPPING_AGENT, ROLES.ADMIN],
  IN_TRANSIT: [ROLES.SHIPPING_AGENT, ROLES.ADMIN],
  INDIAN_PORT_ARRIVAL: [ROLES.SHIPPING_AGENT, ROLES.ADMIN],
  CUSTOMS_CLEARED_IN: [ROLES.CUSTOMS, ROLES.ADMIN],
  WAREHOUSE_ARRIVAL_IN: [ROLES.IN_WAREHOUSE, ROLES.ADMIN],
  OUT_FOR_DELIVERY: [ROLES.DELIVERY, ROLES.ADMIN],
  DELIVERED: [ROLES.DELIVERY, ROLES.ADMIN],
};

// Module-level permission matrix
export const PERMISSIONS = {
  dashboard: Object.values(ROLES),
  orders: [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.SALES, ROLES.CUSTOMER, ROLES.CN_SUPPLIER, ROLES.CN_WAREHOUSE, ROLES.SHIPPING_AGENT, ROLES.CUSTOMS, ROLES.IN_WAREHOUSE, ROLES.DELIVERY],
  shipments: Object.values(ROLES),
  tracking: Object.values(ROLES),
  products: [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.SALES, ROLES.CN_SUPPLIER, ROLES.CN_WAREHOUSE, ROLES.IN_WAREHOUSE],
  customers: [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.SALES, ROLES.DELIVERY],
  suppliers: [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.SALES, ROLES.CN_SUPPLIER, ROLES.CN_WAREHOUSE],
  warehouses: [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.CN_WAREHOUSE, ROLES.IN_WAREHOUSE],
  documents: Object.values(ROLES),
  analytics: [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.SALES],
  reports: [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.SALES, ROLES.CN_SUPPLIER, ROLES.CN_WAREHOUSE, ROLES.SHIPPING_AGENT, ROLES.CUSTOMS, ROLES.IN_WAREHOUSE, ROLES.DELIVERY],
  notifications: Object.values(ROLES),
  support: [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.SALES, ROLES.CUSTOMER],
  users: [ROLES.SUPER_ADMIN, ROLES.ADMIN],
  settings: [ROLES.SUPER_ADMIN, ROLES.ADMIN],
  audit_logs: [ROLES.SUPER_ADMIN, ROLES.ADMIN],
};

export function hasPermission(userRole, module) {
  const allowed = PERMISSIONS[module];
  if (!allowed) return false;
  return allowed.includes(userRole);
}

export function canUpdateStage(userRole, stage) {
  if (userRole === ROLES.SUPER_ADMIN) return true;
  const allowed = STAGE_RESPONSIBILITY[stage];
  if (!allowed) return false;
  return allowed.includes(userRole);
}

export function canEdit(userRole) {
  return [ROLES.SUPER_ADMIN, ROLES.ADMIN].includes(userRole);
}

export function canDelete(userRole) {
  return userRole === ROLES.SUPER_ADMIN;
}

export function isInternalRole(role) {
  return role !== ROLES.CUSTOMER && role !== ROLES.CN_SUPPLIER;
}
