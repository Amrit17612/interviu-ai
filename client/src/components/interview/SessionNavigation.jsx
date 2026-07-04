import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

export const SessionNavigation = ({
  onPrevious,
  onNext,
  isFirst,
  isLast,
  isDisabled = false,
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto flex items-center justify-between gap-4 mt-4 select-none shrink-0">
      <button
        disabled={isFirst || isDisabled}
        onClick={onPrevious}
        className={`flex items-center gap-2 py-2.5 px-5 rounded-xl font-semibold text-xs transition-all border outline-none
          ${
            isFirst || isDisabled
              ? 'bg-transparent border-white/[0.04] text-white/10 cursor-not-allowed'
              : 'bg-white/[0.02] border-white/[0.08] text-white hover:bg-white/[0.06] active:scale-[0.98] cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-secondary/30'
          }
        `}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Previous</span>
      </button>

      <button
        disabled={isDisabled}
        onClick={onNext}
        className={`flex items-center gap-2 py-2.5 px-6 rounded-xl font-semibold text-xs outline-none focus-visible:ring-2
          ${
            isDisabled
              ? 'bg-white/[0.03] border border-white/[0.06] text-white/20 cursor-not-allowed select-none'
              : 'gradient-brand text-white shadow-lg shadow-brand-primary/20 hover:brightness-110 active:scale-[0.98] cursor-pointer focus-visible:ring-brand-secondary/50'
          }
        `}
      >
        <span>{isLast ? 'Finish' : 'Next'}</span>
        {isLast ? (
          <CheckCircle2 className="w-3.5 h-3.5" />
        ) : (
          <ArrowRight className="w-3.5 h-3.5" />
        )}
      </button>
    </div>
  );
};

export default SessionNavigation;
