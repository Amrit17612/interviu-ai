export const AuthSocialSection = ({ provider, disabled = false }) => {
  return (
    <>
      {/* Divider */}
      <div className="relative flex py-6 items-center">
        <div className="flex-grow border-t border-white/[0.06]"></div>
        <span className="flex-shrink mx-4 text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
          or continue with
        </span>
        <div className="flex-grow border-t border-white/[0.06]"></div>
      </div>

      {/* Social Button */}
      <button
        type="button"
        disabled={disabled}
        className="w-full bg-white/[0.02] border border-white/[0.08] text-neutral-500 font-semibold rounded-xl py-3 text-xs flex flex-col items-center justify-center gap-0.5 opacity-50 cursor-not-allowed select-none transition-all duration-200"
      >
        <span>Continue with {provider}</span>
        <span className="text-[9px] font-medium text-neutral-600">
          (Coming Soon)
        </span>
      </button>
    </>
  );
};

export default AuthSocialSection;
