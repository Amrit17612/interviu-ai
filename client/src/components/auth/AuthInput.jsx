import { Eye, EyeOff } from 'lucide-react';

export const AuthInput = ({
  id,
  type,
  label,
  value,
  onChange,
  placeholder = '',
  required = false,
  icon: Icon,
  ariaLabel,
  showPassword = false,
  onTogglePassword,
  'aria-invalid': ariaInvalid,
  'aria-describedby': ariaDescribedBy,
}) => {
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-text-secondary tracking-wide uppercase"
      >
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none">
          <Icon className="w-4 h-4" />
        </span>
        <input
          id={id}
          type={inputType}
          required={required}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full pl-10 bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.15] text-white placeholder-neutral-500 rounded-xl text-sm transition-all duration-200 outline-none focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/25 focus:bg-white/[0.04] ${
            isPassword ? 'pr-11' : 'pr-4'
          }`}
          aria-label={ariaLabel || label}
          aria-invalid={ariaInvalid}
          aria-describedby={ariaDescribedBy}
        />
        {isPassword && onTogglePassword && (
          <button
            type="button"
            onClick={onTogglePassword}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            aria-label={
              showPassword
                ? `Hide ${label.toLowerCase()}`
                : `Show ${label.toLowerCase()}`
            }
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default AuthInput;
