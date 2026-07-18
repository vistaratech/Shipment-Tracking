import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../config/roles';
import SuperAdminDashboard from './SuperAdminDashboard';
import CustomerDashboard from './CustomerDashboard';

export default function DashboardRouter() {
  const { user } = useAuth();

  if (!user) return null;

  switch (user.role) {
    case ROLES.CUSTOMER:
      return <CustomerDashboard />;
    case ROLES.SUPER_ADMIN:
    case ROLES.ADMIN:
    case ROLES.SALES:
    default:
      return <SuperAdminDashboard />;
  }
}
