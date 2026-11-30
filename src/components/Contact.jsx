import React, { useState } from 'react';
import {
  Terminal,
  Mail,
  MapPin,
  Copy,
  Check,
  Sparkles,
  MessageSquare,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';
import { GmailIcon } from './Icons';
import ScrollReveal from './ScrollReveal';

export default function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const email = personal.communication?.email || personal.social?.email || 'gebitheodore10a@gmail.com';
  const communication = personal.communication || {
    email,
    location: personal.location || 'Chennai, India',
    availability: 'Open to Full-Time Roles, AI Projects & Internships',
    responseTime: 'Typically replies within 24 hours',
    quickTopics: [
      { label: 'Software Engineering Role', subject: 'Opportunity: Software Engineering Role' },
      { label: 'AI & Full-Stack Project', subject: 'Project Collaboration: AI / Full-Stack' },
      { label: 'Internship Inquiry', subject: 'Inquiry: Internship Opportunity' },
      { label: 'Say Hello / Quick Chat', subject: 'Connecting from Portfolio: Hello Ebi!' }
    ]
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#06b6d4', '#a855f7', '#38bdf8', '#10b981']
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleQuickTopic = (subject) => {
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('Hi Ebi,\n\nI explored your portfolio and would like to discuss:\n\n')}`;
    window.location.href = mailtoUrl;
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent('Opportunity / Project Collaboration')}`;
  const defaultMailtoUrl = `mailto:${email}?subject=${encodeURIComponent('Opportunity / Project Collaboration')}`;

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#02050f]/80">
      {/* Ambient background glows */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs mb-3">
              <Terminal className="w-3.5 h-3.5" />
              06 // Let's Connect
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Communicate <span className="text-gradient-cyan">Directly</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-slate-300">
              Open for software engineering opportunities, AI projects, research initiatives, and internships.
            </p>
          </div>
        </ScrollReveal>

        {/* Centered Card */}
        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <ScrollReveal animation="fade-up" delay={150}>
              <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 space-y-6 shadow-xl">

                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-tight">Communicate Directly</h3>
                      <p className="text-xs text-slate-400 font-mono">Immediate Channels &amp; Inquiries</p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Whether you have an inquiry about one of my projects, are interested in working together, or want to discuss AI integration and software development, feel free to reach out.
                </p>

                {/* Primary Email Card */}
                <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-cyan-950/20 via-slate-900/60 to-indigo-950/20 border border-cyan-500/20 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                      <Mail className="w-4 h-4 text-cyan-400" />
                      <span>PRIMARY EMAIL</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.05] text-slate-400 border border-white/5">
                      Fastest Reply
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-black/40 border border-white/10 flex items-center justify-between gap-3">
                    <a
                      href={defaultMailtoUrl}
                      className="text-xs sm:text-sm font-mono text-cyan-200 hover:text-white truncate transition-colors"
                      title="Send email"
                    >
                      {email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="p-1.5 rounded-md bg-white/[0.06] hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 border border-white/10 transition-all flex items-center gap-1.5 text-xs font-mono shrink-0"
                      title="Copy email to clipboard"
                      aria-label="Copy email"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-[11px] text-emerald-400 font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span className="text-[11px] hidden sm:inline">Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Primary Email Actions */}
                  <div className="grid grid-cols-1 gap-2.5 pt-1">
                 

                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-all duration-200"
                    >
                      <GmailIcon className="w-3.5 h-3.5 text-red-400" />
                      <span>Gmail Web</span>
                    </a>
                  </div>
                </div>

                {/* Quick Topic Starters */}
                {communication.quickTopics && communication.quickTopics.length > 0 && (
                  <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        Quick Starter Topics
                      </span>
                      <span className="text-[10px] font-mono text-cyan-400/80">Click to compose</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {communication.quickTopics.map((topic, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleQuickTopic(topic.subject)}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono text-slate-300 hover:text-white bg-white/[0.03] hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 transition-all duration-200 text-left flex items-center gap-1.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          <span>{topic.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Location */}
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.07] text-xs font-mono">
                  <div className="flex items-start gap-2.5 text-slate-300">
                    <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase">Base Location</span>
                      <span className="text-white">{communication.location}</span>
                    </div>
                  </div>
                </div>

              </div>
            </ScrollReveal>
          </div>
        </div>

      </div>
    </section>
  );
}
