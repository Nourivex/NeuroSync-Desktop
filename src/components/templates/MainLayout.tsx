import { Outlet } from 'react-router-dom';
import { Sidebar } from '../organisms';
import { useUIStore } from '../../stores';

export const MainLayout = () => {
  const { sidebarOpen } = useUIStore();

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <main
        className={`flex-1 transition-all duration-300 ${
          sidebarOpen ? '' : 'ml-0'
        }`}
      >
        <Outlet />
      </main>
    </div>
  );
};
