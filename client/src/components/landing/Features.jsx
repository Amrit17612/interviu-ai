import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  FileText,
  Mic,
  LineChart,
  History,
  GraduationCap,
} from 'lucide-react';

const SpotlightCard = ({ children, className = '' }) => {
  const divRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsFocused(true)}
      onMouseLeave={() => setIsFocused(false)}
      className={`relative overflow-hidden rounded-2xl border border-white/[0.03] bg-[#0E1322]/40 p-7 md:p-8 transition-all duration-300 hover:border-brand-primary/30 hover:shadow-2xl hover:shadow-brand-primary/[0.02] ${className}`}
    >
      {/* Glow Effect Overlay */}
      {isFocused && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(220px circle at ${coords.x}px ${coords.y}px, rgba(168, 85, 247, 0.07), transparent 80%)`,
          }}
        />
      )}
      {children}
    </div>
  );
};

export const Features = () => {
  const featureList = [
    {
      icon: <Sparkles className="w-4.5 h-4.5 text-brand-secondary" />,
      title: 'Interactive Mocks',
      desc: 'Simulate high-fidelity interviews mimicking realistic hiring panels and conversational exchanges.',
      badge: 'Realtime',
    },
    {
      icon: <FileText className="w-4.5 h-4.5 text-brand-secondary" />,
      title: 'Resume-Based Questions',
      desc: 'Upload your resume to receive highly customized mock sessions targeted directly at your project stack.',
      badge: 'Tailored',
    },
    {
      icon: <Mic className="w-4.5 h-4.5 text-brand-secondary" />,
      title: 'Voice Interviews',
      desc: 'Engage in hands-free mock sessions utilizing advanced natural voice synthesis for speech tracking.',
      badge: 'Voice-First',
    },
    {
      icon: <LineChart className="w-4.5 h-4.5 text-brand-secondary" />,
      title: 'Instant Diagnostic Reports',
      desc: 'Receive comprehensive diagnostic reports grading your clarity, grammar, code structures, and pace.',
      badge: 'Immediate',
    },
    {
      icon: <History className="w-4.5 h-4.5 text-brand-secondary" />,
      title: 'Interview History',
      desc: 'Log your historical prep sessions, review past speech answers, and watch your metrics level up over time.',
      badge: 'Insights',
    },
    {
      icon: <GraduationCap className="w-4.5 h-4.5 text-brand-secondary" />,
      title: 'Career Coach',
      desc: 'Analyze your gaps in experience to receive structured milestones, suggested repositories, and reading logs.',
      badge: 'Coming Soon',
      isMuted: true,
    },
  ];

  return (
    <section
      id="features"
      className="py-24 md:py-32 border-b border-white/[0.04] relative scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-3 mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Platform Capabilities
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Everything you need to master your communication, technical skills,
            and behavioral review.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {featureList.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <SpotlightCard className={feature.isMuted ? 'opacity-80' : ''}>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-2.5 bg-brand-primary/10 rounded-lg text-brand-secondary flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <span
                    className={`text-[8px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full border ${
                      feature.isMuted
                        ? 'bg-white/5 border-white/10 text-neutral-400'
                        : 'bg-brand-primary/10 border-brand-primary/20 text-brand-secondary'
                    }`}
                  >
                    {feature.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {feature.desc}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
