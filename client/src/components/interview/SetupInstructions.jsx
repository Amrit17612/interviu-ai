export const SetupInstructions = ({ instructions = [] }) => {
  return (
    <div className="glass-panel p-5 md:p-6 rounded-2xl flex flex-col gap-4">
      <div>
        <h3 className="text-sm font-bold text-white tracking-tight">
          Preparation Guidelines
        </h3>
        <p className="text-[11px] text-text-secondary mt-0.5">
          Please review the guidelines below before starting your interview.
        </p>
      </div>

      <ul className="space-y-3.5" aria-label="Interview Instructions List">
        {instructions.map((inst, index) => (
          <li key={inst.id} className="flex gap-3">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-[10px] font-bold text-brand-secondary shrink-0 select-none mt-0.5">
              {index + 1}
            </span>
            <p className="text-xs text-text-secondary leading-relaxed mt-0.5">
              {inst.text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SetupInstructions;
