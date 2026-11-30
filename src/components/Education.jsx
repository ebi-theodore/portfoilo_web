import React from 'react';
import { Terminal, GraduationCap, Calendar, Award, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#020614]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with ScrollReveal */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs mb-3">
              <Terminal className="w-3.5 h-3.5" />
              04 // Academic Journey
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Education & <span className="text-gradient-cyan">Foundations</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-slate-300">
              A progression from hands-on diploma systems engineering to higher computer science degree coursework.
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline Structure with ScrollReveal */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline spine */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500 to-transparent opacity-30" />

          <div className="space-y-12">
            {education.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline center node */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#030712] border-2 border-cyan-400 items-center justify-center shadow-lg shadow-cyan-500/30 z-10">
                    <GraduationCap className="w-5 h-5 text-cyan-400" />
                  </div>

                  {/* Card Content with directional slide */}
                  <div className="w-full md:w-[46%]">
                    <ScrollReveal
                      animation={isEven ? 'fade-left' : 'fade-right'}
                      delay={index * 150}
                    >
                      <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 group shadow-xl">
                        {/* Header Badge */}
                        <div className="flex items-center justify-between mb-4">
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                            <Calendar className="w-3 h-3" />
                            {item.period}
                          </span>

                          {item.current ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                              Currently Pursuing
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-400">
                              <Award className="w-3.5 h-3.5" />
                              Grade: {item.grade}
                            </span>
                          )}
                        </div>

                        {/* Institution & Degree */}
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {item.institution}
                        </h3>
                        <p className="text-sm font-semibold text-gradient-dual mt-1 mb-4">
                          {item.degree} — {item.field}
                        </p>

                        {/* Description */}
                        <p className="text-sm text-slate-300 leading-relaxed mb-6">
                          {item.description}
                        </p>

                        {/* Highlights */}
                        <div className="space-y-2 pt-4 border-t border-white/[0.08]">
                          {item.highlights.map((point, pIdx) => (
                            <div key={pIdx} className="flex items-start gap-2 text-xs text-slate-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
