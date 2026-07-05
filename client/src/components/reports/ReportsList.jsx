import {
  Calendar,
  Clock,
  Trash2,
  Shield,
  Video,
  Award,
  RefreshCw,
} from 'lucide-react';
import { DifficultyBadge } from '../interview/DifficultyBadge';

export const ReportsList = ({
  reports,
  onSelectReport,
  onDeleteReport,
  onClearAll,
}) => {
  const formatDate = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'Completed Session';
    }
  };

  if (reports.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-[50vh]">
        <div className="w-16 h-16 bg-white/[0.02] border border-white/[0.06] rounded-2xl flex items-center justify-center mb-4 text-text-secondary">
          <Award className="w-8 h-8 opacity-40" />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">
          No Reports Available
        </h3>
        <p className="text-xs text-text-secondary max-w-sm mb-6">
          Complete a mock interview session to generate your first technical
          feedback and diagnostics report.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-6">
      <div className="flex justify-between items-center select-none">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <span>Completed Sessions</span>
          <span className="bg-brand-secondary/10 border border-brand-secondary/20 text-brand-secondary text-[10px] px-2 py-0.5 rounded-full font-semibold">
            {reports.length}
          </span>
        </h3>
        <button
          onClick={onClearAll}
          className="text-[10px] font-bold text-red-400 hover:text-red-300 transition-all flex items-center gap-1 bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 hover:border-red-500/20 px-2.5 py-1.5 rounded-lg cursor-pointer outline-none"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear All History
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((report) => (
          <div
            key={report.id}
            className="glass-panel p-5 rounded-2xl border border-white/[0.04] bg-bg-card flex flex-col gap-4 hover:border-white/[0.08] transition-all group"
          >
            {/* Header section */}
            <div className="flex justify-between items-start gap-4">
              <div>
                <h4 className="text-sm font-bold text-white group-hover:text-brand-secondary transition-all line-clamp-1">
                  {report.title}
                </h4>
                <p className="text-[10px] text-text-secondary mt-1 flex items-center gap-1 select-none">
                  <Shield className="w-3 h-3 opacity-60" />
                  <span className="capitalize">
                    {report.category.replace('-', ' ')}
                  </span>
                </p>
              </div>

              {/* Score circle overlay */}
              <div className="w-12 h-12 rounded-full border border-white/[0.08] bg-white/[0.02] flex flex-col justify-center items-center select-none shadow-inner shrink-0">
                <span className="text-xs font-extrabold text-brand-secondary leading-none">
                  {report.overallScore}%
                </span>
                <span className="text-[7px] text-text-secondary mt-0.5 scale-90 uppercase font-bold tracking-wider">
                  Score
                </span>
              </div>
            </div>

            {/* Badges line */}
            <div className="flex flex-wrap items-center gap-2 select-none">
              <DifficultyBadge difficulty={report.difficulty} />
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/[0.06] text-[10px] text-text-secondary">
                <Clock className="w-3 h-3 opacity-60" />
                {report.duration}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/[0.06] text-[10px] text-text-secondary">
                <Video className="w-3 h-3 opacity-60" />
                {report.questionCount} Qs
              </span>
            </div>

            {/* Date line */}
            <div className="text-[10px] text-text-secondary flex items-center gap-1 border-t border-white/[0.04] pt-3 select-none">
              <Calendar className="w-3.5 h-3.5 opacity-60" />
              {formatDate(report.createdAt)}
            </div>

            {/* Actions row */}
            <div className="flex gap-2 mt-2 select-none">
              <button
                onClick={() => onSelectReport(report.id)}
                className="flex-1 gradient-brand text-white text-xs font-semibold py-2 px-4 rounded-xl cursor-pointer hover:shadow-lg transition-all flex items-center justify-center gap-1.5 outline-none"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                View Diagnosis
              </button>
              <button
                onClick={() => onDeleteReport(report.id)}
                className="p-2 border border-white/[0.06] hover:border-red-500/20 bg-white/[0.01] hover:bg-red-500/10 text-text-secondary hover:text-red-400 rounded-xl cursor-pointer transition-all outline-none"
                aria-label="Delete Report"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
