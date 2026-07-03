const DIFFICULTY_STYLES = {
  beginner: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
  intermediate:
    'text-brand-secondary bg-brand-secondary/10 border border-brand-secondary/20',
  advanced: 'text-red-400 bg-red-500/10 border border-red-500/20',
};

const DEFAULT_STYLE = 'text-text-secondary bg-white/5 border border-white/10';

const DIFFICULTY_LABELS = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

const DEFAULT_LABEL = 'All Levels';

export const DifficultyBadge = ({ difficulty }) => {
  const styles = DIFFICULTY_STYLES[difficulty] || DEFAULT_STYLE;
  const label = DIFFICULTY_LABELS[difficulty] || DEFAULT_LABEL;

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide select-none ${styles}`}
    >
      {label}
    </span>
  );
};

export default DifficultyBadge;
