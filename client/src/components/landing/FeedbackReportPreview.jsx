import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Sparkles,
} from 'lucide-react';

export const FeedbackReportPreview = () => {
  const metrics = [
    { name: 'Technical Accuracy', score: 85, color: 'bg-brand-primary' },
    { name: 'Speech Pace & Flow', score: 92, color: 'bg-emerald-500' },
    { name: 'Communication Clarity', score: 78, color: 'bg-cyan-500' },
    { name: 'Grammatical Correctness', score: 88, color: 'bg-brand-secondary' },
  ];

  return (
    <section className="py-24 md:py-32 border-b border-white/[0.04] bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-3 mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Actionable Outcome Reports
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Get instant feedback on speech speed, posture, technical terms, and
            structured guidelines.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-4xl mx-auto">
          {/* Left Column: Overall Metrics Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel rounded-2xl p-6 border border-white/[0.04] flex flex-col items-center justify-between text-center flex-1 bg-[#0E1322]/40 shadow-xl shadow-black/20"
            >
              <span className="text-[9px] uppercase font-bold text-neutral-400 tracking-wider">
                Overall Performance
              </span>

              {/* Large Score Badge */}
              <div className="relative w-32 h-32 my-6 flex items-center justify-center">
                <svg
                  className="w-full h-full transform -rotate-90"
                  viewBox="0 0 36 36"
                >
                  <path
                    className="text-white/[0.03]"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <motion.path
                    className="text-brand-primary"
                    initial={{ strokeDasharray: '0, 100' }}
                    whileInView={{ strokeDasharray: '84, 100' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-white leading-none">
                    84
                  </span>
                  <span className="text-[10px] text-neutral-500 mt-1 font-mono">
                    / 100
                  </span>
                </div>
              </div>

              <div className="flex gap-2 items-center text-[10px] text-green-400 font-bold bg-green-500/10 border border-green-500/20 py-1 px-3 rounded-full uppercase tracking-wider">
                <TrendingUp className="w-3.5 h-3.5" />
                Ready to pass
              </div>
            </motion.div>
          </div>

          {/* Right Column: Breakdown & Detailed Suggestions Card */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.6,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-panel rounded-2xl p-6.5 border border-white/[0.04] flex flex-col gap-6 bg-[#0E1322]/40 shadow-xl shadow-black/20"
            >
              {/* Category Sliders */}
              <div className="space-y-4">
                <h3 className="text-[10px] uppercase tracking-wider font-bold text-white flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-brand-secondary" />
                  Category Breakdown
                </h3>
                <div className="space-y-3.5">
                  {metrics.map((metric) => (
                    <div key={metric.name} className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-semibold">
                        <span className="text-neutral-400">{metric.name}</span>
                        <span className="text-white">{metric.score}%</span>
                      </div>
                      <div className="w-full h-1 bg-white/[0.04] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${metric.score}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className={`h-full ${metric.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggestions Mock */}
              <div className="border-t border-white/[0.04] pt-5 space-y-3">
                <h3 className="text-[10px] uppercase tracking-wider font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-brand-secondary" />
                  Diagnostic Recommendation
                </h3>

                <div className="flex flex-col gap-3">
                  {/* What you said */}
                  <div className="flex gap-3 bg-red-550/5 border border-red-500/10 rounded-xl p-3.5 items-start">
                    <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-[9px] font-bold uppercase text-red-400 tracking-wider">
                        Candidate Answer
                      </span>
                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                        "Yeah, React re-renders everything in the DOM when state
                        variables change, which slows down the UI."
                      </p>
                    </div>
                  </div>

                  {/* Suggested alternative */}
                  <div className="flex gap-3 bg-green-550/5 border border-green-500/10 rounded-xl p-3.5 items-start">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-[9px] font-bold uppercase text-green-400 tracking-wider">
                        Optimized Response
                      </span>
                      <p className="text-xs text-neutral-200 mt-1 leading-relaxed">
                        "React triggers a virtual DOM diffing process on state
                        change. It computes updates and applies only changes to
                        the browser DOM, reducing reflows."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
