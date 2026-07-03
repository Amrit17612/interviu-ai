import { AlertCircle, RotateCcw } from 'lucide-react';
import { DashboardCard } from '../dashboard/DashboardCard';

// Static localization configurations for future extraction ready structures
const I18N_LABELS = {
  title: 'No Interviews Found',
  description:
    "We couldn't find any templates matching your active filters. Try adjusting your search query or categories.",
  resetButton: 'Reset Filters',
  resetAria: 'Clear active filters',
};

export const EmptyInterviewState = ({ onReset }) => {
  return (
    <div className="w-full flex justify-center py-12">
      <DashboardCard className="max-w-md w-full p-8 text-center flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-full bg-white/[0.02] border border-white/[0.05] flex items-center justify-center text-text-secondary select-none">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div className="space-y-1 select-none">
          <h4 className="text-sm font-bold text-white tracking-tight">
            {I18N_LABELS.title}
          </h4>
          <p className="text-xs text-text-secondary leading-relaxed">
            {I18N_LABELS.description}
          </p>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-xl border border-brand-secondary/20 hover:border-brand-secondary/30 bg-brand-secondary/5 hover:bg-brand-secondary/10 text-brand-secondary hover:text-brand-secondary/90 transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/50"
          aria-label={I18N_LABELS.resetAria}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{I18N_LABELS.resetButton}</span>
        </button>
      </DashboardCard>
    </div>
  );
};

export default EmptyInterviewState;
