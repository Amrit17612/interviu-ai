export const AuthCheckbox = ({
  id,
  checked,
  onChange,
  required = false,
  children,
  align = 'center',
}) => {
  const isStart = align === 'start';
  const alignClass = isStart ? 'items-start' : 'items-center';

  return (
    <label
      className={`flex gap-2 text-text-secondary hover:text-white cursor-pointer select-none group ${alignClass}`}
    >
      <input
        id={id}
        type="checkbox"
        required={required}
        checked={checked}
        onChange={onChange}
        className={`w-4 h-4 rounded border-white/[0.08] bg-white/[0.02] text-brand-secondary focus:ring-2 focus:ring-brand-secondary/30 accent-brand-secondary transition-all ${
          isStart ? 'mt-0.5' : ''
        }`}
      />
      <span className="transition-colors leading-normal">{children}</span>
    </label>
  );
};

export default AuthCheckbox;
