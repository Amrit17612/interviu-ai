import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { UserMenu } from './UserMenu';
import { DASHBOARD_NAV_ITEMS } from '../../constants/navigation';

export const Header = ({ onMenuClick, isSidebarOpen }) => {
  const location = useLocation();

  // Find active navigation item to render page title as breadcrumb
  const currentItem = DASHBOARD_NAV_ITEMS.find(
    (item) => item.path === location.pathname
  );

  const pageTitle = currentItem ? currentItem.name : 'Dashboard';

  return (
    <header className="sticky top-0 z-20 w-full h-16 glass-panel border-b border-white/5 px-6 flex justify-between items-center bg-bg-dark/80 backdrop-blur-md">
      {/* Mobile Toggle & Breadcrumb Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-expanded={isSidebarOpen}
          className="p-2 -ml-2 rounded-xl text-text-secondary hover:text-white hover:bg-white/5 lg:hidden cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-sm font-semibold tracking-tight text-white/90">
          {pageTitle}
        </h1>
      </div>

      {/* User Dropdown Profile Menu */}
      <UserMenu />
    </header>
  );
};

export default Header;
