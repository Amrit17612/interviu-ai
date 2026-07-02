import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Video,
  Mic,
  Volume2,
  ShieldCheck,
  Sparkles,
  Clock,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_QUESTIONS = [
  'How would you optimize database query latencies for a system serving millions of users?',
  'What considerations guide your choice between server-side rendering and client-side hydrations?',
  'How do you ensure authentication tokens remain secure in a cross-origin application environment?',
  'Explain how you would design a highly available image transcoding queue using message brokers.',
];

export const Hero = ({ serverStatus = 'checking', _dbStatus = 'checking' }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(42);
  const [confidence, setConfidence] = useState(88);
  const [isSpeaking, setIsSpeaking] = useState(true);

  // Rotate mockup questions every 6 seconds
  useEffect(() => {
    const questionInterval = setInterval(() => {
      setCurrentQuestionIndex((prev) => (prev + 1) % MOCK_QUESTIONS.length);
    }, 6000);

    return () => clearInterval(questionInterval);
  }, []);

  // Increment mock timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimerSeconds((prev) => (prev >= 59 ? 0 : prev + 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Randomly fluctuate confidence score to simulate real-time analysis
  useEffect(() => {
    const confidenceInterval = setInterval(() => {
      setConfidence((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2; // change by -2 to +2
        const next = prev + delta;
        return Math.max(78, Math.min(96, next));
      });
    }, 2000);

    return () => clearInterval(confidenceInterval);
  }, []);

  // Cycle speaking state to animate soundwaves
  useEffect(() => {
    const speakingInterval = setInterval(() => {
      setIsSpeaking((prev) => !prev);
    }, 3000);

    return () => clearInterval(speakingInterval);
  }, []);

  return (
    <section className="relative pt-20 pb-28 md:py-36 overflow-hidden flex flex-col items-center">
      {/* Background Ambient Glow Mask */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-brand-primary/5 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-brand-primary/10 blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        {/* Left Column: Heading & CTAs */}
        <div className="lg:col-span-6 flex flex-col gap-8 text-left items-start z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] font-semibold text-neutral-400"
          >
            <Sparkles className="w-3 h-3 text-brand-secondary animate-pulse" />
            Empowering candidates for placement readiness
          </motion.div>

          <div className="flex flex-col gap-4">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] text-white"
            >
              Practice Interviews Like You're Sitting in Front of a{' '}
              <span className="gradient-text">Real Interviewer</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-xl"
            >
              Master technical interviews using realistic mock interviews, voice
              conversations, resume-based questions, and personalized feedback.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4 items-center w-full"
          >
            <motion.div
              whileHover={{ scale: 1.02, y: -0.5 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to="/register"
                className="flex items-center gap-2 gradient-brand text-white text-xs font-semibold py-3.5 px-6.5 rounded-xl hover:brightness-110 shadow-lg shadow-brand-primary/10 transition-all duration-200 cursor-pointer"
              >
                Start Free Interview
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02, y: -0.5 }}
              whileTap={{ scale: 0.98 }}
            >
              <a
                href="#features"
                className="flex items-center gap-2 text-xs font-semibold text-neutral-300 bg-white/[0.03] border border-white/[0.06] hover:border-white/10 hover:text-white py-3.5 px-6.5 rounded-xl hover:bg-white/[0.06] transition-all duration-200 cursor-pointer"
              >
                Explore Platform
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Column: High Fidelity Dashboard Simulator */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 z-10 w-full"
        >
          <div className="relative bg-[#0E1322]/80 backdrop-blur-md rounded-3xl p-6 border border-white/[0.04] shadow-2xl shadow-black/60 max-w-xl mx-auto overflow-hidden">
            {/* Ambient inner glow inside simulator */}
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-brand-primary/5 blur-[50px] pointer-events-none"></div>

            {/* Header elements */}
            <div className="flex justify-between items-center pb-4 mb-5 border-b border-white/[0.04] text-[10px] uppercase font-bold text-neutral-400">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    serverStatus === 'online'
                      ? 'bg-green-500 animate-ping'
                      : 'bg-amber-500 animate-pulse'
                  }`}
                ></span>
                <span className="tracking-widest">
                  {serverStatus === 'online' ? 'CONNECTED' : 'SIMULATION MODE'}
                </span>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="flex items-center gap-1.5 text-neutral-300">
                  <Clock className="w-3.5 h-3.5 text-brand-secondary" />
                  <span className="font-mono">
                    00:{timerSeconds < 10 ? `0${timerSeconds}` : timerSeconds}
                  </span>
                </div>
                <div className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-[9px] font-bold text-neutral-400">
                  SYSTEM DESIGN
                </div>
              </div>
            </div>

            {/* Active Question Box */}
            <div className="bg-white/[0.02] border border-white/[0.04] rounded-2xl p-4.5 mb-5 relative min-h-[96px] flex flex-col justify-between">
              <span className="text-[9px] uppercase tracking-widest text-brand-secondary font-black flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                Interviewer Question
              </span>
              <div className="text-xs sm:text-sm font-medium text-white/90 mt-2.5 leading-relaxed h-[44px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentQuestionIndex}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.4 }}
                  >
                    "{MOCK_QUESTIONS[currentQuestionIndex]}"
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Main Interactive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              {/* Left Mock camera card (Camera preview placeholder) */}
              <div className="sm:col-span-7 aspect-[4/3] sm:aspect-auto sm:h-52 bg-black/40 rounded-2xl border border-white/[0.04] relative overflow-hidden flex flex-col justify-center items-center group">
                {/* Simulated scanlines */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent pointer-events-none"></div>

                {/* Laser scan line overlay */}
                <motion.div
                  className="absolute left-0 right-0 h-[1.5px] bg-brand-secondary/20 z-10 pointer-events-none"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                />

                {/* Simulated Facial Calibration Corners */}
                <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-brand-primary/45 rounded-tl"></div>
                <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t border-r border-brand-primary/45 rounded-tr"></div>
                <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b border-l border-brand-primary/45 rounded-bl"></div>
                <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-brand-primary/45 rounded-br"></div>

                <div className="flex flex-col items-center gap-2.5 z-10 text-center p-4">
                  <div className="w-9 h-9 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-secondary flex items-center justify-center animate-pulse">
                    <Video className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-xs font-semibold text-white/90">
                    Camera Preview
                  </span>
                  <span className="text-[9px] text-neutral-500">
                    Calibration calibrated
                  </span>
                </div>

                {/* Bottom Bar overlay in camera frame */}
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center bg-black/60 backdrop-blur-md rounded-lg py-1.5 px-2.5 text-[8px] border border-white/[0.05] text-neutral-400 z-10">
                  <span className="flex items-center gap-1 font-bold text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    ACTIVE
                  </span>
                  <span className="font-mono">1080p • 60 FPS</span>
                </div>
              </div>

              {/* Right status panels */}
              <div className="sm:col-span-5 flex flex-col gap-4">
                {/* Confidence Meter Card */}
                <div className="bg-white/[0.02] border border-white/[0.04] rounded-2xl p-4 flex flex-col justify-between items-center text-center flex-1">
                  <span className="text-[9px] uppercase font-bold text-neutral-400 tracking-wider">
                    Confidence
                  </span>

                  {/* Gauge indicator */}
                  <div className="relative w-18 h-18 my-1 flex items-center justify-center">
                    <svg
                      className="w-full h-full transform -rotate-90"
                      viewBox="0 0 36 36"
                    >
                      <path
                        className="text-white/[0.03]"
                        strokeWidth="3.5"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <motion.path
                        className="text-brand-secondary"
                        strokeDasharray={`${confidence}, 100`}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        transition={{ duration: 0.8 }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-sm font-extrabold text-white leading-none">
                        {confidence}%
                      </span>
                      <span className="text-[7px] uppercase tracking-wider text-green-400 font-bold mt-0.5">
                        High
                      </span>
                    </div>
                  </div>

                  <span className="text-[8px] text-neutral-500">
                    Pacing stable
                  </span>
                </div>

                {/* Audio Status Card (Listening indicator) */}
                <div className="bg-white/[0.02] border border-white/[0.04] rounded-2xl p-4 flex flex-col justify-between items-center text-center">
                  <span className="text-[9px] uppercase font-bold text-neutral-400 tracking-wider">
                    Audio input
                  </span>

                  {/* sound waves */}
                  <div className="h-6 flex items-center gap-1 my-2">
                    {[1, 2, 3, 4, 5, 6, 7].map((bar) => (
                      <motion.div
                        key={bar}
                        className="w-0.5 rounded-full bg-brand-primary"
                        animate={{
                          height: isSpeaking ? [6, 20, 10, 16, 6][bar % 5] : 6,
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.8,
                          delay: bar * 0.08,
                          ease: 'easeInOut',
                        }}
                        style={{ height: 6 }}
                      />
                    ))}
                  </div>

                  <span className="text-[8px] text-neutral-500 flex items-center gap-1 font-semibold">
                    <Mic className="w-2.5 h-2.5 text-brand-secondary animate-pulse" />
                    LISTENING
                  </span>
                </div>
              </div>
            </div>

            {/* Dashboard Control Overlays */}
            <div className="mt-5 pt-4 border-t border-white/[0.04] flex gap-2.5 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-xl bg-white/[0.02] border border-white/[0.06] text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <Mic className="w-4 h-4" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-xl bg-white/[0.02] border border-white/[0.06] text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <Video className="w-4 h-4" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-xl bg-white/[0.02] border border-white/[0.06] text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-3.5 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-[11px] font-semibold hover:bg-red-500/20 transition-colors cursor-pointer flex items-center gap-1.5 ml-auto"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Finish Mock
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
