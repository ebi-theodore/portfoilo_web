import React from 'react';
import { ArrowUp, Mail, Terminal, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import ScrollReveal from './ScrollReveal';

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#01040a] border-t border-white/[0.08] py-12 text-slate-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade-up" duration={500}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Brand Info */}
            <div className="flex flex-col items-center md:items-start gap-1">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                {personal.name}
              </div>
              <p className="text-slate-400 text-[11px]">
                Computer Science & Engineering · Easwari Engineering College
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] hover:text-cyan-300 border border-white/5 transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] hover:text-cyan-300 border border-white/5 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personal.social.email}`}
                className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] hover:text-cyan-300 border border-white/5 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>

              {/* Back to top button */}
              <button
                onClick={scrollToTop}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all hover:-translate-y-0.5 ml-2"
                aria-label="Scroll back to top"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span className="text-[11px]">Top</span>
              </button>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
            <p>© {new Date().getFullYear()} Ebi Theodore G. All rights reserved.</p>
            {/* <p className="flex items-center gap-1 text-slate-400">
              Crafted with React & Tailwind CSS
            </p> */}
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
