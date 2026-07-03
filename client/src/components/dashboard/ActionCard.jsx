import { Link } from 'react-router-dom';
import { DashboardCard } from './DashboardCard';

export const ActionCard = ({
  title,
  description,
  actionText,
  icon: Icon,
  path,
  primary = false,
}) => {
  return (
    <DashboardCard className="flex flex-col justify-between p-6 h-full transition-transform hover:translate-y-[-2px] duration-200">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              primary
                ? 'gradient-brand text-white shadow-md shadow-brand-primary/10'
                : 'bg-white/5 text-brand-secondary border border-white/5'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
          </div>
          <h4 className="text-sm font-bold text-white tracking-tight">
            {title}
          </h4>
        </div>
        <p className="text-xs text-text-secondary leading-relaxed pt-1">
          {description}
        </p>
      </div>

      <Link
        to={path}
        className={`w-full text-center text-xs font-semibold py-2.5 px-4 rounded-xl mt-5 transition-all duration-200 block ${
          primary
            ? 'gradient-brand text-white shadow-lg shadow-brand-primary/10 hover:shadow-brand-primary/20 hover:brightness-110 active:scale-[0.98]'
            : 'border border-white/10 hover:border-brand-secondary/30 hover:bg-brand-secondary/5 text-text-secondary hover:text-white active:scale-[0.98]'
        }`}
      >
        {actionText}
      </Link>
    </DashboardCard>
  );
};

export default ActionCard;
