import {
  Video,
  Mic,
  Laptop,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';

export const DeviceReadinessPanel = ({ devices = [] }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'camera':
        return <Video className="w-4.5 h-4.5" />;
      case 'microphone':
        return <Mic className="w-4.5 h-4.5" />;
      case 'browser':
        return <Laptop className="w-4.5 h-4.5" />;
      default:
        return null;
    }
  };

  return (
    <div className="glass-panel p-5 md:p-6 rounded-2xl flex flex-col gap-4">
      <div>
        <h3 className="text-sm font-bold text-white tracking-tight">
          Device Readiness Scan
        </h3>
        <p className="text-[11px] text-text-secondary mt-0.5">
          Checking camera, microphone, and system compatibility.
        </p>
      </div>

      <div className="flex flex-col gap-3" aria-live="polite">
        {devices.map((device) => (
          <div
            key={device.id}
            className={`p-4 rounded-xl border flex items-center justify-between transition-all duration-300
              ${
                device.status === 'ready'
                  ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400'
                  : device.status === 'error'
                    ? 'bg-red-500/5 border-red-500/20 text-red-400'
                    : 'bg-white/[0.02] border-white/[0.06] text-text-secondary'
              }
            `}
          >
            <div className="flex items-center gap-3.5">
              <div
                className={`p-2 rounded-lg flex items-center justify-center
                  ${
                    device.status === 'ready'
                      ? 'bg-emerald-500/10'
                      : device.status === 'error'
                        ? 'bg-red-500/10'
                        : 'bg-white/[0.04]'
                  }
                `}
              >
                {getIcon(device.type)}
              </div>
              <div className="flex flex-col select-none">
                <span className="text-xs font-semibold text-white/90">
                  {device.name}
                </span>
                <span className="text-[10px] text-text-secondary capitalize mt-0.5">
                  Status: {device.status}
                </span>
              </div>
            </div>

            <div>
              {device.status === 'checking' && (
                <Loader2 className="w-4 h-4 text-brand-secondary animate-spin" />
              )}
              {device.status === 'ready' && (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              )}
              {device.status === 'error' && (
                <AlertCircle className="w-4 h-4 text-red-400" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeviceReadinessPanel;
