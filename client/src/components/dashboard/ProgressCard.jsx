import { DashboardCard } from './DashboardCard';

export const ProgressCard = ({ name, percentage, theme = 'primary' }) => {
  const barColor =
    {
      primary: 'bg-brand-primary',
      secondary: 'bg-brand-secondary',
      success: 'bg-emerald-500',
      warning: 'bg-amber-500',
      neutral: 'bg-neutral-400',
    }[theme] || 'bg-brand-primary';

  return (
    <DashboardCard className="p-4 flex flex-col gap-2.5">
      <div className="flex justify-between items-center text-xs">
        <span className="font-semibold text-white/90 truncate">{name}</span>
        <span className="font-bold text-brand-secondary">{percentage}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={percentage}
        aria-label={`${name} progress`}
        className="w-full h-2 rounded-full bg-white/[0.04] border border-white/[0.04] overflow-hidden"
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </DashboardCard>
  );
};

export default ProgressCard;
