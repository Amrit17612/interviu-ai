import { Clock, HelpCircle } from 'lucide-react';
import { DashboardCard } from '../dashboard/DashboardCard';
import { DifficultyBadge } from './DifficultyBadge';
import { formatLabel } from '../../utils/helpers';

// Centralized localization strings for easier internationalization extraction later
const I18N_LABELS = {
  durationSuffix: 'duration',
  startButton: 'Start Interview',
};

export const InterviewCard = ({
  title,
  description,
  duration,
  difficulty,
  category,
  type,
  icon: Icon = HelpCircle,
  onStart,
}) => {
  return (
    <DashboardCard className="flex flex-col justify-between p-6 h-full transition-transform hover:translate-y-[-2px] duration-200">
      <div className="space-y-4">
        {/* Card Header (Icon & Badges) */}
        <div className="flex items-start justify-between gap-4">
          <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-brand-secondary shadow-inner shrink-0">
            <Icon className="w-5 h-5 shrink-0" />
          </div>
          <div className="flex flex-wrap gap-1.5 justify-end">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide bg-white/5 border border-white/10 text-text-secondary select-none">
              {formatLabel(type)}
            </span>
            <DifficultyBadge difficulty={difficulty} />
          </div>
        </div>

        {/* Card Body (Title, Category & Description) */}
        <div className="space-y-2">
          <div className="flex flex-col gap-0.5">
            <h4 className="text-sm font-bold text-white tracking-tight leading-snug">
              {title}
            </h4>
            <span className="text-[10px] text-brand-secondary font-medium select-none">
              {formatLabel(category)}
            </span>
          </div>
          <p className="text-xs text-text-secondary leading-relaxed pt-1">
            {description}
          </p>
        </div>
      </div>

      {/* Card Footer (Duration & CTA Button) */}
      <div className="mt-6 space-y-4 flex flex-col pt-4 border-t border-white/5">
        <div className="flex items-center gap-1.5 text-text-secondary select-none">
          <Clock className="w-3.5 h-3.5 text-text-secondary shrink-0" />
          <span className="text-[10px] font-medium">
            {duration} {I18N_LABELS.durationSuffix}
          </span>
        </div>
        <button
          onClick={onStart}
          className="w-full text-center text-xs font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 block gradient-brand text-white shadow-lg shadow-brand-primary/10 hover:shadow-brand-primary/20 hover:brightness-110 active:scale-[0.98] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/50"
        >
          {I18N_LABELS.startButton}
        </button>
      </div>
    </DashboardCard>
  );
};

export default InterviewCard;
