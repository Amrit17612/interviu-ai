import { Mic, Square, Trash2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { formatMMSS } from '../../utils/helpers';

export const VoiceRecorder = ({
  response,
  isRecording,
  recordingSeconds,
  error,
  onStartRecording,
  onStopRecording,
  onDeleteResponse,
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto glass-panel p-5 md:p-6 rounded-2xl border border-white/[0.04] shadow-lg flex flex-col items-center justify-center gap-4 min-h-[160px] relative select-none">
      {/* Decorative top border spotlight */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      {error ? (
        <div className="flex flex-col items-center gap-2 text-center py-4">
          <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
            <AlertCircle className="w-5 h-5" />
          </div>
          <p className="text-xs font-semibold text-red-400">{error}</p>
        </div>
      ) : isRecording ? (
        <div className="flex flex-col items-center justify-center gap-4 w-full py-2">
          {/* Active recording state */}
          <div className="flex items-center gap-3">
            {/* Pulsing red recording dot */}
            <span className="relative flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-600"></span>
            </span>
            <span className="text-sm font-mono font-bold text-white tracking-widest">
              {formatMMSS(recordingSeconds)}
            </span>
          </div>

          {/* Waveform Micro-animation */}
          <div className="flex items-end justify-center gap-1 h-6">
            <span
              className="w-1 bg-red-500/80 rounded-full animate-bounce animate-pulse"
              style={{
                height: '70%',
                animationDelay: '0.1s',
                animationDuration: '0.6s',
              }}
            ></span>
            <span
              className="w-1 bg-red-500/80 rounded-full animate-bounce animate-pulse"
              style={{
                height: '40%',
                animationDelay: '0.2s',
                animationDuration: '0.8s',
              }}
            ></span>
            <span
              className="w-1 bg-red-500 rounded-full animate-bounce animate-pulse"
              style={{
                height: '90%',
                animationDelay: '0.3s',
                animationDuration: '0.5s',
              }}
            ></span>
            <span
              className="w-1 bg-red-500/80 rounded-full animate-bounce animate-pulse"
              style={{
                height: '50%',
                animationDelay: '0.4s',
                animationDuration: '0.7s',
              }}
            ></span>
            <span
              className="w-1 bg-red-500/80 rounded-full animate-bounce animate-pulse"
              style={{
                height: '75%',
                animationDelay: '0.5s',
                animationDuration: '0.6s',
              }}
            ></span>
          </div>

          <p className="text-[10px] text-text-secondary font-bold uppercase tracking-wider">
            Recording response... Speak clearly into your mic
          </p>

          <button
            onClick={onStopRecording}
            className="flex items-center justify-center gap-2 py-2.5 px-6 rounded-xl font-bold text-xs bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/10 hover:shadow-red-600/20 active:scale-[0.98] transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-red-500/50"
            aria-label="Stop Recording"
          >
            <Square className="w-4 h-4" />
            <span>Stop Recording</span>
          </button>
        </div>
      ) : response ? (
        <div className="flex flex-col gap-4 w-full">
          {/* Playback state */}
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-2 text-brand-secondary">
              <CheckCircle2 className="w-4.5 h-4.5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Response Captured
              </span>
            </div>
            <span className="text-[10px] font-mono text-text-secondary">
              Duration: {formatMMSS(response.duration)}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
            {/* Custom native audio wrapper styling */}
            <div className="flex-1 w-full bg-white/[0.02] border border-white/[0.04] p-2 rounded-xl">
              <audio
                src={response.url}
                controls
                className="w-full h-8 opacity-90 focus:outline-none"
              />
            </div>

            <button
              onClick={onDeleteResponse}
              className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-bold border border-white/10 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
              aria-label="Delete and Re-record"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3.5 w-full py-2">
          {/* Idle / Ready state */}
          <div className="w-11 h-11 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-text-secondary">
            <Mic className="w-5 h-5 text-white/40" />
          </div>

          <div className="text-center space-y-1">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Voice Response Capture
            </h3>
            <p className="text-[10px] text-text-secondary max-w-sm">
              Press the button below when you are ready to record your response.
            </p>
          </div>

          <button
            onClick={onStartRecording}
            className="flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-xs tracking-wide gradient-brand text-white shadow-lg shadow-brand-primary/20 hover:brightness-110 active:scale-[0.98] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/50"
            aria-label="Start Recording"
          >
            <Mic className="w-4 h-4" />
            <span>Start Recording</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default VoiceRecorder;
