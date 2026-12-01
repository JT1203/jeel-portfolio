import React from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/profile';

export function Journey() {
  return (
    <section id="journey" className="border-b border-[#F5F6F0]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          {/* Left sticky intro */}
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
                03 / Journey
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F6F0] sm:text-5xl">
                Experience &amp; Education
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9CA4AD]">
                A transparent timeline separating academic study, commercial internship work, and independent studio delivery.
              </p>
            </div>
          </div>

          {/* Right Vertical Editorial Timeline */}
          <div className="col-span-12 lg:col-span-8">
            <div className="relative border-l border-[#F5F6F0]/14 pl-6 sm:pl-8">
              {PROFILE.journey.map((item, idx) => {
                const isInternship = item.kind === 'Industry Internship';
                return (
                  <motion.div
                    key={item.org}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative grid grid-cols-12 gap-4 py-7 sm:gap-6 ${
                      idx < PROFILE.journey.length - 1 ? 'border-b border-[#F5F6F0]/10' : ''
                    }`}
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[29px] top-8 h-2.5 w-2.5 border border-[#090B0F] sm:-left-[37px] ${
                        isInternship ? 'bg-[#777CFF]' : 'bg-[#C4F56D]'
                      }`}
                    />

                    <div className="col-span-12 sm:col-span-4">
                      <div className="font-mono-tech text-xs font-medium text-[#C4F56D]">
                        {item.period}
                      </div>
                      <div className="mt-2 inline-block border border-[#F5F6F0]/14 bg-[#0E121A] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#9CA4AD]">
                        {item.kind}
                      </div>
                    </div>

                    <div className="col-span-12 sm:col-span-8">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-[#F5F6F0]">
                          {item.org}
                        </h3>
                        <span className="font-mono-tech text-[11px] text-[#8F98A3]">
                          {item.status}
                        </span>
                      </div>
                      <div className="mt-1 font-mono-tech text-xs text-[#F5F6F0]/85">
                        {item.role}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#9CA4AD]">
                        {item.summary}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Currently Exploring Strip */}
            <div className="mt-8 border border-[#F5F6F0]/12 p-5 surface-milled sm:p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#AEB2FF]">
                  Currently Focused On
                </span>
                <span className="font-mono-tech text-[11px] text-[#8F98A3]">
                  2026 · Active
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F5F6F0]/90">
                {PROFILE.currentlyExploring}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
