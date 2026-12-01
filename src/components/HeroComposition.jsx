import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const FRAGMENTS = [
  {
    id: 'build',
    code: '01 / WEB',
    title: 'Production Client Delivery',
    project: 'Jeel Elegant Surfaces',
    slug: 'jeel-elegant-surfaces',
    status: 'Live Site',
    layers: [
      { label: 'Surface Visualizer', val: '8 Material Categories' },
      { label: 'Labour Estimator', val: 'Sq. Ft. Range Engine' },
      { label: 'Lead Capture', val: 'Pre-filled WhatsApp' },
    ],
  },
  {
    id: 'automate',
    code: '02 / AUTO',
    title: 'Event & Webhook Flows',
    project: 'Bajrang QR Ordering',
    slug: 'bajrang-qr-ordering',
    status: 'Prototype',
    layers: [
      { label: 'Live Order Bus', val: 'SSE Table → Kitchen' },
      { label: 'Automation', val: 'Make.com & n8n JSON' },
      { label: 'Local AI Pipeline', val: 'whisper.cpp · OpenCV' },
    ],
  },
  {
    id: 'analyze',
    code: '03 / DATA',
    title: 'Structured Operations',
    project: 'HydraFit Gym OS',
    slug: 'hydrafit-gym-os',
    status: 'Prototype',
    layers: [
      { label: 'RBAC Scopes', val: '4 Distinct Roles' },
      { label: 'Workbook Export', val: '7-Sheet .xlsx Schema' },
      { label: 'Retention Ops', val: 'QR Check-In & Renewals' },
    ],
  },
];

export function HeroComposition() {
  const [activeId, setActiveId] = useState('build');
  const active = FRAGMENTS.find((f) => f.id === activeId) || FRAGMENTS[0];

  return (
    <div className="relative border border-[#F5F6F0]/15 p-4 sm:p-5 surface-milled corner-chamfer">
      {/* Subtle architectural top-left corner tick */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[#C4F56D]"
      />

      {/* Top registration bar */}
      <div className="flex items-center justify-between border-b border-[#F5F6F0]/10 pb-3">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#9CA4AD]">
          Studio Matrix // 22.30°N
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#C4F56D]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C4F56D]" aria-hidden="true" />
          Interactive
        </span>
      </div>

      {/* Mode Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Product capability layers"
        className="mt-4 grid grid-cols-3 gap-1.5 border border-[#F5F6F0]/12 bg-[#090B0F] p-1"
      >
        {FRAGMENTS.map((frag) => {
          const isSelected = frag.id === activeId;
          return (
            <button
              key={frag.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(frag.id)}
              className={`relative px-2.5 py-2 text-left font-mono-tech text-[11px] uppercase tracking-[0.08em] transition-colors ${
                isSelected ? 'text-[#090B0F]' : 'text-[#9CA4AD] hover:text-[#F5F6F0]'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="hero-matrix-pill"
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 bg-[#C4F56D]"
                />
              )}
              <span className="relative z-10 font-semibold">{frag.code}</span>
            </button>
          );
        })}
      </div>

      {/* Overlapping Modular Interface Fragment */}
      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 space-y-3"
      >
        <div className="border border-[#F5F6F0]/12 bg-[#090B0F] p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#9CA4AD]">
                {active.title}
              </div>
              <div className="mt-1 font-display text-lg font-bold text-[#F5F6F0]">
                {active.project}
              </div>
            </div>
            <span className="border border-[#C4F56D]/35 bg-[#C4F56D]/10 px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#C4F56D]">
              {active.status}
            </span>
          </div>

          <div className="mt-4 space-y-2">
            {active.layers.map((layer, idx) => (
              <div
                key={layer.label}
                className="flex items-center justify-between border border-[#F5F6F0]/10 bg-[#0E121A] px-3 py-2 transition-colors hover:border-[#C4F56D]/35"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-[10px] text-[#8F98A3]">
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-medium text-[#F5F6F0]">{layer.label}</span>
                </div>
                <span className="font-mono-tech text-[11px] text-[#9CA4AD]">{layer.val}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#F5F6F0]/10 pt-3">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#8F98A3]">
              Verified Architecture
            </span>
            <Link
              to={`/work/${active.slug}`}
              className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#C4F56D] transition-colors hover:text-[#F5F6F0]"
            >
              <span>Inspect Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Lower architectural spec strip */}
        <div className="grid grid-cols-3 gap-2">
          <div className="border border-[#F5F6F0]/10 bg-[#090B0F] p-2.5">
            <div className="font-mono-tech text-[10px] text-[#8F98A3]">FRONTEND</div>
            <div className="mt-0.5 font-mono-tech text-xs text-[#F5F6F0]">React · Next</div>
          </div>
          <div className="border border-[#F5F6F0]/10 bg-[#090B0F] p-2.5">
            <div className="font-mono-tech text-[10px] text-[#8F98A3]">AUTOMATION</div>
            <div className="mt-0.5 font-mono-tech text-xs text-[#AEB2FF]">n8n · Make</div>
          </div>
          <div className="border border-[#F5F6F0]/10 bg-[#090B0F] p-2.5">
            <div className="font-mono-tech text-[10px] text-[#8F98A3]">BACKEND</div>
            <div className="mt-0.5 font-mono-tech text-xs text-[#F5F6F0]">Node · SQL · Py</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
