import { motion } from 'framer-motion';

export const ComingSoonPage = ({ title, description }) => {
  return (
    <div className="flex-1 flex items-center justify-center p-6 min-h-[calc(100vh-10rem)]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel max-w-md w-full p-8 rounded-2xl border border-white/[0.04] text-center shadow-xl shadow-black/40"
      >
        <h2 className="text-xl font-bold text-white mb-2">{title}</h2>
        <p className="text-xs text-text-secondary mb-6">{description}</p>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[10px] font-semibold text-brand-secondary">
          Coming Soon
        </span>
      </motion.div>
    </div>
  );
};

export default ComingSoonPage;
