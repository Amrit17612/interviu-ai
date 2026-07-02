import { motion } from 'framer-motion';
import { Upload, Mic, BarChart3 } from 'lucide-react';

export const HowItWorks = () => {
  const steps = [
    {
      num: '01',
      icon: <Upload className="w-4.5 h-4.5 text-brand-secondary" />,
      title: 'Sync Your Profile',
      desc: 'Upload your resume in one click. The system parses your experiences to generate tailored questions.',
    },
    {
      num: '02',
      icon: <Mic className="w-4.5 h-4.5 text-brand-secondary" />,
      title: 'Interactive Simulation',
      desc: 'Speak naturally in our voice-interactive mock environment. Track timers, clarity, and confidence metrics.',
    },
    {
      num: '03',
      icon: <BarChart3 className="w-4.5 h-4.5 text-brand-secondary" />,
      title: 'Review Outcome Metrics',
      desc: 'Access granular line-by-line feedback detailing where you excelled and how to improve your answers.',
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 md:py-32 border-b border-white/[0.04] bg-white/[0.01] relative scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-3 mb-20 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            How It Works
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Three simple steps to transition from anxious practice to structured
            interview readiness.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Connector Line for desktop */}
          <div className="hidden md:block absolute top-[36px] left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-brand-primary/5 via-brand-secondary/20 to-brand-primary/5 pointer-events-none"></div>

          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col items-center text-center relative z-10"
            >
              {/* Icon Bubble */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative mb-6 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-bg-card border border-white/[0.05] flex items-center justify-center shadow-lg shadow-black/20 text-brand-secondary relative">
                  {step.icon}
                  {/* Step number badge */}
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-brand-primary border border-white/10 text-[9px] font-black text-white flex items-center justify-center font-mono">
                    {step.num}
                  </span>
                </div>
              </motion.div>

              <h3 className="text-base font-bold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-xs">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
