import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, X, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';
import { DASHBOARD_NAV_ITEMS } from '../../constants/navigation';
import { SidebarItem } from './SidebarItem';

export const Sidebar = ({ isOpen, setIsOpen }) => {
  const { user, logout } = useAuth();

  // Mobile drawer keyboard support: close sidebar when Escape is pressed
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (setIsOpen) setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, setIsOpen]);

  const handleLinkClick = () => {
    if (setIsOpen) setIsOpen(false);
  };

  // Common Nav list markup
  const navContent = (
    <nav
      aria-label="Primary Dashboard Navigation"
      className="flex-1 px-4 py-6 space-y-1.5 flex flex-col overflow-y-auto"
    >
      {DASHBOARD_NAV_ITEMS.map((item) => (
        <SidebarItem
          key={item.path}
          name={item.name}
          path={item.path}
          icon={item.icon}
          end={item.end}
          onClick={handleLinkClick}
        />
      ))}
    </nav>
  );

  // Common Branding logo markup
  const brandContent = (
    <Link
      to="/"
      className="h-16 flex items-center gap-2.5 px-6 border-b border-white/5 group"
    >
      <div className="gradient-brand p-1.5 rounded-lg flex items-center justify-center shadow-md shadow-brand-primary/10 transition-transform group-hover:scale-105">
        <Cpu className="w-4.5 h-4.5 text-white" />
      </div>
      <span className="font-bold text-base tracking-tight text-white/90">
        INTERVIU <span className="text-brand-secondary">AI</span>
      </span>
    </Link>
  );

  // Common User profile info and logout markup
  const footerContent = (
    <div className="p-4 border-t border-white/5 flex flex-col gap-3">
      <div className="px-2 flex flex-col min-w-0">
        <span
          className="text-xs font-semibold text-white truncate"
          title={user?.name}
        >
          {user?.name || 'Candidate'}
        </span>
        <span
          className="text-[10px] text-text-secondary truncate"
          title={user?.email}
        >
          {user?.email || 'candidate@interviu.ai'}
        </span>
      </div>
      <button
        onClick={logout}
        className="w-full flex items-center gap-2 px-3 py-2 text-xs rounded-xl border border-white/5 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 cursor-pointer text-text-secondary outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
      >
        <LogOut className="w-3.5 h-3.5" />
        <span>Sign Out</span>
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed left) */}
      <aside
        aria-label="Dashboard Sidebar"
        className="fixed top-0 bottom-0 left-0 w-64 glass-panel border-r border-white/5 flex flex-col z-30 hidden lg:flex"
      >
        {brandContent}
        {navContent}
        {footerContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Sidebar Slide-in Panel */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              aria-label="Mobile Sidebar Drawer"
              role="dialog"
              aria-modal="true"
              className="fixed top-0 bottom-0 left-0 w-64 bg-bg-dark border-r border-white/5 flex flex-col z-50 lg:hidden shadow-2xl shadow-black/80"
            >
              {/* Header inside Mobile Drawer with Close Button */}
              <div className="flex justify-between items-center pr-4">
                {brandContent}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl text-text-secondary hover:text-white hover:bg-white/5 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30"
                  aria-label="Close Sidebar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {navContent}
              {footerContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
