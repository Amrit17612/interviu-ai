import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Database,
  Layers,
  BarChart,
  ChevronRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const DOMAINS = [
  {
    id: 'fe',
    name: 'Frontend Engineering',
    icon: <Terminal className="w-4.5 h-4.5" />,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'hover:border-cyan-500/20',
    topics: [
      'React & Component Lifecycle',
      'State Management (Redux/Zustand)',
      'Browser Rendering & HMR',
      'Performance Profiling & Layout Reflows',
    ],
    details:
      'Focuses heavily on browser APIs, performance optimization, structural rendering, and user experience patterns.',
  },
  {
    id: 'be',
    name: 'Backend Engineering',
    icon: <Database className="w-4.5 h-4.5" />,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'hover:border-emerald-500/20',
    topics: [
      'System Architecture & Microservices',
      'SQL Database Normalization & Indexing',
      'API Gateway and Rate Limiting',
      'Message Queues (Kafka/RabbitMQ)',
    ],
    details:
      'Emphasizes scalability, latency reduction, database indexing strategies, caching mechanisms, and system durability.',
  },
  {
    id: 'fs',
    name: 'Fullstack Engineering',
    icon: <Layers className="w-4.5 h-4.5" />,
    color: 'text-brand-secondary',
    bgColor: 'bg-brand-primary/10',
    borderColor: 'hover:border-brand-primary/20',
    topics: [
      'End-to-End Client-Server Architecture',
      'REST & GraphQL Schema Planning',
      'Stateless JWT & Session Security',
      'Data Syncing & WebSocket Triggers',
    ],
    details:
      'Evaluates candidates on bridging frontend-backend boundaries, secure database integration, and building high-performance APIs.',
  },
  {
    id: 'pm',
    name: 'Product Management',
    icon: <BarChart className="w-4.5 h-4.5" />,
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderColor: 'hover:border-amber-500/20',
    topics: [
      'Product Roadmapping & Execution',
      'Metric Tracking & A/B Testing',
      'Behavioral Strategy & Leadership',
      'System Feasibility Auditing',
    ],
    details:
      'Focuses on user needs, prioritization strategies, outcome-focused product metrics, and coordinating across cross-functional engineering teams.',
  },
];

export const DomainGrid = () => {
  const [activeTab, setActiveTab] = useState('fe');
  const activeDomain = DOMAINS.find((d) => d.id === activeTab);

  return (
    <section
      id="domains"
      className="py-24 md:py-32 border-b border-white/[0.04] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-3 mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Interview Sectors
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Select your discipline to explore practice tracks and core
            assessment topics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Domain Selector Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {DOMAINS.map((domain) => (
              <button
                key={domain.id}
                onClick={() => setActiveTab(domain.id)}
                className="w-full flex items-center gap-4 p-4 rounded-xl border text-left cursor-pointer relative overflow-hidden border-white/[0.04] hover:border-white/10 transition-colors duration-250"
              >
                {activeTab === domain.id && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-white/[0.02] border-l-2 border-brand-secondary z-0"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                <div
                  className={`p-2 rounded-lg ${domain.bgColor} ${domain.color} flex items-center justify-center z-10`}
                >
                  {domain.icon}
                </div>
                <div className="flex-1 z-10">
                  <h3 className="font-bold text-xs md:text-sm text-white">
                    {domain.name}
                  </h3>
                </div>
                <ChevronRight
                  className={`w-4 h-4 text-neutral-500 transition-transform duration-200 z-10 ${
                    activeTab === domain.id
                      ? 'transform translate-x-1 text-white'
                      : ''
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Right Column: Detailed Sector View panel */}
          <div className="lg:col-span-7 z-10">
            <div className="glass-panel rounded-2xl p-7 md:p-8 border border-white/[0.04] h-full flex flex-col justify-between relative overflow-hidden bg-[#0E1322]/40 shadow-xl shadow-black/20">
              {/* Background ambient glow inside card */}
              <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-brand-primary/5 blur-[80px] pointer-events-none"></div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-6"
                >
                  <div>
                    <span
                      className={`inline-block text-[9px] tracking-wider font-extrabold px-3 py-0.5 rounded-full ${activeDomain.bgColor} ${activeDomain.color} mb-4 border border-white/[0.02]`}
                    >
                      ACTIVE PATH
                    </span>
                    <h3 className="text-xl md:text-2xl font-extrabold text-white">
                      {activeDomain.name}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-2.5 leading-relaxed max-w-xl">
                      {activeDomain.details}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
                      Key Assessment Subjects:
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeDomain.topics.map((topic, index) => (
                        <li
                          key={index}
                          className="flex gap-2 items-start text-xs text-neutral-400 leading-relaxed bg-white/[0.02] border border-white/[0.04] rounded-lg p-3"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary mt-1.5 flex-shrink-0"></span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom CTA redirection in card */}
              <div className="mt-8 pt-6 border-t border-white/[0.04] flex flex-wrap gap-4 items-center justify-between">
                <span className="text-xs text-neutral-400">
                  Ready to test your skills?
                </span>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    to="/register"
                    className="flex items-center gap-2 gradient-brand text-white text-xs font-semibold py-2.5 px-4.5 rounded-lg shadow-md active:scale-95 transition-all duration-200"
                  >
                    Start Sector Practice
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
