import React from 'react';

export function Tag({ children, tone = 'neutral', className = '' }) {
  const tones = {
    neutral: 'border-[#F5F6F0]/12 bg-[#10141C] text-[#9CA4AD]',
    lime: 'border-[#C4F56D]/35 bg-[#C4F56D]/10 text-[#C4F56D]',
    cobalt: 'border-[#777CFF]/35 bg-[#777CFF]/10 text-[#AEB2FF]',
  };

  return (
    <span
      className={`inline-flex items-center border px-2.5 py-1 font-mono-tech text-[11px] tracking-[0.04em] ${tones[tone] || tones.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
