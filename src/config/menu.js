import {
  LayoutDashboard, Package, ShoppingCart, Users, Ship, Warehouse,
  UserCog, TrendingUp, Bell, Settings, Shield, ClipboardList,
  FileText, MapPin, Truck, Factory, BarChart3, HelpCircle,
  Container, Building2, ShieldCheck, Globe
} from 'lucide-react';
import { ROLES } from './roles';

const menuConfig = [
  {
    section: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/', permission: 'dashboard' },
      { id: 'tracking', label: 'Live Tracking', icon: Globe, path: '/tracking', permission: 'tracking' },
    ],
  },
  {
    section: 'Operations',
    items: [
      { id: 'orders', label: 'Orders', icon: ShoppingCart, path: '/orders', permission: 'orders' },
      { id: 'shipments', label: 'Shipments', icon: Ship, path: '/shipments', permission: 'shipments' },
      { id: 'products', label: 'Products', icon: Package, path: '/products', permission: 'products' },
    ],
  },
  {
    section: 'Supply Chain',
    items: [
      { id: 'suppliers', label: 'Suppliers', icon: Factory, path: '/suppliers', permission: 'suppliers' },
      { id: 'warehouses', label: 'Warehouses', icon: Warehouse, path: '/warehouses', permission: 'warehouses' },
      { id: 'documents', label: 'Documents', icon: FileText, path: '/documents', permission: 'documents' },
    ],
  },
  {
    section: 'Customers',
    items: [
      { id: 'customers', label: 'Customers', icon: Users, path: '/customers', permission: 'customers' },
      { id: 'support', label: 'Support Tickets', icon: HelpCircle, path: '/support', permission: 'support' },
    ],
  },
  {
    section: 'Insights',
    items: [
      { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/analytics', permission: 'analytics' },
      { id: 'reports', label: 'Reports', icon: ClipboardList, path: '/reports', permission: 'reports' },
    ],
  },
  {
    section: 'System',
    items: [
      { id: 'notifications', label: 'Notifications', icon: Bell, path: '/notifications', permission: 'notifications' },
      { id: 'users', label: 'User Management', icon: UserCog, path: '/users', permission: 'users' },
      { id: 'audit_logs', label: 'Audit Logs', icon: ShieldCheck, path: '/audit-logs', permission: 'audit_logs' },
      { id: 'settings', label: 'Settings', icon: Settings, path: '/settings', permission: 'settings' },
    ],
  },
];

export default menuConfig;
