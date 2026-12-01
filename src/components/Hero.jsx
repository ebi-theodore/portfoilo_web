import React from 'react';
import { ArrowDown, ArrowUpRight, Mail, Sparkles, Terminal, Code2, Cpu, ShieldCheck, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import ScrollReveal from './ScrollReveal';

export default function Hero() {
  const { personal } = portfolioData;

  const handleScrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen pt-32 sm:pt-36 pb-20 flex items-center justify-center overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Cyber Grid background overlay */}
      <div className="absolute inset-0 bg-cyber-grid opacity-25 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Bio, Actions with ScrollReveal */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            {/* Academic Status Badge */}
            <ScrollReveal animation="fade-down" delay={100}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md shadow-lg shadow-cyan-950/20 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-medium text-cyan-300">
                  {personal.statusBadge}
                </span>
              </div>
            </ScrollReveal>

            {/* Main Greeting & Name */}
            <ScrollReveal animation="fade-up" delay={150}>
              <div className="space-y-2 mb-4">
                <p className="text-sm sm:text-base font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                  Hello World, I am
                </p>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                  Ebi Theodore <span className="text-gradient-cyan">G</span>
                </h1>
              </div>
            </ScrollReveal>

            {/* Dynamic Headline */}
            <ScrollReveal animation="fade-up" delay={250}>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-200 mb-6 leading-snug">
                Building <span className="text-gradient-purple">Intelligent Full-Stack Systems</span> & Modern Web Experiences.
              </h2>
            </ScrollReveal>

            {/* Authentic Bio */}
            <ScrollReveal animation="fade-up" delay={350}>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed mb-8">
                {personal.bio[0]}
              </p>
            </ScrollReveal>

            {/* Call To Action Buttons */}
            <ScrollReveal animation="fade-up" delay={450}>
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
                <button
                  type="button"
                  onClick={() => handleScrollTo('#projects')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 border border-cyan-300/40 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Sparkles className="w-4 h-4 text-cyan-100" />
                  <span>Explore My Work</span>
                  <ArrowDown className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleScrollTo('#contact')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-sm text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-500/40 backdrop-blur-md shadow-lg transition-all duration-300"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>Contact Me</span>
                </button>
              </div>
            </ScrollReveal>

            {/* Social & Profile Pill links */}
            <ScrollReveal animation="fade-up" delay={550}>
              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.08] w-full">
                <span className="text-xs font-mono text-slate-400 mr-2">Profiles:</span>
                
                <a
                  href={personal.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300 transition-all"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>

                <a
                  href={personal.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300 transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>

                <a
                  href={`mailto:${personal.social.email}`}
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300 transition-all"
                  aria-label="Email Me"
                >
                  <Mail className="w-4 h-4" />
                </a>

                <div className="ml-auto hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  {personal.institution}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Prominent High-Resolution Profile Showcase with ScrollReveal */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative w-full">
            <ScrollReveal animation="fade-left" delay={200} duration={800}>
              <div className="relative w-full max-w-[360px] sm:max-w-[420px] group">
                {/* Glowing ambient halo */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 rounded-3xl blur-2xl opacity-60 group-hover:opacity-85 transition-opacity duration-500" />
                
                {/* Card Body */}
                <div className="relative rounded-3xl bg-[#090d1f] border-2 border-cyan-400/40 p-4 sm:p-5 shadow-2xl backdrop-blur-2xl overflow-hidden">
                  
                  {/* Header HUD Bar */}
                  <div className="flex items-center justify-between pb-3 px-1 border-b border-white/[0.08] text-[11px] font-mono">
                    <div className="flex items-center gap-1.5 text-cyan-300">
                      {/* <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>OFFICIAL PROFILE // ET-DEV</span> */}
                    </div>
                    <span className="text-slate-400">CHENNAI · IN</span>
                  </div>

                  {/* LARGE High-Resolution Image Container */}
                  <div className="relative mt-3 w-full h-[400px] sm:h-[460px] md:h-[490px] rounded-2xl overflow-hidden border border-white/10 bg-slate-950">
                    <img
                      src={personal.profileImage}
                      alt="Ebi Theodore G - AI Full-Stack Developer Portrait"
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Subtle gradient vignette at bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090d1f] via-transparent to-transparent opacity-80" />

                    {/* Floating Verification Badges over image */}
                    {/* <div className="absolute top-3 right-3 px-3.5 py-1.5 rounded-full bg-black/65 border border-emerald-400/60 backdrop-blur-md text-[11px] font-mono text-emerald-300 flex items-center gap-1.5 shadow-xl">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Open to Work</span>
                    </div> */}

                    {/* Bottom Info Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-slate-950/85 border border-white/10 backdrop-blur-md shadow-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-base font-bold text-white">
                            {personal.name}
                          </h3>
                          <p className="text-xs font-mono text-cyan-300">
                            B.E. Computer Science & Eng.
                          </p>
                        </div>
                        {/* <span className="px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono text-xs font-bold">
                          8.40 CGPA
                        </span> */}
                      </div>
                    </div>
                  </div>

                  {/* Footer HUD Stat Chips */}
                  <div className="mt-3.5 pt-2 grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <div className="px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center gap-2 text-slate-300">
                      <Award className="w-3.5 h-3.5 text-purple-400" />
                      <span>28 Certificates</span>
                    </div>
                    <div className="px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center gap-2 text-slate-300">
                      <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                      <span>AI Full-Stack</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>

      {/* Floating Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
        <button
          onClick={() => handleScrollTo('#about')}
          className="p-2 rounded-full border border-white/10 hover:border-cyan-400/40 text-slate-400 hover:text-cyan-300 transition-colors animate-bounce"
          aria-label="Scroll to about section"
        >
          <ArrowDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
