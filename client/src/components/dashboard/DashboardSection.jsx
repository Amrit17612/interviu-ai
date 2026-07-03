import { Link } from 'react-router-dom';

export const DashboardSection = ({ title, children, actionLink }) => {
  return (
    <section className="space-y-3.5 flex flex-col">
      <div className="flex justify-between items-baseline px-1">
        <h3 className="text-sm font-bold text-white tracking-tight select-none">
          {title}
        </h3>
        {actionLink && (
          <Link
            to={actionLink.path}
            className="text-[10px] text-brand-secondary hover:text-brand-secondary/80 font-bold hover:underline transition-colors cursor-pointer"
          >
            {actionLink.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
};

export default DashboardSection;
