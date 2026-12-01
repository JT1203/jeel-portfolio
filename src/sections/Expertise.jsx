import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { getProjectBySlug } from '../data/projects';
import { Tag } from '../components/Tag';
import { WorkflowComparison } from '../components/WorkflowComparison';

export function Expertise() {
  const [activeStackTab, setActiveStackTab] = useState('all');

  const visibleGroups =
    activeStackTab === 'all'
      ? PROFILE.techStack
      : PROFILE.techStack.filter((group) => group.id === activeStackTab);

  return (
    <section id="expertise" className="border-b border-[#F5F6F0]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#F5F6F0]/10 pb-8 md:flex-row md:items-end">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
              02 / Expertise
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F6F0] sm:text-5xl">
              What I Build
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9CA4AD]">
            Three core disciplines—each anchored directly to working projects and verifiable codebases rather than arbitrary skill bars.
          </p>
        </div>

        {/* Three Large Editorial Panels */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROFILE.expertise.map((panel, index) => (
            <motion.article
              key={panel.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col justify-between border border-[#F5F6F0]/12 p-6 surface-milled transition-colors duration-300 hover:border-[#C4F56D]/40 sm:p-7 corner-chamfer"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 ${
                  panel.index === '02' ? 'border-[#777CFF]' : 'border-[#C4F56D]'
                }`}
              />
              <div>
                <div className="flex items-center justify-between border-b border-[#F5F6F0]/10 pb-4">
                  <span
                    className={`font-mono-tech text-xs uppercase tracking-[0.16em] ${
                      panel.index === '02' ? 'text-[#777CFF]' : 'text-[#C4F56D]'
                    }`}
                  >
                    {panel.index} / {panel.title}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#8F98A3]">
                    {panel.evidenceSlugs.length} Evidence Links
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#F5F6F0]">
                  {panel.subtitle}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#9CA4AD]">
                  {panel.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {panel.stack.map((tech) => (
                    <Tag key={tech} tone={panel.index === '02' ? 'cobalt' : 'lime'}>
                      {tech}
                    </Tag>
                  ))}
                </div>
              </div>

              {/* Project Evidence Links */}
              <div className="mt-8 border-t border-[#F5F6F0]/10 pt-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8F98A3]">
                  Project Evidence
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {panel.evidenceSlugs.map((slug) => {
                    const project = getProjectBySlug(slug);
                    if (!project) return null;
                    return (
                      <li key={slug}>
                        <Link
                          to={`/work/${slug}`}
                          className="group flex items-center justify-between border border-transparent py-1 text-sm text-[#F5F6F0] transition-colors hover:text-[#C4F56D]"
                        >
                          <span>{project.name}</span>
                          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#9CA4AD] group-hover:text-[#C4F56D]">
                            <span>{project.status}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Structured Technical Stack Matrix */}
        <div className="mt-10 border border-[#C4F56D]/30 border-t-2 border-t-[#C4F56D] bg-[#10141C] corner-chamfer">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F5F6F0]/10 p-5 sm:p-6 lg:flex-row lg:items-center">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C4F56D]">
                Technical Stack &amp; Toolkit
              </div>
              <p className="mt-1 text-sm text-[#9CA4AD]">
                Languages, frameworks, automation engines, and data tools I build with.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter tech stack by domain"
              className="flex flex-wrap gap-1.5"
            >
              {[
                { id: 'all', label: 'All Domains' },
                ...PROFILE.techStack.map((g) => ({ id: g.id, label: g.label })),
              ].map((tab) => {
                const isSelected = activeStackTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveStackTab(tab.id)}
                    className={`border px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.08em] transition-colors ${
                      isSelected
                        ? 'border-[#C4F56D] bg-[#C4F56D] font-semibold text-[#090B0F]'
                        : 'border-[#F5F6F0]/14 bg-[#090B0F] text-[#9CA4AD] hover:border-[#F5F6F0]/35 hover:text-[#F5F6F0]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#F5F6F0]/10">
            {visibleGroups.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-12 items-start gap-4 p-5 sm:p-6"
              >
                <div className="col-span-12 md:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-mono-tech text-xs ${
                        group.id === 'automation' ? 'text-[#777CFF]' : 'text-[#C4F56D]'
                      }`}
                    >
                      {group.index}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#F5F6F0]">
                      {group.label}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#9CA4AD]">
                    {group.summary}
                  </p>
                </div>

                <div className="col-span-12 flex flex-wrap gap-2 md:col-span-8">
                  {group.items.map((item) => {
                    const isAutomation = group.id === 'automation';
                    return (
                      <span
                        key={item.name}
                        className={`inline-flex items-center gap-2 border px-3.5 py-1.5 font-mono-tech text-xs font-medium text-[#F5F6F0] transition-colors ${
                          isAutomation
                            ? 'border-[#777CFF]/40 bg-[#777CFF]/10 hover:border-[#777CFF] hover:bg-[#777CFF]/20'
                            : 'border-[#C4F56D]/35 bg-[#C4F56D]/[0.08] hover:border-[#C4F56D] hover:bg-[#C4F56D]/15'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            isAutomation ? 'bg-[#777CFF]' : 'bg-[#C4F56D]'
                          }`}
                        />
                        <span>{item.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Manual vs. Automated Workflow Comparison */}
        <WorkflowComparison />
      </div>
    </section>
  );
}
