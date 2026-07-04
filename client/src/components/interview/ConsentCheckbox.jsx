export const ConsentCheckbox = ({ checked, onChange, label, id }) => {
  return (
    <label
      htmlFor={id}
      className="flex items-start gap-3 cursor-pointer select-none group"
    >
      <div className="relative flex items-center justify-center mt-0.5">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div
          className={`w-5 h-5 rounded-lg border transition-all duration-200 flex items-center justify-center
            ${
              checked
                ? 'gradient-brand border-transparent shadow-md shadow-brand-primary/20'
                : 'border-white/10 bg-white/5 hover:border-white/20'
            }
            group-focus-within:ring-2 group-focus-within:ring-brand-secondary/40 outline-none
          `}
        >
          {checked && (
            <svg
              className="w-3.5 h-3.5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>
      </div>
      <span className="text-xs text-text-secondary group-hover:text-text-primary transition-colors duration-200 leading-tight">
        {label}
      </span>
    </label>
  );
};

export default ConsentCheckbox;
