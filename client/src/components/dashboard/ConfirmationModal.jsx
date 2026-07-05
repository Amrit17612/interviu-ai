import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, Loader2 } from 'lucide-react';

export const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDanger = false,
  isProcessing = false,
}) => {
  const modalRef = useRef(null);

  // Close modal on Escape press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && !isProcessing) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, isProcessing]);

  // Focus trap
  useEffect(() => {
    if (!isOpen) return;

    const modalElement = modalRef.current;
    if (!modalElement) return;

    const focusableElements = modalElement.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTabKeyPress = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    if (firstElement) {
      setTimeout(() => firstElement.focus(), 50);
    }

    window.addEventListener('keydown', handleTabKeyPress);
    return () => window.removeEventListener('keydown', handleTabKeyPress);
  }, [isOpen]);

  const handleBackdropClick = () => {
    if (!isProcessing) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleBackdropClick}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-bg-card border border-white/[0.06] p-6 shadow-2xl z-10 flex flex-col gap-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-modal-title"
          >
            {/* Close Icon button */}
            {!isProcessing && (
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-text-secondary hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Content Details */}
            <div className="flex gap-4 items-start">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 select-none border ${
                  isDanger
                    ? 'bg-red-500/10 border-red-500/20 text-red-400'
                    : 'bg-brand-secondary/10 border-brand-secondary/20 text-brand-secondary'
                }`}
              >
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 mt-0.5">
                <h3
                  id="confirm-modal-title"
                  className="text-base font-bold text-white tracking-tight"
                >
                  {title}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {description}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 select-none">
              <button
                onClick={onClose}
                disabled={isProcessing}
                className="py-2 px-4 rounded-xl border border-white/[0.08] hover:bg-white/5 text-xs font-semibold text-white transition-all cursor-pointer outline-none disabled:opacity-40 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-brand-secondary/30"
              >
                {cancelText}
              </button>
              <button
                onClick={onConfirm}
                disabled={isProcessing}
                className={`py-2 px-4 rounded-xl text-xs font-semibold text-white transition-all cursor-pointer shadow-lg active:scale-[0.98] outline-none disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 focus-visible:ring-2 ${
                  isDanger
                    ? 'bg-red-500 hover:bg-red-600 shadow-red-500/10 focus-visible:ring-red-500/50'
                    : 'bg-brand-secondary hover:bg-brand-secondary-hover shadow-brand-secondary/10 focus-visible:ring-brand-secondary/50'
                }`}
              >
                {isProcessing && (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                )}
                {confirmText}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
export default ConfirmationModal;
