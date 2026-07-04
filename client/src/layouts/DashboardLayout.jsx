import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/dashboard/Sidebar';
import { Header } from '../components/dashboard/Header';

export const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="h-screen w-full overflow-hidden flex bg-bg-dark text-text-primary">
      {/* Navigation Sidebar (handles both desktop fixed and mobile drawer states) */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Screen-bounded Main Wrapper (adds pl-64 left offset on large screens to clear fixed sidebar) */}
      <div className="flex-1 lg:pl-64 h-screen flex flex-col overflow-hidden relative z-10">
        <Header
          onMenuClick={() => setIsSidebarOpen(true)}
          isSidebarOpen={isSidebarOpen}
        />

        {/* Scrollable pane for the actual page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
