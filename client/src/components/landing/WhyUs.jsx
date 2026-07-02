import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

export const WhyUs = () => {
  const comparisons = [
    {
      metric: 'Real-world simulation',
      traditional: 'Reading static question lists and talking to a mirror',
      interviu: 'Voice-interactive simulations matching hiring panel formats',
    },
    {
      metric: 'Personalized focus',
      traditional: 'Generic questionnaires from outdated internet templates',
      interviu: 'Tailored mock sessions generated from your uploaded resume',
    },
    {
      metric: 'Performance feedback',
      traditional: 'Self-evaluating answers with zero quantitative scoring',
      interviu:
        'Instant analytical reports assessing clarity, pace, and code syntax',
    },
    {
      metric: 'Confidence builder',
      traditional: 'High anxiety during the actual interview process',
      interviu: 'Familiarity gained through repeatable simulator practice',
    },
  ];

  return (
    <section className="py-24 md:py-32 border-b border-white/[0.04] bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-3 mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Why Interviu AI?
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Legacy methods rely on memorization. Interviu AI builds muscle
            memory and real confidence.
          </p>
        </div>

        <div className="glass-panel rounded-2xl border border-white/[0.04] overflow-hidden max-w-4xl mx-auto shadow-xl shadow-black/20">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 bg-white/[0.02] border-b border-white/[0.04] py-4 px-6 text-[10px] uppercase tracking-wider font-bold text-neutral-400">
            <div className="col-span-12 md:col-span-4">Evaluation Criteria</div>
            <div className="hidden md:block md:col-span-4">
              Legacy Prep Method
            </div>
            <div className="hidden md:block md:col-span-4 text-brand-secondary">
              Interviu AI Method
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-white/[0.04] text-xs md:text-sm">
            {comparisons.map((row, index) => (
              <motion.div
                key={row.metric}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="grid grid-cols-12 gap-4 py-5 px-6 items-center hover:bg-white/[0.01] transition-colors"
              >
                <div className="col-span-12 md:col-span-4 font-bold text-white mb-2 md:mb-0">
                  {row.metric}
                </div>

                <div className="col-span-6 md:col-span-4 text-xs text-neutral-400 flex items-start gap-2.5 pr-4">
                  <X className="w-4 h-4 text-red-500/80 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block md:hidden text-[9px] uppercase tracking-wider font-bold text-neutral-500 mb-0.5">
                      Legacy Method
                    </span>
                    <span>{row.traditional}</span>
                  </div>
                </div>

                <div className="col-span-6 md:col-span-4 text-xs text-neutral-200 flex items-start gap-2.5 font-medium">
                  <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block md:hidden text-[9px] uppercase tracking-wider font-bold text-brand-secondary mb-0.5">
                      Interviu AI
                    </span>
                    <span>{row.interviu}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
