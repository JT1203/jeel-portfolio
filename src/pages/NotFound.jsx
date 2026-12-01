import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFound() {
  useEffect(() => {
    document.title = '404 — Page Not Found | Jeel Talsaniya';
  }, []);

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-28 sm:px-6 lg:px-10">
      <div className="border border-[#F5F6F0]/12 bg-[#10141C] p-8 sm:p-12 corner-chamfer">
        <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
          Error 404
        </div>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F6F0] sm:text-5xl">
          Route not found.
        </h1>
        <p className="mt-4 max-w-md text-base text-[#9CA4AD]">
          The requested page or case study does not exist at this URL. Return to the main portfolio to browse verified projects.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 bg-[#C4F56D] px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.08em] text-[#090B0F] transition-colors hover:bg-[#d3fa8c]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
