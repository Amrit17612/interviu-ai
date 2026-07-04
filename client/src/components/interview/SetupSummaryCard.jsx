import { Clock, FileText } from 'lucide-react';
import { DashboardCard } from '../dashboard/DashboardCard';
import { DifficultyBadge } from './DifficultyBadge';
import { formatLabel } from '../../utils/helpers';

export const SetupSummaryCard = ({
  title,
  category,
  difficulty,
  type,
  duration,
  questionCount,
}) => {
  return (
    <DashboardCard className="p-5 md:p-6 flex flex-col gap-5">
      <div>
        <span className="text-[10px] uppercase font-bold tracking-widest text-brand-secondary select-none">
          Selected Interview
        </span>
        <h2 className="text-xl font-bold text-white mt-1 leading-tight">
          {title}
        </h2>
      </div>

      {/* Metadata Badges */}
      <div className="flex flex-wrap gap-2">
        <DifficultyBadge difficulty={difficulty} />
        <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-semibold text-text-secondary select-none">
          {formatLabel(category)}
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-semibold text-text-secondary select-none">
          {formatLabel(type)}
        </span>
      </div>

      <hr className="border-white/5" />

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-text-secondary">
            <Clock className="w-4 h-4 text-brand-secondary" />
          </div>
          <div>
            <p className="text-[10px] text-text-secondary select-none">
              Duration
            </p>
            <p className="text-xs font-semibold text-white mt-0.5">
              {duration}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-text-secondary">
            <FileText className="w-4 h-4 text-brand-secondary" />
          </div>
          <div>
            <p className="text-[10px] text-text-secondary select-none">
              Questions
            </p>
            <p className="text-xs font-semibold text-white mt-0.5">
              {questionCount} Qs
            </p>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
};

export default SetupSummaryCard;
