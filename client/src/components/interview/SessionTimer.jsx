import { Clock } from 'lucide-react';

export const SessionTimer = ({ remainingTime }) => {
  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.02] border border-white/[0.06] select-none text-text-secondary w-fit mx-auto">
      <Clock className="w-3.5 h-3.5 text-brand-secondary animate-pulse" />
      <span className="text-xs font-mono font-bold tracking-wider text-white">
        {formatTime(remainingTime)}
      </span>
    </div>
  );
};

export default SessionTimer;
