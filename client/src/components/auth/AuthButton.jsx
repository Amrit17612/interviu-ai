import { motion } from 'framer-motion';

export const AuthButton = ({
  type = 'submit',
  onClick,
  disabled = false,
  children,
}) => {
  const baseClasses =
    'gradient-brand text-white w-full py-3 rounded-xl font-semibold transition-all duration-200 text-sm';
  const enabledClasses =
    'shadow-lg shadow-brand-primary/10 hover:shadow-brand-primary/20 hover:brightness-110 active:brightness-95 cursor-pointer';
  const disabledClasses =
    'opacity-50 cursor-not-allowed disabled:pointer-events-none';

  return (
    <motion.div whileTap={disabled ? undefined : { scale: 0.98 }}>
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`${baseClasses} ${
          disabled ? disabledClasses : enabledClasses
        }`}
      >
        {children}
      </button>
    </motion.div>
  );
};

export default AuthButton;
