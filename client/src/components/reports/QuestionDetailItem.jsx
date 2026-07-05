import { useRef, useEffect } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Play,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
} from 'lucide-react';

export const QuestionDetailItem = ({
  question,
  index,
  isOpen,
  onToggle,
  onPlay,
}) => {
  const audioRef = useRef(null);
  const videoRef = useRef(null);

  // Stop playback when collapsed
  useEffect(() => {
    if (!isOpen) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }
  }, [isOpen]);

  // Clean up media streams on unmount
  useEffect(() => {
    const audioEl = audioRef.current;
    const videoEl = videoRef.current;
    return () => {
      if (audioEl) {
        audioEl.pause();
        audioEl.src = '';
      }
      if (videoEl) {
        videoEl.pause();
        videoEl.srcObject = null;
        videoEl.removeAttribute('src');
        videoEl.load();
      }
    };
  }, []);

  const handlePlay = (e) => {
    if (onPlay) {
      onPlay(e.target);
    }
  };

  const { response, feedback } = question;
  const hasResponse = !!response;
  const hasMediaUrl = hasResponse && !!response.url;

  return (
    <div className="glass-panel rounded-2xl border border-white/[0.04] bg-bg-card/30 overflow-hidden flex flex-col transition-all">
      {/* Header section toggle click */}
      <button
        onClick={onToggle}
        className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-white/[0.01] transition-all cursor-pointer outline-none select-none"
      >
        <div className="flex-1 flex gap-3 items-start">
          <span className="text-xs font-extrabold text-brand-secondary bg-brand-secondary/10 border border-brand-secondary/20 px-2 py-0.5 rounded-lg shrink-0 mt-0.5 select-none">
            Q{index}
          </span>
          <h4 className="text-sm font-bold text-white leading-relaxed line-clamp-1">
            {question.questionText}
          </h4>
        </div>

        <div className="flex items-center gap-4 shrink-0 select-none">
          {hasResponse ? (
            <div className="flex items-center gap-1.5 bg-emerald-500/5 border border-emerald-500/10 px-2 py-1 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span className="text-[10px] font-extrabold text-emerald-400 leading-none">
                {feedback.score}%
              </span>
            </div>
          ) : (
            <span className="text-[10px] font-bold text-neutral-500 bg-white/[0.02] border border-white/[0.06] px-2 py-1 rounded-lg">
              Skipped
            </span>
          )}
          <span className="text-text-secondary hover:text-white transition-all">
            {isOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </div>
      </button>

      {/* Accordion panel contents */}
      {isOpen && (
        <div className="p-6 border-t border-white/[0.04] flex flex-col lg:flex-row gap-6 bg-white/[0.005]">
          {/* Left panel: player review */}
          <div className="w-full lg:w-2/5 flex flex-col gap-3">
            <span className="text-[10px] text-text-secondary uppercase tracking-wider font-bold select-none">
              Response Playback
            </span>

            {hasResponse ? (
              hasMediaUrl ? (
                response.type === 'video' ? (
                  <div className="relative w-full aspect-video rounded-xl bg-black overflow-hidden border border-white/[0.06]">
                    <video
                      ref={videoRef}
                      src={response.url}
                      controls
                      playsInline
                      preload="none"
                      onPlay={handlePlay}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-full p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex flex-col justify-center gap-2">
                    <span className="text-[10px] text-brand-secondary font-bold flex items-center gap-1.5 select-none">
                      <Play className="w-3 h-3 animate-pulse" /> Audio Answer
                      Clip ({response.duration}s)
                    </span>
                    <audio
                      ref={audioRef}
                      src={response.url}
                      controls
                      preload="none"
                      onPlay={handlePlay}
                      className="w-full mt-1 accent-brand"
                    />
                  </div>
                )
              ) : (
                <div className="w-full p-6 rounded-xl bg-white/[0.01] border border-white/[0.04] flex flex-col items-center justify-center text-center select-none gap-2 min-h-[140px]">
                  <AlertTriangle className="w-6 h-6 text-amber-400 opacity-60" />
                  <h5 className="text-[11px] font-bold text-white">
                    Media Playback Expired
                  </h5>
                  <p className="text-[10px] text-text-secondary max-w-xs leading-normal">
                    Audio & video recordings are stored as dynamic memory
                    resources. To replay your response, complete a new practice
                    session.
                  </p>
                </div>
              )
            ) : (
              <div className="w-full p-6 rounded-xl bg-white/[0.01] border border-white/[0.04] flex flex-col items-center justify-center text-center select-none gap-2 min-h-[140px]">
                <AlertTriangle className="w-6 h-6 text-neutral-500 opacity-40" />
                <h5 className="text-[11px] font-bold text-neutral-400">
                  No Response Recorded
                </h5>
                <p className="text-[10px] text-text-secondary max-w-xs leading-normal">
                  You skipped this question during the interview practice round.
                </p>
              </div>
            )}
          </div>

          {/* Right panel: feedback metrics */}
          <div className="flex-1 flex flex-col gap-5">
            {/* Transcript segment */}
            {hasResponse && (
              <div className="flex flex-col gap-2">
                <span className="text-[10px] text-text-secondary uppercase tracking-wider font-bold flex items-center gap-1.5 select-none">
                  <MessageSquare className="w-3.5 h-3.5 opacity-60" /> Answer
                  Transcript
                </span>
                <p className="text-xs text-text-secondary leading-relaxed bg-white/[0.01] border border-white/[0.04] p-4 rounded-xl italic">
                  "{feedback.transcript}"
                </p>
              </div>
            )}

            {/* Strengths & Improvements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Strengths */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-bold select-none">
                  Key Strengths
                </span>
                <ul className="flex flex-col gap-2">
                  {feedback.strengths.map((str, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-text-secondary flex gap-2 items-start"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{str}</span>
                    </li>
                  ))}
                  {feedback.strengths.length === 0 && (
                    <li className="text-xs text-neutral-500 italic">
                      No feedback values generated.
                    </li>
                  )}
                </ul>
              </div>

              {/* Improvements */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[10px] text-amber-400 uppercase tracking-wider font-bold select-none">
                  Areas of Improvement
                </span>
                <ul className="flex flex-col gap-2">
                  {feedback.improvements.map((imp, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-text-secondary flex gap-2 items-start"
                    >
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
