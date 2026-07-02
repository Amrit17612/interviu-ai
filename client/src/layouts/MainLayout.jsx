import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogOut, Cpu } from 'lucide-react';

export const MainLayout = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();

  // Give the landing page full screen layout control
  if (location.pathname === '/') {
    return (
      <div className="min-h-screen bg-bg-dark text-text-primary">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-bg-dark text-text-primary flex flex-col">
      {/* Background Ambient Glow Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-primary opacity-10 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-secondary opacity-10 blur-[150px] pointer-events-none"></div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="gradient-brand p-2 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
            <Cpu className="w-5 h-5 text-white animate-pulse-slow" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
            INTERVIU <span className="text-brand-secondary">AI</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
          <Link
            to="/"
            className="hover:text-white transition-colors duration-200"
          >
            Home
          </Link>
          <a
            href="#features"
            className="hover:text-white transition-colors duration-200"
          >
            Platform
          </a>
          <a
            href="#architecture"
            className="hover:text-white transition-colors duration-200"
          >
            Architecture
          </a>
        </nav>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline-block text-sm text-text-secondary">
                Welcome, <strong className="text-white">{user?.name}</strong>
              </span>
              <button
                onClick={logout}
                className="flex items-center gap-2 text-xs py-2 px-4 rounded-xl border border-white/10 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm font-medium hover:text-white transition-colors duration-250 py-2 px-4"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="gradient-brand text-sm font-semibold text-white py-2 px-5 rounded-xl shadow-md hover:shadow-brand-primary/20 hover:brightness-110 active:scale-95 transition-all duration-200"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 py-8 relative z-10">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="w-full py-8 px-6 md:px-12 border-t border-white/5 bg-black/20 text-xs text-text-secondary flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10">
        <div>
          <span>
            © {new Date().getFullYear()} Interviu AI. Built for scale. All
            rights reserved.
          </span>
        </div>
        <div className="flex gap-6">
          <a
            href="#"
            className="hover:text-white transition-colors duration-150"
          >
            Terms
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors duration-150"
          >
            Privacy
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors duration-150"
          >
            API Docs
          </a>
        </div>
      </footer>
    </div>
  );
};
