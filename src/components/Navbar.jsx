import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowDownToLine, Command, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'journey', label: 'Journey' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onOpenCommand }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    if (!isHome) {
      setActiveSection(location.pathname.startsWith('/work') ? 'work' : '');
      return;
    }

    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === 'hero' ? '' : id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome, location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleSectionClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);

    if (isHome) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `/#${id}`);
      }
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#F5F6F0]/10 bg-[#090B0F]/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-[#C4F56D] focus:px-3 focus:py-1.5 focus:font-mono-tech focus:text-xs focus:font-semibold focus:text-[#090B0F]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          to="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.history.replaceState(null, '', '/');
            }
          }}
          className="group inline-flex items-baseline gap-2 font-display text-xl font-bold tracking-tight text-[#F5F6F0]"
          aria-label="Jeel Talsaniya — Home"
        >
          <span>{PROFILE.monogram}</span>
          <span className="font-mono-tech text-[10px] font-normal uppercase tracking-[0.08em] text-[#9CA4AD] transition-colors group-hover:text-[#C4F56D] sm:text-[11px] sm:tracking-[0.14em]">
            Jeel Talsaniya
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleSectionClick(e, item.id)}
                className={`relative px-3.5 py-2 font-mono-tech text-xs uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? 'text-[#C4F56D]'
                    : 'text-[#9CA4AD] hover:text-[#F5F6F0]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="mr-1.5 inline-block h-1.5 w-1.5 bg-[#C4F56D] align-middle"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {onOpenCommand && (
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open quick navigation (Ctrl+K)"
              className="hidden items-center gap-1.5 border border-[#F5F6F0]/15 bg-[#10141C] px-2.5 py-2 font-mono-tech text-[11px] text-[#9CA4AD] transition-colors hover:border-[#C4F56D] hover:text-[#F5F6F0] sm:inline-flex"
            >
              <Command className="h-3 w-3" aria-hidden="true" />
              <span>K</span>
            </button>
          )}

          <a
            href={PROFILE.resume.url}
            download={PROFILE.resume.fileName}
            className="inline-flex items-center gap-2 border border-[#F5F6F0]/20 bg-[#10141C] px-3.5 py-2 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#F5F6F0] transition-colors hover:border-[#C4F56D] hover:text-[#C4F56D]"
          >
            <span>Résumé</span>
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#F5F6F0]/15 bg-[#10141C] text-[#F5F6F0] transition-colors hover:border-[#C4F56D] hover:text-[#C4F56D] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#F5F6F0]/10 bg-[#090B0F] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleSectionClick(e, item.id)}
                  className={`flex items-center justify-between border border-transparent px-3 py-2.5 font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'border-[#C4F56D]/30 bg-[#10141C] text-[#C4F56D]'
                      : 'text-[#9CA4AD] hover:bg-[#10141C] hover:text-[#F5F6F0]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] opacity-60">↗</span>
                </a>
              );
            })}
            {onOpenCommand && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="mt-2 flex items-center justify-between border border-[#F5F6F0]/14 bg-[#0E121A] px-3 py-2.5 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#C4F56D]"
              >
                <span>Quick Jump</span>
                <span className="text-[10px]">⌘K</span>
              </button>
            )}
          </div>
        </nav>
      )}

      {/* Minimal Scroll Progress Rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[#C4F56D]/80"
      />
    </header>
  );
}
