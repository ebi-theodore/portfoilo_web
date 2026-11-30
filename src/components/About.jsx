import React from 'react';
import { Terminal, BrainCircuit, Code, GraduationCap, Sparkles, CheckCircle2, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

export default function About() {
  const { personal } = portfolioData;

  const cards = [
    {
      icon: GraduationCap,
      title: "Academic Background",
      tag: "Education Journey",
      content:
        "Completed a Diploma in Computer Engineering at Central Polytechnic College with an 8.40 CGPA. Currently pursuing my Bachelor of Engineering (B.E.) in Computer Science and Engineering at Easwari Engineering College (SRM Group) to expand my foundational and systems knowledge.",
      color: "from-cyan-500/10 to-blue-500/5",
      borderColor: "border-cyan-500/30",
      iconColor: "text-cyan-400"
    },
    {
      icon: BrainCircuit,
      title: "AI Integration & Practical Logic",
      tag: "Focus & Specialty",
      content:
        "Passionate about applying modern Artificial Intelligence practically—from building AI assistants utilizing Python and the Google Gemini API to prompt engineering and generative workflows. I aim to create smart applications that actually eliminate manual cognitive load.",
      color: "from-purple-500/10 to-indigo-500/5",
      borderColor: "border-purple-500/30",
      iconColor: "text-purple-400"
    },
    {
      icon: Code,
      title: "Full-Stack & Desktop Engineering",
      tag: "Engineering Mindset",
      content:
        "Believer in clean code, algorithmic efficiency, and user-centric interfaces. My projects span Java 17 / JavaFX desktop software with multi-factor mathematical models to responsive web applications with Tailwind CSS and Python data processing tools.",
      color: "from-emerald-500/10 to-teal-500/5",
      borderColor: "border-emerald-500/30",
      iconColor: "text-emerald-400"
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with ScrollReveal */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs mb-3">
              <Terminal className="w-3.5 h-3.5" />
              01 // About Me
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Engineering With <span className="text-gradient-cyan">Purpose</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-slate-300">
              A second-year computer science engineering student combining practical front-end design with algorithmic intelligence.
            </p>
          </div>
        </ScrollReveal>

        {/* Narrative & Highlighting Cards with Staggered ScrollReveal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <ScrollReveal
                key={idx}
                animation="fade-up"
                delay={idx * 150}
                className="h-full"
              >
                <div
                  className={`h-full relative glass-panel rounded-2xl p-6 sm:p-8 border ${card.borderColor} bg-gradient-to-b ${card.color} glass-panel-hover flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`p-3 rounded-xl bg-white/[0.05] border border-white/10 ${card.iconColor}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.04] text-slate-400 border border-white/10">
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                      {card.title}
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {card.content}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2 text-xs font-mono text-cyan-400/80">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Driven by real-world problem solving</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Highlight Stats Strip with ScrollReveal */}
        <ScrollReveal animation="fade-up" delay={250}>
          <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {personal.highlights.map((h, i) => (
              <div key={i} className="flex flex-col border-l-2 border-cyan-500/40 pl-4">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">
                  {h.label}
                </span>
                <span className="text-lg sm:text-xl font-bold text-white">
                  {h.value}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
