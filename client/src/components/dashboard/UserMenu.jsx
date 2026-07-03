import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';
import { User, Settings, LogOut, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const UserMenu = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when pressing Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdown when clicking outside the dropdown container
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  // Get user initial for avatar placeholder
  const initial = user?.name ? user.name.charAt(0).toUpperCase() : 'C';

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Dropdown Toggle Trigger Button */}
      <button
        onClick={toggleMenu}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="User profile menu"
        className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-white/5 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30 cursor-pointer"
      >
        <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center font-bold text-sm text-white select-none">
          {initial}
        </div>
        <span className="hidden sm:block text-xs font-semibold text-white/90 truncate max-w-[100px]">
          {user?.name || 'Candidate'}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-text-secondary transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Floating Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute right-0 top-11 z-30 w-52 glass-panel border border-white/5 rounded-xl p-1.5 shadow-2xl shadow-black/80 flex flex-col gap-0.5 outline-none"
            role="menu"
            aria-label="User actions dropdown"
          >
            {/* Header info */}
            <div className="px-3 py-2 border-b border-white/5 flex flex-col mb-1 select-none">
              <span className="text-xs font-bold text-white truncate">
                {user?.name || 'Candidate'}
              </span>
              <span className="text-[10px] text-text-secondary truncate mt-0.5">
                {user?.email || 'candidate@interviu.ai'}
              </span>
            </div>

            {/* Profile Action */}
            <Link
              to="/dashboard/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 text-xs rounded-lg text-text-secondary hover:text-white hover:bg-white/5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30"
              role="menuitem"
            >
              <User className="w-3.5 h-3.5 text-brand-secondary" />
              <span>My Profile</span>
            </Link>

            {/* Settings Action */}
            <Link
              to="/dashboard/settings"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 text-xs rounded-lg text-text-secondary hover:text-white hover:bg-white/5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30"
              role="menuitem"
            >
              <Settings className="w-3.5 h-3.5 text-brand-secondary" />
              <span>Settings</span>
            </Link>

            {/* Divider */}
            <div className="h-px bg-white/5 my-1" />

            {/* Sign Out Action */}
            <button
              onClick={() => {
                setIsOpen(false);
                logout();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all outline-none focus-visible:ring-2 focus-visible:ring-red-500/30 cursor-pointer text-left"
              role="menuitem"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserMenu;
