import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { HeroComposition } from '../components/HeroComposition';

export function Hero() {
  const scrollToWork = (e) => {
    e.preventDefault();
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#F5F6F0]/10 bg-editorial-grid"
    >
      {/* Subtle architectural radial falloff — restrained, zero neon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-0 h-[460px] w-[460px] rounded-full bg-[#C4F56D]/[0.045] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-0 h-[360px] w-[360px] rounded-full bg-[#777CFF]/[0.035] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-10 lg:pb-24 lg:pt-16">
        {/* Top Registration Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5F6F0]/10 pb-5"
        >
          <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#9CA4AD]">
            <span className="mr-2 text-[#C4F56D]" aria-hidden="true">+</span>
            {PROFILE.identityLine}
          </p>

          <div className="inline-flex items-center gap-2 border border-[#C4F56D]/30 bg-[#0E121A] px-3 py-1 font-mono-tech text-[11px] text-[#F5F6F0]">
            <span className="h-2 w-2 rounded-full bg-[#C4F56D]" aria-hidden="true" />
            <span>{PROFILE.locationChip}</span>
          </div>
        </motion.div>

        {/* Main 12-Col Asymmetric Split */}
        <div className="mt-10 grid grid-cols-12 items-center gap-8 lg:mt-14 lg:gap-12">
          <div className="col-span-12 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 inline-flex items-center gap-2.5 font-display text-sm font-bold uppercase tracking-[0.16em] text-[#C4F56D] sm:text-base"
            >
              <span className="h-[1px] w-6 bg-[#C4F56D]" aria-hidden="true" />
              <span>{PROFILE.name}</span>
            </motion.div>

            <h1 className="font-display text-[clamp(2.45rem,6.1vw,4.85rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em] text-[#F5F6F0]">
              {PROFILE.heroLines.map((line, index) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${index === 2 ? 'text-[#C4F56D]' : ''}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl space-y-2.5"
            >
              <p className="text-base leading-relaxed text-[#F5F6F0]/95 sm:text-lg">
                {PROFILE.intro}
              </p>
              <p className="font-mono-tech text-xs leading-relaxed text-[#9CA4AD]">
                {PROFILE.brandMessage}
              </p>
            </motion.div>

            {/* Primary, Secondary & Contact CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                onClick={scrollToWork}
                className="group inline-flex items-center gap-2.5 bg-[#C4F56D] px-6 py-3.5 font-display text-sm font-bold uppercase tracking-[0.06em] text-[#090B0F] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#d3fa8c] corner-chamfer-sm"
              >
                <span>Explore Projects</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.resume.url}
                download={PROFILE.resume.fileName}
                className="inline-flex items-center gap-2.5 border border-[#F5F6F0]/22 bg-[#0E121A] px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.06em] text-[#F5F6F0] transition-colors duration-200 hover:border-[#C4F56D] hover:text-[#C4F56D]"
              >
                <span>Download Résumé</span>
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#9CA4AD] transition-colors hover:text-[#C4F56D]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right: Interactive Studio Matrix Composition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 lg:col-span-5"
          >
            <HeroComposition />
          </motion.div>
        </div>

        {/* Full-Width Architectural Baseline Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.48 }}
          className="mt-12 flex flex-col justify-between gap-4 border-t border-[#F5F6F0]/10 pt-5 lg:mt-16 lg:flex-row lg:items-center"
        >
          <div className="flex flex-wrap items-center gap-2">
            {PROFILE.roleTags.map((tag, idx) => (
              <span
                key={tag}
                className={`border px-2.5 py-1 font-mono-tech text-[11px] tracking-[0.04em] ${
                  idx === 2
                    ? 'border-[#777CFF]/40 bg-[#777CFF]/10 text-[#AEB2FF]'
                    : 'border-[#F5F6F0]/14 bg-[#0E121A] text-[#F5F6F0]'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#8F98A3]">
            HTML5 · CSS3 · JS · React · Node · Python · Java · SQL · n8n · Make.com · Power BI
          </div>
        </motion.div>
      </div>
    </section>
  );
}
