import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: 'Do I need to turn on my camera for mock interviews?',
    answer:
      'No, camera feeds are optional. You can practice with voice-only modes if you prefer, though enabling the camera placeholder helps evaluate posture and conversational cues.',
  },
  {
    question: 'Is my resume kept secure and private?',
    answer:
      'Absolutely. We prioritize candidate security. Your resume is parsed locally to generate custom questions, is never sold to third parties, and can be deleted from your history instantly.',
  },
  {
    question: 'How long does a mock interview session take?',
    answer:
      'Sessions are highly flexible. A typical mock interview consists of 5 to 7 targeted questions, taking between 10 to 15 minutes, with instant diagnostics provided immediately after.',
  },
  {
    question: 'What disciplines and sectors are covered?',
    answer:
      'We support Frontend, Backend, Fullstack, and Product Management sectors. We are expanding to support Mobile development, Data Engineering, and HR/Behavioral tracks soon.',
  },
  {
    question: 'Can college students and freshers use this for internships?',
    answer:
      'Yes, this platform is specifically tailored for Students, Freshers, and Working Professionals. You can choose junior difficulty settings to practice foundational coding concepts and placement mock tracks.',
  },
];

const AccordionItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-white/[0.04] py-4.5 first:pt-0 last:border-0 last:pb-0">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-2 font-bold text-white hover:text-brand-secondary transition-colors duration-200 cursor-pointer"
      >
        <span className="text-xs sm:text-sm md:text-base flex gap-3 items-center">
          <HelpCircle className="w-4 h-4 text-brand-secondary/70 flex-shrink-0" />
          {question}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-neutral-400 transition-transform duration-300 flex-shrink-0 ${
            isOpen ? 'transform rotate-180 text-white' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="overflow-hidden"
          >
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed pl-7 pt-2 pb-4 max-w-2xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-24 md:py-32 border-b border-white/[0.04] scroll-mt-16 bg-white/[0.01]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto flex flex-col gap-3 mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Common Questions
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Find answers to standard platform and security questions.
          </p>
        </div>

        <div className="glass-panel rounded-2xl border border-white/[0.04] p-6 md:p-8 max-w-3xl mx-auto bg-[#0E1322]/40 shadow-xl shadow-black/20">
          <div className="flex flex-col">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => handleToggle(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
