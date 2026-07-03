import { AlertCircle } from 'lucide-react';

export const AuthError = ({ message }) => {
  if (!message) return null;

  return (
    <div className="mb-6 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-2.5 text-xs text-red-400">
      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
      <p className="leading-relaxed font-medium">{message}</p>
    </div>
  );
};

export default AuthError;
