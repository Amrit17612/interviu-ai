import { motion } from 'framer-motion';
import { GraduationCap, Zap, Briefcase } from 'lucide-react';

export const WhoIsItFor = () => {
  const targets = [
    {
      icon: <GraduationCap className="w-5 h-5 text-brand-secondary" />,
      title: 'Students',
      description:
        'Ace internships and college placement drives. Practice resume-based questions targeted directly at your project stack and class projects.',
      benefit: 'Build confidence early',
    },
    {
      icon: <Zap className="w-5 h-5 text-brand-secondary" />,
      title: 'Freshers',
      description:
        'Build confidence and handle off-campus recruitment drives easily. Master interview fundamentals and common behavioral questions with simulated panels.',
      benefit: 'Bridge structural gaps',
    },
    {
      icon: <Briefcase className="w-5 h-5 text-brand-secondary" />,
      title: 'Working Professionals',
      description:
        'Prepare for transitions and system architecture reviews. Conduct advanced mock interviews covering database scaling and real-world system designs.',
      benefit: 'Unlock career growth fast',
    },
  ];

  return (
    <section
      id="who-is-it-for"
      className="py-24 md:py-32 border-b border-white/[0.04] relative scroll-mt-16"
    >
      {/* Subtle Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-3 mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Who is Interviu AI For?
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Practice mock scenarios customized to your career milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {targets.map((target, index) => (
            <motion.div
              key={target.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="bg-[#0E1322]/40 rounded-2xl p-7 md:p-8 border border-white/[0.03] hover:border-brand-secondary/20 flex flex-col justify-between hover:shadow-2xl hover:shadow-brand-primary/[0.03] transition-all duration-300 relative group"
            >
              <div>
                <div className="p-3 bg-brand-primary/10 rounded-xl text-brand-secondary inline-block mb-6 group-hover:scale-[1.03] transition-transform duration-300">
                  {target.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  {target.title}
                </h3>
                <p className="text-xs md:text-sm text-neutral-400 leading-relaxed mb-6">
                  {target.description}
                </p>
              </div>

              <div className="pt-4.5 border-t border-white/[0.04] flex items-center justify-between text-xs">
                <span className="text-neutral-400 font-medium">
                  Outcome Focus
                </span>
                <span className="text-brand-secondary font-semibold">
                  {target.benefit}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
