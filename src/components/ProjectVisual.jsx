import React from 'react';

/**
 * Renders either a real project screenshot (with hover pan/scale treatment)
 * or a detailed architectural UI preview reflecting each project's implemented routes/flows.
 */
export function ProjectVisual({ project, screen, className = '', isInteractive = true }) {
  const imageSrc = screen?.src || (project.hasRealScreenshots ? project.thumbnail : null);

  if (imageSrc) {
    const isContain = screen?.fit === 'contain';
    const imgWidth = screen?.width || project.thumbnailWidth;
    const imgHeight = screen?.height || project.thumbnailHeight;
    return (
      <div className={`relative overflow-hidden bg-[#0D1017] ${className}`}>
        <img
          src={imageSrc}
          alt={screen?.label || project.thumbnailAlt || project.name}
          width={imgWidth}
          height={imgHeight}
          loading="lazy"
          decoding="async"
          className={`h-full w-full transition-transform duration-500 ease-out ${
            isContain
              ? 'object-contain p-4 sm:p-6'
              : 'object-cover object-top'
          } ${
            isInteractive ? 'group-hover:scale-[1.035] group-hover:-translate-y-0.5' : ''
          }`}
        />
        {!isContain && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0F]/75 via-transparent to-transparent" />
        )}
        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
          <span className="border border-[#F5F6F0]/15 bg-[#090B0F]/90 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#C4F56D]">
            Real Capture
          </span>
          {isInteractive && project.screens?.length > 1 && (
            <span className="border border-[#F5F6F0]/15 bg-[#090B0F]/90 px-2 py-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#F5F6F0]">
              {project.screens.length} Screens
            </span>
          )}
        </div>
      </div>
    );
  }

  const key = screen?.visualKey || project.visualKey;

  return (
    <div
      className={`relative overflow-hidden bg-[#0B0E15] p-5 sm:p-6 ${className}`}
      aria-label={project.thumbnailAlt}
    >
      {/* Subtle coordinate dot backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(245, 246, 240, 0.14) 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }}
      />

      <div
        className={`relative flex h-full flex-col justify-between gap-4 transition-transform duration-500 ease-out ${
          isInteractive ? 'group-hover:translate-y-[-2px] group-hover:scale-[1.015]' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="border border-[#F5F6F0]/15 bg-[#090B0F]/90 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#9CA4AD]">
            {project.status === 'Private' ? 'Confidential · Overview' : `${project.status} · UI Preview`}
          </span>
          <span className="font-mono-tech text-[10px] text-[#8F98A3]">{project.id}</span>
        </div>

        {key === 'bajrang' && <BajrangSchematic />}
        {key === 'hydrafit' && <HydraFitSchematic />}
        {key === 'clipforge' && <ClipForgeSchematic />}
        {key === 'internx' && <InternXSchematic />}
        {key === 'sineva' && <SinevaSchematic />}
      </div>
    </div>
  );
}

function BajrangSchematic() {
  const nodes = [
    { route: '/table/[code]', role: 'QR Menu', meta: 'EN · GU · HI', badge: 'LIVE CART', accent: 'border-[#C4F56D]/45' },
    { route: '/kitchen', role: 'KDS Queue', meta: 'SSE Stream', badge: 'PREPARING', accent: 'border-[#F5F6F0]/16' },
    { route: '/waiter', role: 'Table Ops', meta: 'Call & Settle', badge: 'READY', accent: 'border-[#F5F6F0]/16' },
    { route: '/admin', role: 'Command', meta: '7-Sheet .xlsx', badge: 'RBAC', accent: 'border-[#777CFF]/45' },
  ];

  return (
    <div className="my-auto space-y-2.5">
      <div className="grid grid-cols-2 gap-2">
        {nodes.map((n) => (
          <div
            key={n.route}
            className={`border bg-[#090B0F]/95 p-2.5 ${n.accent}`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono-tech text-[9px] text-[#9CA4AD]">{n.route}</span>
              <span className="font-mono-tech text-[8px] text-[#C4F56D]">{n.badge}</span>
            </div>
            <div className="mt-1 font-display text-xs font-bold text-[#F5F6F0]">{n.role}</div>
            <div className="mt-0.5 font-mono-tech text-[10px] text-[#8F98A3]">{n.meta}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border border-[#F5F6F0]/12 bg-[#090B0F]/90 px-3 py-1.5 font-mono-tech text-[10px] text-[#9CA4AD]">
        <span>SQLite + SSE Bus</span>
        <span className="text-[#AEB2FF]">Make / n8n Webhook</span>
      </div>
    </div>
  );
}

function HydraFitSchematic() {
  const modules = [
    { name: 'Memberships', detail: 'Plans & Expiry', tone: 'text-[#C4F56D]' },
    { name: 'QR Check-In', detail: '/checkin Scan', tone: 'text-[#F5F6F0]' },
    { name: 'Trainers', detail: 'Shift Roster', tone: 'text-[#F5F6F0]' },
    { name: 'Renewals', detail: 'Receipts & Due', tone: 'text-[#AEB2FF]' },
  ];

  return (
    <div className="my-auto space-y-2.5">
      <div className="border border-[#F5F6F0]/14 bg-[#090B0F]/95 p-3">
        <div className="flex items-center justify-between border-b border-[#F5F6F0]/10 pb-2 font-mono-tech text-[9px] text-[#9CA4AD]">
          <span>RBAC PORTAL</span>
          <span className="text-[#AEB2FF]">Owner · Reception · Trainer</span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {modules.map((m) => (
            <div key={m.name} className="border border-[#F5F6F0]/10 bg-[#0E121A] px-2.5 py-2">
              <div className={`font-display text-xs font-semibold ${m.tone}`}>{m.name}</div>
              <div className="font-mono-tech text-[10px] text-[#8F98A3]">{m.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ClipForgeSchematic() {
  return (
    <div className="my-auto grid grid-cols-12 items-stretch gap-2.5">
      {/* Left: 9:16 vertical crop frame preview */}
      <div className="col-span-4 flex flex-col justify-between border border-[#C4F56D]/40 bg-[#090B0F]/95 p-2.5">
        <div className="flex items-center justify-between font-mono-tech text-[9px] text-[#C4F56D]">
          <span>9:16</span>
          <span>OPENCV</span>
        </div>
        <div className="my-2 flex flex-1 items-center justify-center border border-dashed border-[#F5F6F0]/20 bg-[#0E121A]">
          <span className="font-mono-tech text-[9px] text-[#9CA4AD]">FACE TRACK</span>
        </div>
        <div className="bg-[#C4F56D]/15 px-1.5 py-1 text-center font-mono-tech text-[8px] font-semibold text-[#C4F56D]">
          ASS CAPTIONS
        </div>
      </div>

      {/* Right: Pipeline stages */}
      <div className="col-span-8 flex flex-col justify-between gap-1.5">
        {[
          { step: '01', label: 'yt-dlp / Media Ingest', tag: 'SQLite' },
          { step: '02', label: 'whisper.cpp Timestamps', tag: 'Local' },
          { step: '03', label: 'Hybrid Viral Scoring', tag: 'LLM' },
        ].map((s) => (
          <div
            key={s.step}
            className="flex items-center justify-between border border-[#F5F6F0]/12 bg-[#090B0F]/95 px-2.5 py-2"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono-tech text-[10px] text-[#C4F56D]">{s.step}</span>
              <span className="font-display text-[11px] font-semibold text-[#F5F6F0]">{s.label}</span>
            </div>
            <span className="font-mono-tech text-[9px] text-[#8F98A3]">{s.tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function InternXSchematic() {
  return (
    <div className="my-auto flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        {['Student', 'Company', 'Admin'].map((role, idx) => (
          <div
            key={role}
            className={`flex-1 border px-3 py-2.5 text-center ${
              idx === 0
                ? 'border-[#C4F56D]/40 bg-[#090B0F]/95'
                : 'border-[#F5F6F0]/12 bg-[#090B0F]/95'
            }`}
          >
            <div className="font-mono-tech text-[10px] text-[#9CA4AD]">PORTAL 0{idx + 1}</div>
            <div className="mt-0.5 font-display text-xs font-semibold text-[#F5F6F0]">{role}</div>
          </div>
        ))}
      </div>
      <div className="border border-[#F5F6F0]/10 bg-[#090B0F]/90 px-3 py-2 font-mono-tech text-[10px] text-[#9CA4AD]">
        MySQL Relational Schema · PHP Session Auth
      </div>
    </div>
  );
}

function SinevaSchematic() {
  return (
    <div className="my-auto border border-dashed border-[#F5F6F0]/20 bg-[#090B0F]/85 p-4">
      <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#9CA4AD]">
        NDA-Protected Showcase
      </div>
      <div className="mt-2 font-display text-sm font-medium text-[#F5F6F0]">
        Commercial SaaS UI &amp; Workflow Contributions
      </div>
      <div className="mt-1 font-mono-tech text-[11px] text-[#8F98A3]">
        Screenshots &amp; proprietary details withheld under NDA.
      </div>
    </div>
  );
}
