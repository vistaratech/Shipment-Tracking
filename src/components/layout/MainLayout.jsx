import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { useApp } from '../../context/AppContext';

export default function MainLayout() {
  const { sidebarCollapsed, sidebarOpen } = useApp();

  return (
    <div className="app-layout">
      <Sidebar />
      <Header />
      <main className={`main-content ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="page-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
