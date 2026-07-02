import { Cpu, Github, Twitter, Linkedin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const footerLinks = [
    {
      title: 'Platform',
      links: [
        { name: 'Mock Simulator', href: '#features' },
        { name: 'Sectors & Tracks', href: '#domains' },
        { name: 'Feedback Reports', href: '#how-it-works' },
        { name: 'Who It For', href: '#who-is-it-for' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '/docs' },
        { name: 'System Specs', href: '/docs' },
        { name: 'Platform Status', href: '#' },
        { name: 'Release Notes', href: '#' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Contact support', href: '#' },
        { name: 'Privacy & Terms', href: '#' },
      ],
    },
  ];

  return (
    <footer className="w-full bg-[#050811] border-t border-white/[0.04] pt-20 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12 md:gap-16">
        {/* Main top grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Logo & description column */}
          <div className="md:col-span-5 flex flex-col gap-5 items-start">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="gradient-brand p-1.5 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-[1.03] transition-transform duration-300">
                <Cpu className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-bold text-base tracking-tight text-white/90">
                INTERVIU <span className="text-brand-secondary">AI</span>
              </span>
            </Link>
            <p className="text-xs text-neutral-450 leading-relaxed max-w-sm">
              Practice mock interviews, analyze visual soundwaves, map
              confidence ratings, and master target placement rounds. Build
              muscle memory and land your dream job.
            </p>
            <div className="flex gap-4 text-neutral-500">
              <a
                href="#"
                className="hover:text-white transition-colors duration-150"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors duration-150"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors duration-150"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links navigation columns */}
          <div className="md:col-span-4 grid grid-cols-3 gap-4 w-full">
            {footerLinks.map((section) => (
              <div key={section.title} className="flex flex-col gap-3.5">
                <h4 className="text-[10px] font-bold text-white uppercase tracking-wider">
                  {section.title}
                </h4>
                <ul className="flex flex-col gap-2.5 text-xs text-neutral-450">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="hover:text-white transition-colors duration-150"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter signup column */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-wider">
              Stay Updated
            </h4>
            <p className="text-xs text-neutral-450 leading-relaxed">
              Receive updates on platform additions, new sector tracks, and
              career guidance releases.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email address"
                className="bg-white/[0.02] border border-white/[0.06] hover:border-white/10 focus:border-brand-secondary/40 rounded-lg px-3.5 py-2 text-xs text-white placeholder-neutral-500 outline-none flex-1 transition-all duration-200"
              />
              <button className="gradient-brand text-white p-2 rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-md flex items-center justify-center cursor-pointer flex-shrink-0">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-neutral-500">
          <span>
            © {new Date().getFullYear()} Interviu AI. All rights reserved.
            Platform optimized for modern candidates.
          </span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
