import React, { useState } from 'react';
import { Terminal, ExternalLink, Sparkles, Layers, Cpu, Code2, Check, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import ScrollReveal from './ScrollReveal';

export default function Projects() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Desktop & Algorithms', 'Python & Data', 'Web Applications'];

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with ScrollReveal */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs mb-3">
              <Terminal className="w-3.5 h-3.5" />
              03 // Featured Projects
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Proof of <span className="text-gradient-cyan">Execution</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-slate-300">
              Intelligent desktop algorithms, data handling CLI tools, and modern web platforms built with real code.
            </p>

            {/* Filter Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                    filter === cat
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Project Cards Grid with Staggered ScrollReveal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              animation="fade-up"
              delay={idx * 150}
              className="h-full"
            >
              <div className="h-full glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between group shadow-xl">
                {/* Preview Graphic / Screenshot */}
                <div className="relative w-full h-64 sm:h-72 bg-gradient-to-br from-[#070b18] via-[#0d142b] to-[#121b38] border-b border-white/[0.08] overflow-hidden flex items-center justify-center p-4">
                  {project.image ? (
                    <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/10 shadow-2xl group-hover:scale-105 transition-transform duration-500">
                      <img
                        src={project.image}
                        alt={`${project.title} - ${project.subtitle}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090d1f] via-transparent to-transparent opacity-60" />
                    </div>
                  ) : project.customPreview === 'cli-tracker' ? (
                    // Custom Terminal Graphic
                    <div className="w-full h-full rounded-xl bg-slate-950 border border-cyan-500/30 p-4 font-mono text-xs flex flex-col justify-between shadow-2xl group-hover:scale-105 transition-transform duration-500">
                      <div className="flex items-center justify-between pb-2 border-b border-white/10 text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                          <span className="ml-2 text-[11px] text-cyan-300">expense_tracker.py</span>
                        </div>
                        <span className="text-[10px] text-slate-400">Python 3 · Matplotlib</span>
                      </div>

                      <div className="space-y-1 text-slate-300 text-[11px] overflow-hidden my-auto py-1">
                        <p className="text-emerald-400">$ python tracker.py --summary --chart</p>
                        <p className="text-slate-400">Loading CSV database [expenses.csv] ... OK</p>
                        <div className="p-2 rounded bg-white/[0.03] border border-white/5 my-1 text-[10px]">
                          <p className="text-cyan-300">| ID       | Category | Amount | Visual % |</p>
                          <p>| 8f9a2e   | Food     | $24.50 | ■■■■□□□□ |</p>
                          <p>| b1c4d9   | Books    | $45.00 | ■■■■■■■□ |</p>
                        </div>
                        <p className="text-purple-300">Generated: spending_distribution_pie_chart.png</p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400">
                        <span>Status: CSV Synchronized</span>
                        <span className="text-emerald-400">100% Deterministic</span>
                      </div>
                    </div>
                  ) : (
                    // Custom FastLearn Graphic
                    <div className="w-full h-full rounded-xl bg-gradient-to-br from-indigo-950/80 to-slate-950 border border-indigo-500/30 p-5 flex flex-col justify-between shadow-2xl group-hover:scale-105 transition-transform duration-500">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-cyan-400" />
                          FastLearn Platform
                        </span>
                        <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[10px]">
                          Tailwind CSS · JS
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 my-auto">
                        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10">
                          <span className="text-[10px] font-mono text-cyan-400">Module 01</span>
                          <h4 className="text-xs font-bold text-white mt-0.5">Generative AI</h4>
                          <p className="text-[10px] text-slate-400">LLM & Prompt Eng.</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10">
                          <span className="text-[10px] font-mono text-purple-400">Module 02</span>
                          <h4 className="text-xs font-bold text-white mt-0.5">Web Development</h4>
                          <p className="text-[10px] text-slate-400">Modern Front-End</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-white/10">
                        <span className="text-slate-300">Dark / Light Mode Supported</span>
                        <span className="text-indigo-400">Live on GitHub Pages</span>
                      </div>
                    </div>
                  )}

                  {/* Category Pill Tag */}
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-xs font-mono text-cyan-300 shadow-lg">
                    {project.category}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Title & Subtitle */}
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400/90 mt-1 mb-4">
                      {project.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-slate-300 leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Key Highlights */}
                    <div className="space-y-2 mb-6">
                      {project.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions: GitHub & Live Demo */}
                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-cyan-400/40 transition-all"
                      >
                        <GithubIcon className="w-4 h-4 text-slate-300" />
                        <span>Source Code</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 border border-cyan-300/30 shadow-md shadow-cyan-500/20 transition-all hover:scale-105"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-[11px] font-mono text-slate-400">
                        Production System
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
