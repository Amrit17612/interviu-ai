import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/dashboard/Sidebar';
import { Header } from '../components/dashboard/Header';

export const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg-dark text-text-primary flex relative">
      {/* Navigation Sidebar (handles both desktop fixed and mobile drawer states) */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Scroll-safe Main Wrapper (adds pl-64 left offset on large screens to clear fixed sidebar) */}
      <div className="flex-1 lg:pl-64 min-h-screen flex flex-col relative z-10">
        <Header
          onMenuClick={() => setIsSidebarOpen(true)}
          isSidebarOpen={isSidebarOpen}
        />

        <main className="flex-1 flex flex-col">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
