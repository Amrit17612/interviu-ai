import { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Calendar,
  FileText,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { ScoreOverview } from './ScoreOverview';
import { QuestionDetailItem } from './QuestionDetailItem';

export const ReportDetail = ({ report, onBack }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const activePlayingRef = useRef(null);

  // Stop playing media resources if switching reports or navigating away
  useEffect(() => {
    return () => {
      if (activePlayingRef.current) {
        activePlayingRef.current.pause();
        activePlayingRef.current = null;
      }
    };
  }, [report.id]);

  const handlePlayMedia = (playerInstance) => {
    if (
      activePlayingRef.current &&
      activePlayingRef.current !== playerInstance
    ) {
      try {
        activePlayingRef.current.pause();
      } catch (err) {
        console.warn('Failed to pause running player instance:', err);
      }
    }
    activePlayingRef.current = playerInstance;
  };

  const handleToggleAccordion = (idx) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  const formatDate = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'Completed Session';
    }
  };

  const getOverallPerformanceLabel = (score) => {
    if (score >= 90) return { label: 'Excellent', color: 'text-emerald-400' };
    if (score >= 75)
      return { label: 'Good Performance', color: 'text-brand-secondary' };
    if (score >= 60)
      return { label: 'Needs Improvement', color: 'text-amber-400' };
    return { label: 'Practice Recommended', color: 'text-rose-400' };
  };

  const performance = getOverallPerformanceLabel(report.overallScore);

  return (
    <div className="w-full flex flex-col gap-6 select-none">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.04] pb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 border border-white/[0.06] hover:border-white/[0.12] bg-white/[0.01] hover:bg-white/[0.03] text-text-secondary hover:text-white rounded-xl cursor-pointer transition-all outline-none"
            aria-label="Back to reports list"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 text-[10px] text-text-secondary font-bold uppercase tracking-wider">
              <span>Diagnosis Report</span>
              <ChevronRight className="w-3 h-3 opacity-60" />
              <span className="text-brand-secondary flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {formatDate(report.createdAt)}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mt-1">
              {report.title}
            </h3>
          </div>
        </div>

        {/* Overall Score box */}
        <div className="flex items-center gap-4 bg-white/[0.01] border border-white/[0.04] p-3 rounded-2xl md:self-end">
          <div className="text-right">
            <span className="text-[10px] text-text-secondary font-bold uppercase tracking-wider block">
              Overall Rating
            </span>
            <span
              className={`text-[10px] font-semibold mt-0.5 block ${performance.color}`}
            >
              {performance.label}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-brand-secondary/15 border border-brand-secondary/35 flex flex-col justify-center items-center">
            <span className="text-sm font-extrabold text-brand-secondary">
              {report.overallScore}%
            </span>
          </div>
        </div>
      </div>

      {/* Dials Overview */}
      <ScoreOverview metrics={report.metrics} />

      {/* Structured feedback analysis panel */}
      <div className="glass-panel p-6 rounded-2xl border border-white/[0.04] bg-bg-card flex flex-col md:flex-row gap-6 items-start">
        <div className="w-12 h-12 rounded-xl bg-brand-secondary/10 border border-brand-secondary/20 flex items-center justify-center text-brand-secondary shrink-0 select-none">
          <FileText className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-bold text-white mb-2">
            Performance Assessment
          </h4>
          <p className="text-xs text-text-secondary leading-relaxed mb-4">
            You demonstrated a solid understanding of {report.title} core
            concepts. Your responses showed good technical competence, clear
            structure, and stable speech delivery patterns.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold select-none">
              <CheckCircle2 className="w-4 h-4 shrink-0" /> Focus on key details
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold select-none">
              <CheckCircle2 className="w-4 h-4 shrink-0" /> Professional
              vocabulary
            </div>
          </div>
        </div>
      </div>

      {/* Question review accordion list */}
      <div className="flex flex-col gap-4 mt-2">
        <h4 className="text-sm font-bold text-white border-b border-white/[0.04] pb-2 select-none">
          Detailed Question Breakdown
        </h4>
        <div className="flex flex-col gap-3">
          {report.questions.map((q, idx) => (
            <QuestionDetailItem
              key={q.questionId}
              question={q}
              index={idx + 1}
              isOpen={expandedIndex === idx}
              onToggle={() => handleToggleAccordion(idx)}
              onPlay={handlePlayMedia}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
