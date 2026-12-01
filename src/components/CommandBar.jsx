import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Command, Download, Search, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';

export function CommandBar({ open, onOpenChange }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const items = useMemo(() => {
    const sections = [
      { id: 'sec-work', group: 'Navigate', label: 'Selected Work & Projects', action: 'section', target: 'work' },
      { id: 'sec-expertise', group: 'Navigate', label: 'Expertise, Stack & Workflows', action: 'section', target: 'expertise' },
      { id: 'sec-journey', group: 'Navigate', label: 'Journey & Education (2024–2027)', action: 'section', target: 'journey' },
      { id: 'sec-about', group: 'Navigate', label: 'About Jeel Talsaniya', action: 'section', target: 'about' },
      { id: 'sec-contact', group: 'Navigate', label: 'Contact & Inquiry Brief', action: 'section', target: 'contact' },
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `prj-${p.slug}`,
      group: 'Case Studies',
      label: `${p.name} (${p.status})`,
      action: 'route',
      target: `/work/${p.slug}`,
    }));

    const quickActions = [
      { id: 'act-resume', group: 'Actions', label: 'Download Résumé (PDF)', action: 'download', target: PROFILE.resume.url },
      ...PROFILE.socials
        .filter((s) => Boolean(s.href))
        .map((s) => ({
          id: `soc-${s.id}`,
          group: 'External',
          label: `Open ${s.label}`,
          action: 'external',
          target: s.href,
        })),
    ];

    const all = [...sections, ...projectItems, ...quickActions];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = (item) => {
    if (!item) return;
    onOpenChange(false);

    if (item.action === 'section') {
      if (location.pathname === '/') {
        document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate(`/#${item.target}`);
      }
      return;
    }

    if (item.action === 'route') {
      navigate(item.target);
      return;
    }

    if (item.action === 'download') {
      const a = document.createElement('a');
      a.href = item.target;
      a.download = PROFILE.resume.fileName;
      a.click();
      return;
    }

    if (item.action === 'external') {
      window.open(item.target, '_blank', 'noopener,noreferrer');
    }
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
    } else if (e.key === 'Enter' && items[activeIndex]) {
      e.preventDefault();
      executeItem(items[activeIndex]);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command bar"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#090B0F]/80 px-4 pt-20 backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-xl border border-[#F5F6F0]/20 bg-[#10141C] shadow-2xl corner-chamfer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#F5F6F0]/12 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#C4F56D]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to project, section, GitHub, or résumé..."
            className="w-full bg-transparent text-sm text-[#F5F6F0] placeholder:text-[#8F98A3] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close command bar"
            className="border border-[#F5F6F0]/15 p-1 text-[#9CA4AD] hover:border-[#C4F56D] hover:text-[#F5F6F0]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {items.length === 0 ? (
            <div className="px-3 py-6 text-center font-mono-tech text-xs text-[#8F98A3]">
              No matching command found.
            </div>
          ) : (
            <ul role="listbox" aria-label="Commands">
              {items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => executeItem(item)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors ${
                        isSelected
                          ? 'bg-[#C4F56D] text-[#090B0F]'
                          : 'text-[#F5F6F0] hover:bg-[#090B0F]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono-tech text-[10px] uppercase tracking-[0.12em] ${
                            isSelected ? 'text-[#090B0F]/80' : 'text-[#8F98A3]'
                          }`}
                        >
                          {item.group}
                        </span>
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      {item.action === 'download' ? (
                        <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#F5F6F0]/10 px-4 py-2.5 font-mono-tech text-[10px] text-[#8F98A3]">
          <span className="inline-flex items-center gap-1.5">
            <Command className="h-3 w-3" aria-hidden="true" />
            <span>K to toggle · ↑↓ to select · Enter to open</span>
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
