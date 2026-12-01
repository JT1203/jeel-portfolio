import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { getProjectBySlug, PROJECTS, STATUS_STYLES } from '../data/projects';
import { ProjectVisual } from '../components/ProjectVisual';
import { Tag } from '../components/Tag';
import { NotFound } from './NotFound';

export function ProjectCaseStudy() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveScreenIndex(0);
  }, [slug]);

  useEffect(() => {
    if (project) {
      document.title = `${project.name} — Case Study | Jeel Talsaniya`;
    } else {
      document.title = 'Project Not Found | Jeel Talsaniya';
    }
  }, [project]);

  if (!project) {
    return <NotFound />;
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;
  const statusStyle = STATUS_STYLES[project.status] || STATUS_STYLES.Prototype;
  const screens = project.screens || [];
  const activeScreen = screens[activeScreenIndex] || screens[0];

  return (
    <main id="main-content" className="pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F6F0]/10 pb-6">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#9CA4AD] transition-colors hover:text-[#C4F56D]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>

          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 font-mono-tech text-[11px] uppercase tracking-[0.08em] ${statusStyle.badgeClass}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dotClass}`} aria-hidden="true" />
              {statusStyle.label}
            </span>
            <span className="font-mono-tech text-xs text-[#8F98A3]">{project.id}</span>
          </div>
        </div>

        {/* Hero Title & Metadata */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
            {project.subtitle}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F6F0] sm:text-6xl">
            {project.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#9CA4AD] sm:text-lg">
            {project.oneLiner}
          </p>

          {/* Meta Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 border border-[#F5F6F0]/12 p-5 surface-milled sm:grid-cols-4">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#8F98A3]">
                Role
              </div>
              <div className="mt-1 text-sm font-medium text-[#F5F6F0]">{project.role}</div>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#8F98A3]">
                Context
              </div>
              <div className="mt-1 text-sm font-medium text-[#F5F6F0]">{project.context}</div>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#8F98A3]">
                Year / Status
              </div>
              <div className="mt-1 text-sm font-medium text-[#F5F6F0]">
                {project.year} · {project.status}
              </div>
            </div>
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#8F98A3]">
                Links
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#C4F56D] hover:underline"
                  >
                    <span>Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono-tech text-xs text-[#9CA4AD]">
                    {project.status === 'Private'
                      ? 'Private / NDA'
                      : 'Local build'}
                  </span>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#F5F6F0] hover:text-[#C4F56D] hover:underline"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Screen Gallery / Visual Showcase */}
        <div className="mt-10 border border-[#F5F6F0]/12 bg-[#10141C]">
          {screens.length > 1 && (
            <div
              role="tablist"
              aria-label="Project screens"
              className="flex flex-wrap gap-2 border-b border-[#F5F6F0]/10 p-3 sm:p-4"
            >
              {screens.map((screen, index) => {
                const active = index === activeScreenIndex;
                return (
                  <button
                    key={screen.label}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveScreenIndex(index)}
                    className={`border px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.08em] transition-colors ${
                      active
                        ? 'border-[#C4F56D] bg-[#C4F56D] font-semibold text-[#090B0F]'
                        : 'border-[#F5F6F0]/12 bg-[#090B0F] text-[#9CA4AD] hover:text-[#F5F6F0]'
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>
          )}

          <ProjectVisual
            project={project}
            screen={activeScreen}
            isInteractive={false}
            className="aspect-[16/9] w-full max-h-[540px]"
          />

          {activeScreen?.caption && (
            <div className="border-t border-[#F5F6F0]/10 px-5 py-3.5 font-mono-tech text-xs text-[#9CA4AD]">
              {activeScreen.caption}
            </div>
          )}
        </div>

        {/* Case Study Narrative Sections */}
        <div className="mt-12 grid grid-cols-12 gap-8 lg:gap-12">
          <div className="col-span-12 space-y-10 lg:col-span-8">
            <section>
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
                01 / Problem Statement
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#F5F6F0]/90">
                {project.caseStudy.problem}
              </p>
            </section>

            <section className="border-t border-[#F5F6F0]/10 pt-8">
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
                02 / Role &amp; Ownership
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#9CA4AD]">
                {project.caseStudy.roleSummary}
              </p>
            </section>

            <section className="border-t border-[#F5F6F0]/10 pt-8">
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
                03 / What Works
              </h2>
              <ul className="mt-4 space-y-3">
                {project.caseStudy.whatWorks.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#F5F6F0]/90 sm:text-base">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C4F56D]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border-t border-[#F5F6F0]/10 pt-8">
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
                04 / Architecture &amp; Stack Decisions
              </h2>
              <ul className="mt-4 space-y-3">
                {project.caseStudy.architecture.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#9CA4AD] sm:text-base">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#777CFF]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border-t border-[#F5F6F0]/10 pt-8">
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
                05 / Engineering Challenges
              </h2>
              <ul className="mt-4 space-y-3">
                {project.caseStudy.challenges.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#9CA4AD] sm:text-base">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#F5F6F0]/40" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Sidebar: Stack & External Links */}
          <aside className="col-span-12 lg:col-span-4">
            <div className="sticky top-24 space-y-6 border border-[#F5F6F0]/12 p-6 surface-milled corner-chamfer">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8F98A3]">
                  Technologies Used
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#F5F6F0]/10 pt-5">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8F98A3]">
                  Categories
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.categories.map((cat) => (
                    <Tag key={cat} tone="lime">
                      {cat}
                    </Tag>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#F5F6F0]/10 pt-5 space-y-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex w-full items-center justify-between bg-[#C4F56D] px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.08em] text-[#090B0F] transition-colors hover:bg-[#d3fa8c]"
                  >
                    <span>Open Live Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex w-full items-center justify-between border border-[#C4F56D]/40 bg-[#C4F56D]/10 px-4 py-3 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#C4F56D] transition-colors hover:border-[#C4F56D] hover:bg-[#C4F56D]/20"
                  >
                    <span>View Source on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                <Link
                  to="/#contact"
                  className="flex w-full items-center justify-between border border-[#F5F6F0]/20 bg-[#090B0F] px-4 py-3 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#F5F6F0] transition-colors hover:border-[#C4F56D] hover:text-[#C4F56D]"
                >
                  <span>Ask About This Build</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Next / Previous Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-[#F5F6F0]/12 pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              to={`/work/${prevProject.slug}`}
              className="group border border-[#F5F6F0]/12 bg-[#10141C] p-5 transition-colors hover:border-[#C4F56D]/50"
            >
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#9CA4AD]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous Project</span>
              </div>
              <div className="mt-2 font-display text-xl font-bold text-[#F5F6F0] group-hover:text-[#C4F56D]">
                {prevProject.name}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/work/${nextProject.slug}`}
              className="group border border-[#F5F6F0]/12 bg-[#10141C] p-5 text-right transition-colors hover:border-[#C4F56D]/50"
            >
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#9CA4AD]">
                <span>Next Project</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="mt-2 font-display text-xl font-bold text-[#F5F6F0] group-hover:text-[#C4F56D]">
                {nextProject.name}
              </div>
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
