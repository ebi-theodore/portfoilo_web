import React, { useState } from 'react';
import { Terminal, Award, ExternalLink, Eye, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import CertificateModal from './CertificateModal';
import ScrollReveal from './ScrollReveal';

export default function Certifications() {
  const { certifications } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);

  const categories = ['All', 'AI & GenAI', 'Programming & Web', 'Competitions & Honors', 'IoT & Systems'];

  const filteredCerts =
    activeCategory === 'All'
      ? certifications
      : certifications.filter((c) => c.category === activeCategory);

  const getCategoryCount = (cat) => {
    if (cat === 'All') return certifications.length;
    return certifications.filter((c) => c.category === cat).length;
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with ScrollReveal */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-xs mb-3">
              <Terminal className="w-3.5 h-3.5" />
              05 // Verified Credentials
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Certifications & <span className="text-gradient-purple">Honors</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-slate-300">
              A verified repertoire of 28 official credentials from Harvard University, Stanford, Google for Education, Anna University, IIT Bombay, Microsoft, and industry leaders.
            </p>

            {/* Filter Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {cat} ({getCategoryCount(cat)})
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Certifications Grid (All 28 cards) with Staggered ScrollReveal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert, idx) => (
            <ScrollReveal
              key={cert.id}
              animation="fade-up"
              delay={(idx % 6) * 80}
              className="h-full"
            >
              <div className="h-full glass-panel rounded-2xl p-5 border border-white/10 hover:border-purple-500/40 transition-all duration-300 flex flex-col justify-between group shadow-lg">
                <div>
                  {/* Header Tag & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20">
                      {cert.badge}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {cert.category}
                    </span>
                  </div>

                  {/* Thumbnail Image (Physical certificate or Brand Badge) */}
                  {cert.image && (
                    <div
                      onClick={() => setSelectedCert(cert)}
                      className="relative w-full h-40 rounded-xl overflow-hidden border border-white/10 mb-4 bg-slate-950/80 cursor-pointer group/img"
                    >
                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate issued by ${cert.issuer}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center opacity-90 group-hover/img:opacity-100 group-hover/img:scale-105 transition-all duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover/img:bg-black/10 flex items-center justify-center transition-colors">
                        <span className="opacity-0 group-hover/img:opacity-100 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/90 text-cyan-300 text-xs font-mono border border-cyan-500/30 shadow-lg transition-opacity">
                          <Eye className="w-3.5 h-3.5" />
                          View Certificate
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Title & Issuer */}
                  <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-2">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono text-cyan-300 mt-1 mb-4">
                    {cert.issuer}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>

                  <div className="flex items-center gap-2">
                    {cert.image && (
                      <button
                        onClick={() => setSelectedCert(cert)}
                        className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-slate-300 hover:text-white border border-white/10 text-xs"
                        title="Preview Certificate"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-white bg-purple-600/80 hover:bg-purple-500 border border-purple-400/30 transition-colors"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Modal Lightbox */}
      {selectedCert && (
        <CertificateModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  );
}
