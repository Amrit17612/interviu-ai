import { useState, useEffect } from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, CheckCircle2 } from 'lucide-react';
import { INTERVIEW_TEMPLATES } from '../../constants/interviewData';
import {
  INITIAL_DEVICES,
  SETUP_INSTRUCTIONS,
  CONSENT_TEXT,
} from '../../constants/interviewSetupData';
import { SetupSummaryCard } from '../../components/interview/SetupSummaryCard';
import { SetupInstructions } from '../../components/interview/SetupInstructions';
import { DeviceReadinessPanel } from '../../components/interview/DeviceReadinessPanel';
import { ConsentCheckbox } from '../../components/interview/ConsentCheckbox';

export const InterviewSetup = () => {
  const { templateId } = useParams();
  const navigate = useNavigate();

  // Find the requested interview template
  const template = INTERVIEW_TEMPLATES.find((t) => t.id === templateId);

  // State Management
  const [devices, setDevices] = useState(() =>
    INITIAL_DEVICES.map((d) => ({ ...d }))
  );
  const [consentChecked, setConsentChecked] = useState(false);
  const [isSessionStarted, setIsSessionStarted] = useState(false);

  // Simulated Device Checking Timers
  useEffect(() => {
    if (!templateId) return;

    // Reset status to checking on mount
    setDevices(() => INITIAL_DEVICES.map((d) => ({ ...d })));

    // Simulate step-by-step readiness check
    const cameraTimer = setTimeout(() => {
      setDevices((prev) =>
        prev.map((d) => (d.id === 'camera' ? { ...d, status: 'ready' } : d))
      );
    }, 450);

    const micTimer = setTimeout(() => {
      setDevices((prev) =>
        prev.map((d) => (d.id === 'microphone' ? { ...d, status: 'ready' } : d))
      );
    }, 900);

    const browserTimer = setTimeout(() => {
      setDevices((prev) =>
        prev.map((d) => (d.id === 'browser' ? { ...d, status: 'ready' } : d))
      );
    }, 1350);

    return () => {
      clearTimeout(cameraTimer);
      clearTimeout(micTimer);
      clearTimeout(browserTimer);
    };
  }, [templateId]);

  // Invalid Template Redirect Handler
  if (!template) {
    return <Navigate to="/dashboard/interviews" replace />;
  }

  // Validate if all scanner checks resolved successfully
  const allDevicesReady = devices.every((d) => d.status === 'ready');
  const isStartButtonEnabled = allDevicesReady && consentChecked;

  const handleBackClick = () => {
    navigate('/dashboard/interviews');
  };

  const handleStartSession = () => {
    if (!isStartButtonEnabled) return;
    setIsSessionStarted(true);
  };

  // Inline presentational placeholder for session execution stage
  if (isSessionStarted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl mx-auto p-6 md:p-8 mt-12 text-center"
      >
        <div className="glass-panel p-8 md:p-10 rounded-2xl flex flex-col items-center gap-6 shadow-xl shadow-black/40 border border-white/[0.04]">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Session Initialized
            </h2>
            <p className="text-xs text-text-secondary mt-2 leading-relaxed">
              Your mock session for{' '}
              <strong className="text-white">{template.title}</strong> has been
              configured successfully. Real-time session execution and feedback
              processing are reserved for future phases.
            </p>
          </div>
          <button
            onClick={() => setIsSessionStarted(false)}
            className="gradient-brand text-white text-xs font-semibold py-2.5 px-5 rounded-xl cursor-pointer shadow-md shadow-brand-primary/10 hover:brightness-110 active:scale-95 transition-all"
          >
            Configure Session Again
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-7xl mx-auto p-6 md:p-8 space-y-6"
    >
      {/* breadcrumb navigation and back action */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleBackClick}
          className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-white hover:bg-white/5 py-1.5 px-3 rounded-lg border border-white/5 transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary/30"
          aria-label="Return to Interview Selection"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Catalog</span>
        </button>
      </div>

      {/* Screen Title Header */}
      <div className="space-y-1 select-none">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">
          Configure Interview Session
        </h1>
        <p className="text-xs text-text-secondary">
          Review the guidelines and complete the system scan before starting the
          session.
        </p>
      </div>

      {/* Two-Column Grid Shell Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 items-start">
        {/* Left column (col-span 3): Summary and Instructions list */}
        <div className="lg:col-span-3 space-y-6 flex flex-col">
          <SetupSummaryCard
            title={template.title}
            category={template.category}
            difficulty={template.difficulty}
            type={template.type}
            duration={template.duration}
            questionCount={template.questionCount}
          />

          <SetupInstructions instructions={SETUP_INSTRUCTIONS} />
        </div>

        {/* Right column (col-span 2): Device scans, consent check, and Start trigger buttons */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          <DeviceReadinessPanel devices={devices} />

          <div className="glass-panel p-5 md:p-6 rounded-2xl flex flex-col gap-5">
            <ConsentCheckbox
              id="consent-confirm"
              checked={consentChecked}
              onChange={setConsentChecked}
              label={CONSENT_TEXT}
            />

            <button
              disabled={!isStartButtonEnabled}
              onClick={handleStartSession}
              className={`w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-xs tracking-wide transition-all duration-300 outline-none
                ${
                  isStartButtonEnabled
                    ? 'gradient-brand text-white shadow-lg shadow-brand-primary/20 hover:brightness-110 active:scale-[0.98] cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-secondary/50'
                    : 'bg-white/[0.03] border border-white/[0.06] text-white/20 cursor-not-allowed select-none'
                }
              `}
            >
              <Play className="w-3.5 h-3.5" />
              <span>Start Session</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default InterviewSetup;
