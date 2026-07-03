import { DashboardCard } from './DashboardCard';

const TREND_STYLES = {
  positive: 'text-emerald-400 bg-emerald-500/10',
  negative: 'text-red-400 bg-red-500/10',
  neutral: 'text-text-secondary bg-white/5',
};

export const StatCard = ({ label, value, trend, trendType, icon: Icon }) => {
  const trendColor = TREND_STYLES[trendType] || TREND_STYLES.neutral;

  return (
    <DashboardCard className="flex items-center justify-between p-6">
      <div className="space-y-2.5">
        <span className="text-xs font-medium text-text-secondary block select-none">
          {label}
        </span>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold tracking-tight text-white select-all">
            {value}
          </span>
        </div>
        {trend && (
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ${trendColor}`}
          >
            {trend}
          </span>
        )}
      </div>
      <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-brand-secondary shadow-inner">
        <Icon className="w-5 h-5 shrink-0" />
      </div>
    </DashboardCard>
  );
};

export default StatCard;
