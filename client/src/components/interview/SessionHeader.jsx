import { LogOut } from 'lucide-react';
import { DifficultyBadge } from './DifficultyBadge';

export const SessionHeader = ({ title, difficulty, onEndSession }) => {
  return (
    <header className="w-full flex items-center justify-between border-b border-white/5 py-4 px-6 md:px-8 bg-bg-dark/40 backdrop-blur-xl select-none shrink-0">
      <div className="flex items-center gap-3">
        <h1 className="text-sm font-bold text-white tracking-tight">{title}</h1>
        <DifficultyBadge difficulty={difficulty} />
      </div>

      <button
        onClick={onEndSession}
        className="flex items-center gap-1.5 text-[11px] font-bold text-red-400 hover:text-red-300 hover:bg-red-500/10 py-1.5 px-3 rounded-lg border border-red-500/10 transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
        aria-label="End Interview Session"
      >
        <LogOut className="w-3.5 h-3.5" />
        <span>End Session</span>
      </button>
    </header>
  );
};

export default SessionHeader;
