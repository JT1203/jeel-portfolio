import React, { useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';

function getDynamicBentoSpan(index, total) {
  if (total === 1) return 'lg:col-span-12';
  if (total === 2) return index === 0 ? 'lg:col-span-7' : 'lg:col-span-5';
  if (total === 3) {
    return index === 0 ? 'lg:col-span-12' : 'lg:col-span-6';
  }
  if (total === 4) {
    return index === 0 ? 'lg:col-span-12' : 'lg:col-span-4';
  }
  if (total === 5) {
    if (index === 0) return 'lg:col-span-12';
    if (index === 1) return 'lg:col-span-7';
    if (index === 2) return 'lg:col-span-5';
    return 'lg:col-span-6';
  }
  const pattern = [
    'lg:col-span-12',
    'lg:col-span-7',
    'lg:col-span-5',
    'lg:col-span-4',
    'lg:col-span-4',
    'lg:col-span-4',
  ];
  return pattern[index % pattern.length];
}

export function Work() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const mainProjectsCount = useMemo(
    () => PROJECTS.filter((project) => project.mainFeatured).length,
    []
  );

  const filteredProjects = useMemo(() => {
    let list;
    if (activeCategory === 'All') {
      list = showAll ? PROJECTS : PROJECTS.filter((project) => project.mainFeatured);
    } else {
      list = PROJECTS.filter((project) => project.categories.includes(activeCategory));
    }

    return list.map((project, index) => ({
      ...project,
      bentoSpan: getDynamicBentoSpan(index, list.length),
      isHorizontalHero:
        getDynamicBentoSpan(index, list.length) === 'lg:col-span-12',
    }));
  }, [activeCategory, showAll]);

  const remainingCount = PROJECTS.length - mainProjectsCount;

  return (
    <section id="work" className="border-b border-[#F5F6F0]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5F6F0]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
              01 / Selected Work
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F6F0] sm:text-5xl">
              Featured Projects
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9CA4AD] sm:text-base">
              Highlighting 4 core builds across live client delivery, SSE automation, local Python AI, and role-based operations. Filter by discipline or expand all {PROJECTS.length} entries.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(category)).length;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono-tech text-xs uppercase tracking-[0.1em] transition-colors ${
                    isSelected
                      ? 'border-[#C4F56D] bg-[#C4F56D] font-semibold text-[#090B0F]'
                      : 'border-[#F5F6F0]/14 bg-[#0E121A] text-[#9CA4AD] hover:border-[#F5F6F0]/35 hover:text-[#F5F6F0]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] ${
                      isSelected ? 'text-[#090B0F]/80' : 'text-[#8F98A3]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="mt-10 grid grid-cols-12 gap-5 sm:gap-6">
          <AnimatePresence mode="sync">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>

        {/* Expand / Collapse Bar */}
        {activeCategory === 'All' && remainingCount > 0 && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-[#F5F6F0]/12 px-5 py-4 surface-milled sm:flex-row sm:items-center">
            <div className="font-mono-tech text-xs text-[#9CA4AD]">
              {showAll ? (
                <>
                  Showing all <span className="text-[#F5F6F0]">{PROJECTS.length}</span> projects
                </>
              ) : (
                <>
                  Showing <span className="text-[#C4F56D]">{mainProjectsCount} flagship projects</span> ·{' '}
                  {remainingCount} additional academic &amp; NDA entries available
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-[#F5F6F0]/20 bg-[#090B0F] px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#F5F6F0] transition-colors hover:border-[#C4F56D] hover:text-[#C4F56D]"
            >
              {showAll ? (
                <>
                  <span>Show Flagship Only</span>
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>View All {PROJECTS.length} Projects</span>
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
