import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [topic, setTopic] = useState('Full-Stack / Internship Role');
  const [notes, setNotes] = useState('');

  const verifiedEmail = PROFILE.contact.email?.trim();

  const handleCopyEmail = async () => {
    if (!verifiedEmail) return;
    try {
      await navigator.clipboard.writeText(verifiedEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyBrief = async (e) => {
    e.preventDefault();
    const formattedBrief = [
      `To: ${PROFILE.name}`,
      `From: ${senderName.trim() || 'Prospective Collaborator / Recruiter'}`,
      `Topic: ${topic}`,
      `Message: ${notes.trim() || 'Interested in connecting regarding an opportunity or project.'}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  return (
    <section id="contact" className="pt-16 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
          05 / Finale &amp; Contact
        </div>

        <h2 className="mt-4 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,5.25rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#F5F6F0]">
          {PROFILE.contact.headline}
        </h2>

        <div className="mt-10 grid grid-cols-12 gap-8 border-t border-[#F5F6F0]/12 pt-10 lg:gap-12">
          {/* Direct Email & Verified Links */}
          <div className="col-span-12 lg:col-span-6">
            <p className="max-w-lg text-base leading-relaxed text-[#9CA4AD]">
              {PROFILE.contact.availabilityNote}
            </p>

            {/* Email Block */}
            <div className="mt-7 border border-[#F5F6F0]/12 bg-[#10141C] p-5 sm:p-6">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6C7582]">
                Direct Email
              </div>

              {verifiedEmail ? (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${verifiedEmail}`}
                    className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-[#F5F6F0] underline decoration-[#C4F56D]/60 underline-offset-4 transition-colors hover:text-[#C4F56D] sm:text-2xl"
                  >
                    <Mail className="h-5 w-5 text-[#C4F56D]" aria-hidden="true" />
                    <span>{verifiedEmail}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 border border-[#F5F6F0]/20 bg-[#090B0F] px-3.5 py-2 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#F5F6F0] transition-colors hover:border-[#C4F56D] hover:text-[#C4F56D]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#C4F56D]" aria-hidden="true" />
                        <span className="text-[#C4F56D]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="mt-3 space-y-2">
                  <div className="font-display text-lg font-semibold text-[#F5F6F0]">
                    Professional email pending confirmation
                  </div>
                  <p className="font-mono-tech text-xs leading-relaxed text-[#9CA4AD]">
                    Pre-launch safeguard: no placeholder email is shown. Set{' '}
                    <code className="text-[#C4F56D]">PROFILE.contact.email</code> in{' '}
                    <code className="text-[#F5F6F0]">src/data/profile.js</code> to activate one-click mailto and copy-email actions.
                  </p>
                </div>
              )}
            </div>

            {/* Social & Studio Links */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PROFILE.socials.map((social) =>
                social.href ? (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between border border-[#F5F6F0]/14 bg-[#10141C] px-4 py-3.5 transition-colors hover:border-[#C4F56D]"
                  >
                    <span className="font-display text-sm font-semibold text-[#F5F6F0] group-hover:text-[#C4F56D]">
                      {social.label}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#9CA4AD] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C4F56D]"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <div
                    key={social.id}
                    className="flex items-center justify-between border border-dashed border-[#F5F6F0]/14 bg-[#10141C]/50 px-4 py-3.5"
                  >
                    <span className="font-display text-sm font-medium text-[#9CA4AD]">
                      {social.label}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#6C7582]">
                      {social.status}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Honest Inquiry Brief Composer (Copies formatted brief—never fakes sending) */}
          <div className="col-span-12 lg:col-span-6">
            <form
              onSubmit={handleCopyBrief}
              className="border border-[#F5F6F0]/12 bg-[#10141C] p-5 sm:p-6 corner-chamfer"
            >
              <div className="flex items-center justify-between border-b border-[#F5F6F0]/10 pb-3">
                <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F5F6F0]">
                  Quick Intro Brief Builder
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#9CA4AD]">
                  Copies to clipboard
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#9CA4AD]"
                  >
                    Your Name / Team
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Priya · Engineering Recruiter"
                    className="mt-1.5 w-full border border-[#F5F6F0]/15 bg-[#090B0F] px-3.5 py-2.5 text-sm text-[#F5F6F0] placeholder:text-[#6C7582] focus:border-[#C4F56D] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-topic"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#9CA4AD]"
                  >
                    Topic
                  </label>
                  <select
                    id="brief-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full border border-[#F5F6F0]/15 bg-[#090B0F] px-3.5 py-2.5 text-sm text-[#F5F6F0] focus:border-[#C4F56D] focus:outline-none"
                  >
                    <option value="Full-Stack / Internship Role">Full-Stack / Internship Role</option>
                    <option value="AI Automation / Workflow Build">AI Automation / Workflow Build</option>
                    <option value="Data & Operational Dashboard">Data &amp; Operational Dashboard</option>
                    <option value="Client Website / Business System">Client Website / Business System</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-notes"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#9CA4AD]"
                  >
                    Project or Role Notes
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share role scope, timeline, or problem statement..."
                    className="mt-1.5 w-full border border-[#F5F6F0]/15 bg-[#090B0F] px-3.5 py-2.5 text-sm text-[#F5F6F0] placeholder:text-[#6C7582] focus:border-[#C4F56D] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#C4F56D] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-[#090B0F] transition-colors hover:bg-[#d3fa8c]"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Brief Copied to Clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Formatted Brief</span>
                      </>
                    )}
                  </button>

                  {verifiedEmail && (
                    <a
                      href={`mailto:${verifiedEmail}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(notes)}`}
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#C4F56D] hover:underline"
                    >
                      <span>Open in Mail App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#F5F6F0]/10 py-8 sm:flex-row sm:items-center">
          <div className="font-mono-tech text-xs text-[#9CA4AD]">
            © 2026 <span className="text-[#F5F6F0]">Jeel Talsaniya</span> · Rajkot, Gujarat
          </div>
          <div className="font-mono-tech text-xs text-[#6C7582]">
            Built with React, Vite, Tailwind CSS &amp; Motion
          </div>
        </footer>
      </div>
    </section>
  );
}
