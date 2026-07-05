import { SpellCheck, Gauge, MessageSquareOff, Heart } from 'lucide-react';

export const ScoreOverview = ({ metrics }) => {
  const getGrammarStatus = (score) => {
    if (score >= 90) return { label: 'Excellent', color: 'text-emerald-400' };
    if (score >= 75) return { label: 'Good', color: 'text-brand-secondary' };
    if (score >= 60) return { label: 'Average', color: 'text-amber-400' };
    return { label: 'Needs Improvement', color: 'text-rose-400' };
  };

  const getPaceStatus = (wpm) => {
    if (wpm < 110) return { label: 'Slow', color: 'text-amber-400' };
    if (wpm <= 150) return { label: 'Optimal', color: 'text-emerald-400' };
    return { label: 'Fast', color: 'text-amber-400' };
  };

  const getFillerWordStatus = (count) => {
    if (count <= 2) return { label: 'Excellent', color: 'text-emerald-400' };
    if (count <= 5) return { label: 'Moderate', color: 'text-amber-400' };
    return { label: 'High', color: 'text-red-400' };
  };

  const getConfidenceStatus = (score) => {
    if (score >= 90)
      return { label: 'Highly Confident', color: 'text-emerald-400' };
    if (score >= 75)
      return { label: 'Confident', color: 'text-brand-secondary' };
    if (score >= 60) return { label: 'Moderate', color: 'text-amber-400' };
    return { label: 'Low Confidence', color: 'text-rose-400' };
  };

  const grammarInfo = getGrammarStatus(metrics.grammar);
  const paceInfo = getPaceStatus(metrics.pace);
  const fillerInfo = getFillerWordStatus(metrics.fillerWords);
  const confidenceInfo = getConfidenceStatus(metrics.confidence);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full select-none">
      {/* Grammar Score */}
      <div className="glass-panel p-5 rounded-2xl border border-white/[0.04] bg-bg-card flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
          <SpellCheck className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[10px] text-text-secondary uppercase tracking-wider font-bold block">
            Grammar
          </span>
          <span className="text-lg font-extrabold text-white mt-0.5 block">
            {metrics.grammar}%
          </span>
          <span
            className={`text-[9px] font-semibold mt-0.5 block ${grammarInfo.color}`}
          >
            {grammarInfo.label}
          </span>
        </div>
      </div>

      {/* Pace Score */}
      <div className="glass-panel p-5 rounded-2xl border border-white/[0.04] bg-bg-card flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
          <Gauge className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[10px] text-text-secondary uppercase tracking-wider font-bold block">
            Speaking Pace
          </span>
          <span className="text-lg font-extrabold text-white mt-0.5 block">
            {metrics.pace}{' '}
            <span className="text-[10px] font-normal text-text-secondary">
              WPM
            </span>
          </span>
          <span
            className={`text-[9px] font-semibold mt-0.5 block ${paceInfo.color}`}
          >
            {paceInfo.label}
          </span>
        </div>
      </div>

      {/* Filler Words Score */}
      <div className="glass-panel p-5 rounded-2xl border border-white/[0.04] bg-bg-card flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
          <MessageSquareOff className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[10px] text-text-secondary uppercase tracking-wider font-bold block">
            Filler Words
          </span>
          <span className="text-lg font-extrabold text-white mt-0.5 block">
            {metrics.fillerWords}{' '}
            <span className="text-[10px] font-normal text-text-secondary">
              / min
            </span>
          </span>
          <span
            className={`text-[9px] font-semibold mt-0.5 block ${fillerInfo.color}`}
          >
            {fillerInfo.label}
          </span>
        </div>
      </div>

      {/* Tone Confidence Score */}
      <div className="glass-panel p-5 rounded-2xl border border-white/[0.04] bg-bg-card flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
          <Heart className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[10px] text-text-secondary uppercase tracking-wider font-bold block">
            Confidence
          </span>
          <span className="text-lg font-extrabold text-white mt-0.5 block">
            {metrics.confidence}%
          </span>
          <span
            className={`text-[9px] font-semibold mt-0.5 block ${confidenceInfo.color}`}
          >
            {confidenceInfo.label}
          </span>
        </div>
      </div>
    </div>
  );
};
