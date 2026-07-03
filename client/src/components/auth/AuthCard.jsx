import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

export const AuthCard = ({ title, subtitle, children }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-14rem)] py-8 relative">
      {/* Outer Glow behind the card */}
      <div className="absolute -z-10 w-[300px] h-[300px] rounded-full bg-brand-secondary/5 blur-[100px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel max-w-md w-full p-8 md:p-10 rounded-2xl border border-white/[0.08] shadow-2xl shadow-black/40 relative overflow-hidden"
      >
        {/* Decorative subtle border top spotlight */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-secondary/40 to-transparent"></div>

        {/* Card Header: Logo, Title, Subtitle */}
        <div className="flex flex-col items-center mb-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="gradient-brand p-2.5 rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20 mb-4 cursor-pointer"
          >
            <Cpu className="w-6 h-6 text-white animate-pulse-slow" />
          </motion.div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            {title}
          </h2>
          <p className="text-xs text-text-secondary mt-1.5 text-center">
            {subtitle}
          </p>
        </div>

        {children}
      </motion.div>
    </div>
  );
};

export default AuthCard;
