export const ActivityItem = ({ role, category, date, score, status }) => {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-b-0 last:pb-0 first:pt-0">
      <div className="min-w-0">
        <h5 className="text-xs font-semibold text-white truncate" title={role}>
          {role}
        </h5>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[10px] text-brand-secondary font-medium px-1.5 py-0.5 rounded bg-brand-secondary/5 border border-brand-secondary/10">
            {category}
          </span>
          <span className="text-[10px] text-text-secondary select-none">
            {date}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {score && (
          <div className="text-right">
            <span className="text-xs font-bold text-white block">{score}</span>
            <span className="text-[9px] text-text-secondary block font-medium">
              score
            </span>
          </div>
        )}
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400">
          {status}
        </span>
      </div>
    </div>
  );
};

export default ActivityItem;
