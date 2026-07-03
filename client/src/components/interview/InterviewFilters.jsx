import { Search, RotateCcw } from 'lucide-react';

// Static localization configurations for future extraction ready structures
const I18N_LABELS = {
  searchLabel: 'Search interviews',
  searchPlaceholder: 'Search by role name or keyword...',
  difficultyLabel: 'Select difficulty level',
  typeLabel: 'Select interview type',
  resetLabel: 'Reset all search filters',
  resetButton: 'Reset',
};

export const InterviewFilters = ({
  difficulties,
  types,
  selectedDifficulty,
  selectedType,
  searchQuery,
  onDifficultyChange,
  onTypeChange,
  onSearchChange,
  onResetFilters,
}) => {
  const isDirty =
    selectedDifficulty !== 'all' ||
    selectedType !== 'all' ||
    searchQuery.trim() !== '';

  return (
    <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
      {/* Search Input Box */}
      <div className="relative flex-1 md:max-w-xs">
        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-secondary">
          <Search className="w-3.5 h-3.5" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={I18N_LABELS.searchPlaceholder}
          aria-label={I18N_LABELS.searchLabel}
          className="w-full pl-9 pr-4 py-2.5 bg-white/[0.01] border border-white/[0.05] hover:border-white/[0.08] text-white rounded-xl text-xs placeholder:text-text-secondary outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30 transition-all duration-200"
        />
      </div>

      {/* Selectors and Reset Button */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Difficulty Selector */}
        <div className="flex flex-col gap-1">
          <select
            value={selectedDifficulty}
            onChange={(e) => onDifficultyChange(e.target.value)}
            aria-label={I18N_LABELS.difficultyLabel}
            className="px-3.5 py-2.5 bg-bg-dark border border-white/[0.05] hover:border-white/[0.08] text-white/95 rounded-xl text-xs outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30 transition-all duration-200 cursor-pointer min-w-[120px]"
          >
            {difficulties.map((diff) => (
              <option
                key={diff.id}
                value={diff.id}
                className="bg-bg-dark text-white"
              >
                {diff.name}
              </option>
            ))}
          </select>
        </div>

        {/* Type Selector */}
        <div className="flex flex-col gap-1">
          <select
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value)}
            aria-label={I18N_LABELS.typeLabel}
            className="px-3.5 py-2.5 bg-bg-dark border border-white/[0.05] hover:border-white/[0.08] text-white/95 rounded-xl text-xs outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30 transition-all duration-200 cursor-pointer min-w-[120px]"
          >
            {types.map((t) => (
              <option key={t.id} value={t.id} className="bg-bg-dark text-white">
                {t.name}
              </option>
            ))}
          </select>
        </div>

        {/* Reset Trigger Button */}
        {isDirty && (
          <button
            onClick={onResetFilters}
            className="flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] text-text-secondary hover:text-white transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30"
            aria-label={I18N_LABELS.resetLabel}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{I18N_LABELS.resetButton}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default InterviewFilters;
