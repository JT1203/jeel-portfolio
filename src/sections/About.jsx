import React from 'react';
import { ArrowDownToLine, ArrowUpRight, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function About() {
  return (
    <section id="about" className="border-b border-[#F5F6F0]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-12 items-start gap-8 lg:gap-12">
          {/* Left Editorial Identity Frame (No AI likeness / fake headshot) */}
          <div className="col-span-12 lg:col-span-5">
            <div className="border border-[#F5F6F0]/12 bg-[#10141C] p-6 sm:p-8 corner-chamfer">
              <div className="flex items-center justify-between border-b border-[#F5F6F0]/10 pb-4">
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
                  04 / Personal Note
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#9CA4AD]">
                  <MapPin className="h-3.5 w-3.5 text-[#C4F56D]" aria-hidden="true" />
                  {PROFILE.locationShort}
                </span>
              </div>

              <div className="my-8 flex items-end justify-between">
                <div>
                  <div className="font-display text-6xl font-bold tracking-tighter text-[#F5F6F0] sm:text-7xl">
                    JT<span className="text-[#C4F56D]">.</span>
                  </div>
                  <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#9CA4AD]">
                    Jeel Talsaniya · BCA (2024–2027)
                  </p>
                </div>
                <div className="text-right font-mono-tech text-[11px] leading-relaxed text-[#8F98A3]">
                  <div>Rajkot · GJ</div>
                  <div>Open: Ahmedabad</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-[#F5F6F0]/10 pt-5">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#8F98A3]">
                    Primary Focus
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#F5F6F0]">
                    Full-Stack &amp; AI Flows
                  </div>
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#8F98A3]">
                    Target Roles
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#F5F6F0]">
                    SDE · Data · AI Auto
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative & Profile Links */}
          <div className="col-span-12 lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F6F0] sm:text-4xl">
              Practical web products, automation workflows &amp; structured data systems.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#9CA4AD]">
              {PROFILE.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            {/* CTAs: LinkedIn, GitHub, and Résumé */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#F5F6F0]/10 pt-6">
              <a
                href={PROFILE.resume.url}
                download={PROFILE.resume.fileName}
                className="inline-flex items-center gap-2 bg-[#C4F56D] px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.08em] text-[#090B0F] transition-colors hover:bg-[#d3fa8c]"
              >
                <span>Download Résumé</span>
                <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {PROFILE.socials
                .filter((s) => s.id === 'linkedin' || s.id === 'github')
                .map((social) =>
                  social.href ? (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 border border-[#F5F6F0]/20 bg-[#10141C] px-4 py-3 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#F5F6F0] transition-colors hover:border-[#C4F56D] hover:text-[#C4F56D]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      key={social.id}
                      title="Profile URL pending launch update in src/data/profile.js"
                      className="inline-flex items-center gap-2 border border-dashed border-[#F5F6F0]/18 bg-[#10141C]/60 px-4 py-3 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#8F98A3]"
                    >
                      <span>{social.label}</span>
                      <span className="text-[10px]">({social.status})</span>
                    </span>
                  )
                )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
