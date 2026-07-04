import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

export const FinishInterviewDialog = ({ isOpen, onClose, onConfirm }) => {
  // Bind ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-bg-dark border border-white/[0.06] p-6 shadow-2xl z-10 flex flex-col gap-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="finish-dialog-title"
          >
            {/* Close Icon button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-text-secondary hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Content Details */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 select-none">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 mt-0.5">
                <h3
                  id="finish-dialog-title"
                  className="text-base font-bold text-white tracking-tight"
                >
                  Submit Interview Responses?
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Congratulations! You have completed all questions. Would you
                  like to submit your responses and view your feedback report?
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 select-none">
              <button
                onClick={onClose}
                className="py-2 px-4 rounded-xl border border-white/[0.08] hover:bg-white/5 text-xs font-semibold text-white transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="py-2 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-xs font-semibold text-white transition-all cursor-pointer shadow-lg shadow-emerald-500/10 active:scale-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
              >
                Submit & Finish
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default FinishInterviewDialog;
