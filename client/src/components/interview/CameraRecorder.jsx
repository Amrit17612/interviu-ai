import { useEffect } from 'react';
import {
  Video,
  Square,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Loader2,
  VideoOff,
} from 'lucide-react';
import { formatMMSS } from '../../utils/helpers';

export const CameraRecorder = ({
  videoRef,
  response,
  isCameraActive,
  isCameraLoading,
  isRecording,
  recordingSeconds,
  error,
  stream,
  onEnableCamera,
  onDisableCamera,
  onStartRecording,
  onStopRecording,
  onDeleteResponse,
}) => {
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    // Fully reset video element resources first to ensure clean transition
    videoEl.pause();
    videoEl.srcObject = null;
    videoEl.removeAttribute('src');
    videoEl.load();

    if (response?.url) {
      videoEl.srcObject = null;
      videoEl.src = response.url;
    } else if (stream) {
      videoEl.removeAttribute('src');
      videoEl.srcObject = stream;
      videoEl.play().catch((err) => {
        console.warn('Video playback was interrupted or blocked:', err);
      });
    } else {
      videoEl.srcObject = null;
      videoEl.removeAttribute('src');
      videoEl.load();
    }

    return () => {
      if (videoEl) {
        videoEl.pause();
        videoEl.srcObject = null;
        videoEl.removeAttribute('src');
        videoEl.load();
      }
    };
  }, [stream, response, videoRef]);

  return (
    <div className="w-full max-w-2xl mx-auto glass-panel p-5 md:p-6 rounded-2xl border border-white/[0.04] shadow-lg flex flex-col items-center justify-center gap-4 min-h-[300px] relative select-none">
      {/* Decorative top border spotlight */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      {error ? (
        <div className="flex flex-col items-center gap-2 text-center py-6">
          <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Camera Connection Error
          </h3>
          <p className="text-xs text-red-400 max-w-sm">{error}</p>
          <div className="flex gap-3 mt-2">
            <button
              onClick={onEnableCamera}
              className="py-2 px-4 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              Try Again
            </button>
            <button
              onClick={onDisableCamera}
              className="py-2 px-4 rounded-xl text-xs font-bold border border-white/10 hover:bg-white/5 text-text-secondary hover:text-white transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/20"
            >
              Use Audio Fallback
            </button>
          </div>
        </div>
      ) : isCameraLoading ? (
        <div className="flex flex-col items-center justify-center gap-3 py-10">
          <Loader2 className="w-8 h-8 text-brand-secondary animate-spin" />
          <p className="text-xs text-text-secondary font-semibold">
            Accessing media devices...
          </p>
        </div>
      ) : isCameraActive ? (
        <div className="w-full flex flex-col gap-4">
          {/* Header row containing state text or duration info */}
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-2">
              {isRecording ? (
                <>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-red-500">
                    Recording
                  </span>
                </>
              ) : response ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-brand-secondary" />
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-secondary">
                    Response Captured
                  </span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-text-secondary">
                    Camera Feed Active
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3">
              {isRecording && (
                <span className="text-xs font-mono font-bold text-white tracking-widest bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">
                  {formatMMSS(recordingSeconds)}
                </span>
              )}
              {response && (
                <span className="text-xs font-mono font-bold text-text-secondary">
                  Duration: {formatMMSS(response.duration)}
                </span>
              )}
              {!isRecording && !response && (
                <button
                  onClick={onDisableCamera}
                  className="flex items-center gap-1 text-[10px] font-bold text-text-secondary hover:text-white transition-colors cursor-pointer"
                  aria-label="Disable video mode"
                >
                  <VideoOff className="w-3.5 h-3.5" />
                  <span>Disable Video</span>
                </button>
              )}
            </div>
          </div>

          {/* Video Container viewport with aspect ratio */}
          <div className="relative w-full aspect-video rounded-xl bg-black/40 overflow-hidden border border-white/[0.04]">
            <video
              ref={videoRef}
              className={`w-full h-full object-cover rounded-xl ${
                !response ? 'scale-x-[-1]' : ''
              }`}
              autoPlay={!response}
              muted={!response}
              playsInline
              controls={!!response}
            />

            {/* Overlays / Recording buttons in the video view */}
            {!isRecording && !response && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 animate-fade-in">
                <button
                  onClick={onStartRecording}
                  className="flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-xs bg-brand-secondary hover:brightness-110 text-black shadow-lg shadow-brand-secondary/20 active:scale-[0.98] transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/50"
                  aria-label="Start Video Recording"
                >
                  <Video className="w-4 h-4" />
                  <span>Start Recording</span>
                </button>
              </div>
            )}

            {isRecording && (
              <div className="absolute bottom-4 inset-x-0 flex justify-center z-10">
                <button
                  onClick={onStopRecording}
                  className="flex items-center justify-center gap-2 py-2.5 px-6 rounded-xl font-bold text-xs bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/10 hover:shadow-red-600/20 active:scale-[0.98] transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-red-500/50"
                  aria-label="Stop Video Recording"
                >
                  <Square className="w-4 h-4" />
                  <span>Stop Recording</span>
                </button>
              </div>
            )}
          </div>

          {response && (
            <div className="flex justify-end mt-2">
              <button
                onClick={onDeleteResponse}
                className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-bold border border-white/10 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
                aria-label="Delete response and re-record"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete & Re-record</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3.5 w-full py-6">
          {/* Idle / Disabled state */}
          <div className="w-12 h-12 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-text-secondary">
            <Video className="w-5 h-5 text-white/40" />
          </div>

          <div className="text-center space-y-1">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Video & Audio Response
            </h3>
            <p className="text-[10px] text-text-secondary max-w-sm">
              Enable your camera to record both video and voice responses for
              this interview.
            </p>
          </div>

          <button
            onClick={onEnableCamera}
            className="flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-xs tracking-wide gradient-brand text-white shadow-lg shadow-brand-primary/20 hover:brightness-110 active:scale-[0.98] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/50"
            aria-label="Enable Camera"
          >
            <Video className="w-4 h-4" />
            <span>Enable Video Camera</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default CameraRecorder;
