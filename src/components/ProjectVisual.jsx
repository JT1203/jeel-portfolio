import React from 'react';

/**
 * Renders either a real project screenshot (with hover pan/scale treatment)
 * or an original, architectural vector/CSS UI composition for prototypes and
 * permission-safe projects—zero stock photos or fake terminal windows.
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
          <span className="border border-[#F5F6F0]/15 bg-[#090B0F]/85 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#C4F56D]">
            Real Capture
          </span>
          {isInteractive && project.screens?.length > 1 && (
            <span className="border border-[#F5F6F0]/15 bg-[#090B0F]/85 px-2 py-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#F5F6F0]">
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
      className={`relative overflow-hidden bg-[#0D1017] p-5 sm:p-6 ${className}`}
      aria-label={project.thumbnailAlt}
    >
      {/* Subtle architectural coordinate backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(245, 246, 240, 0.12) 1px, transparent 0)',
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
            {project.status === 'Private' ? 'Confidential · Schematic' : `${project.status} · UI Schematic`}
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
    { route: '/table/[code]', role: 'QR Menu', meta: 'EN · GU · HI', accent: 'border-[#C4F56D]/50 text-[#C4F56D]' },
    { route: '/kitchen', role: 'KDS Live', meta: 'SSE Stream', accent: 'border-[#F5F6F0]/20 text-[#F5F6F0]' },
    { route: '/waiter', role: 'Table Ops', meta: 'Service Alerts', accent: 'border-[#F5F6F0]/20 text-[#F5F6F0]' },
    { route: '/admin', role: 'Command', meta: '7-Sheet .xlsx', accent: 'border-[#777CFF]/50 text-[#AEB2FF]' },
  ];

  return (
    <div className="my-auto space-y-3">
      <div className="grid grid-cols-2 gap-2.5">
        {nodes.map((n) => (
          <div
            key={n.route}
            className={`border bg-[#090B0F]/90 p-3 ${n.accent}`}
          >
            <div className="font-mono-tech text-[10px] opacity-80">{n.route}</div>
            <div className="mt-1 font-display text-sm font-semibold text-[#F5F6F0]">{n.role}</div>
            <div className="mt-0.5 font-mono-tech text-[10px] text-[#9CA4AD]">{n.meta}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border border-[#F5F6F0]/10 bg-[#090B0F]/85 px-3 py-2 font-mono-tech text-[10px] text-[#9CA4AD]">
        <span>SQLite + SSE Event Bus</span>
        <span className="text-[#C4F56D]">Make / n8n Webhook</span>
      </div>
    </div>
  );
}

function HydraFitSchematic() {
  const modules = [
    { name: 'Memberships', detail: 'Plans & Status' },
    { name: 'QR Check-In', detail: '/checkin Scan' },
    { name: 'Trainers', detail: 'Assignments' },
    { name: 'Renewals', detail: 'Due Queue & Receipts' },
  ];

  return (
    <div className="my-auto space-y-3">
      <div className="border border-[#F5F6F0]/12 bg-[#090B0F]/90 p-3">
        <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#9CA4AD]">
          <span>ROLE-SCOPED ACCESS</span>
          <span className="text-[#777CFF]">Owner · Reception · Trainer · Member</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {modules.map((m) => (
            <div key={m.name} className="border border-[#F5F6F0]/10 bg-[#111620] px-2.5 py-2">
              <div className="font-display text-xs font-semibold text-[#F5F6F0]">{m.name}</div>
              <div className="font-mono-tech text-[10px] text-[#9CA4AD]">{m.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ClipForgeSchematic() {
  const stages = [
    { step: '01', label: 'yt-dlp / Media', tag: 'Ingest' },
    { step: '02', label: 'whisper.cpp', tag: 'Word Timestamps' },
    { step: '03', label: 'Hybrid Scorer', tag: 'Ollama / Groq' },
    { step: '04', label: 'OpenCV 9:16', tag: 'ASS + MP4' },
  ];

  return (
    <div className="my-auto grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {stages.map((s) => (
        <div key={s.step} className="border border-[#F5F6F0]/12 bg-[#090B0F]/90 p-3">
          <div className="font-mono-tech text-[10px] text-[#C4F56D]">{s.step}</div>
          <div className="mt-2 font-display text-xs font-semibold text-[#F5F6F0]">{s.label}</div>
          <div className="mt-1 font-mono-tech text-[10px] text-[#9CA4AD]">{s.tag}</div>
        </div>
      ))}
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
                ? 'border-[#C4F56D]/40 bg-[#090B0F]/90'
                : 'border-[#F5F6F0]/12 bg-[#090B0F]/90'
            }`}
          >
            <div className="font-mono-tech text-[10px] text-[#9CA4AD]">PORTAL 0{idx + 1}</div>
            <div className="mt-0.5 font-display text-xs font-semibold text-[#F5F6F0]">{role}</div>
          </div>
        ))}
      </div>
      <div className="border border-[#F5F6F0]/10 bg-[#090B0F]/85 px-3 py-2 font-mono-tech text-[10px] text-[#9CA4AD]">
        MySQL Relational Schema · PHP Session Auth
      </div>
    </div>
  );
}

function SinevaSchematic() {
  return (
    <div className="my-auto border border-dashed border-[#F5F6F0]/20 bg-[#090B0F]/80 p-4">
      <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#9CA4AD]">
        Permission-Protected Showcase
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
