import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Clock } from 'lucide-react';
import { formatDuration } from '../../utils/helpers';

export const QuestionCard = ({
  currentNumber,
  totalQuestions,
  questionText,
  expectedDuration,
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-3">
      {/* Top Meta Info */}
      <div className="flex items-center justify-between select-none">
        <span className="text-[10px] uppercase font-bold tracking-widest text-brand-secondary">
          Question {currentNumber} of {totalQuestions}
        </span>
        <div className="flex items-center gap-1.5 text-[10px] text-text-secondary">
          <Clock className="w-3.5 h-3.5 text-brand-secondary" />
          <span>Expected: {formatDuration(expectedDuration)}</span>
        </div>
      </div>

      {/* Animated Question Box */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentNumber}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel p-6 md:p-8 rounded-2xl border border-white/[0.04] shadow-lg flex gap-4 items-start min-h-[150px]"
        >
          <div className="w-8 h-8 rounded-lg bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center shrink-0 text-brand-secondary select-none">
            <HelpCircle className="w-4.5 h-4.5" />
          </div>
          <div className="space-y-1.5 mt-0.5">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-text-secondary select-none">
              Question Prompt
            </h2>
            <p className="text-sm md:text-base font-medium text-white leading-relaxed">
              {questionText}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default QuestionCard;
