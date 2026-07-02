import { motion } from 'framer-motion';
import { Users, CheckCircle2, Milestone } from 'lucide-react';

export const TrustSection = () => {
  const points = [
    {
      icon: <Users className="w-4 h-4 text-brand-secondary" />,
      title: 'Built for Students & Job Seekers',
      desc: 'Tailored mock sessions covering college placement exams and developer tracks.',
    },
    {
      icon: <CheckCircle2 className="w-4 h-4 text-brand-secondary" />,
      title: 'Outcome-Driven Practice',
      desc: 'Practice with hands-free verbal answers and real-time posture indicators.',
    },
    {
      icon: <Milestone className="w-4 h-4 text-brand-secondary" />,
      title: 'More Modules Coming Soon',
      desc: 'Expanding to support live code integrations, multi-interviewer panels, and portfolio audits.',
    },
  ];

  return (
    <section className="py-12 border-y border-white/[0.04] bg-white/[0.01] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex gap-4 items-start"
            >
              <div className="p-2.5 bg-white/[0.03] border border-white/[0.08] rounded-xl flex items-center justify-center flex-shrink-0">
                {point.icon}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-bold text-xs uppercase tracking-wider text-white/90">
                  {point.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {point.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
