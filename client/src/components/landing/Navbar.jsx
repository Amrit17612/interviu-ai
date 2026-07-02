import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Who It For', href: '#who-is-it-for' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Sectors', href: '#domains' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <motion.nav
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 w-full bg-bg-dark/70 backdrop-blur-md border-b border-white/[0.04]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="gradient-brand p-1.5 rounded-lg flex items-center justify-center shadow-lg shadow-brand-primary/10 transition-all duration-300"
          >
            <Cpu className="w-4.5 h-4.5 text-white" />
          </motion.div>
          <span className="font-bold text-base tracking-tight text-white/90">
            INTERVIU <span className="text-brand-secondary">AI</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              whileHover={{ y: -0.5 }}
              className="text-xs font-medium text-neutral-400 hover:text-neutral-255 hover:text-white transition-colors duration-200 relative py-1.5"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <motion.div whileHover={{ y: -0.5 }}>
            <Link
              to="/login"
              className="text-xs font-medium text-neutral-400 hover:text-neutral-200 transition-colors duration-200 px-3 py-1.5"
            >
              Login
            </Link>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.02, y: -0.5 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              to="/register"
              className="gradient-brand text-xs font-semibold text-white px-4 py-2 rounded-lg shadow-md shadow-brand-primary/5 hover:shadow-brand-primary/15 transition-all duration-200"
            >
              Get Started
            </Link>
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-b border-white/[0.05] bg-bg-dark/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-neutral-300 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-white/[0.05] my-1" />
              <div className="flex flex-col gap-3">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="text-center font-medium text-neutral-400 hover:text-white py-2 text-sm"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="gradient-brand text-center font-semibold text-white py-2.5 rounded-lg text-sm shadow-md"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
