export const ProgressIndicator = ({ current, total }) => {
  const percentage = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-2 select-none">
      <div className="flex items-center justify-between text-[10px] text-text-secondary font-semibold">
        <span>Session Progress</span>
        <span>{Math.round(percentage)}% Complete</span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
        className="w-full h-1.5 rounded-full bg-white/[0.04] overflow-hidden"
      >
        <div
          style={{ width: `${percentage}%` }}
          className="h-full gradient-brand rounded-full transition-all duration-300 ease-out"
        />
      </div>
    </div>
  );
};

export default ProgressIndicator;
