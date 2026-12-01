import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { STATUS_STYLES } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';
import { Tag } from './Tag';

export function ProjectCard({ project }) {
  const statusStyle = STATUS_STYLES[project.status] || STATUS_STYLES.Prototype;
  const isHorizontal = Boolean(project.isHorizontalHero);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`col-span-12 ${project.bentoSpan || 'lg:col-span-6'}`}
    >
      <Link
        to={`/work/${project.slug}`}
        className={`group relative flex h-full flex-col border border-[#F5F6F0]/12 surface-milled transition-colors duration-300 hover:border-[#C4F56D]/55 focus-visible:border-[#C4F56D] ${
          isHorizontal ? 'lg:grid lg:grid-cols-12' : 'justify-between'
        }`}
      >
        {/* Media / Schematic Frame */}
        <ProjectVisual
          project={project}
          className={
            isHorizontal
              ? 'aspect-[16/10] w-full border-b border-[#F5F6F0]/10 lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r'
              : 'aspect-[16/10] w-full border-b border-[#F5F6F0]/10'
          }
        />

        {/* Editorial Body */}
        <div
          className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
            isHorizontal ? 'lg:col-span-5 lg:p-8' : ''
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 font-mono-tech text-[11px] uppercase tracking-[0.08em] ${statusStyle.badgeClass}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dotClass}`} aria-hidden="true" />
                {statusStyle.label}
              </span>

              <span className="font-mono-tech text-[11px] text-[#8F98A3]">
                {project.id} · {project.year}
              </span>
            </div>

            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                {isHorizontal && (
                  <div className="mb-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#C4F56D]">
                    Flagship Live Client Build
                  </div>
                )}
                <h3
                  className={`font-display font-bold tracking-tight text-[#F5F6F0] transition-colors group-hover:text-[#C4F56D] ${
                    isHorizontal ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                  }`}
                >
                  {project.name}
                </h3>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#F5F6F0]/14 text-[#9CA4AD] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#C4F56D] group-hover:bg-[#C4F56D] group-hover:text-[#090B0F]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#9CA4AD]">
              {project.oneLiner}
            </p>

            {isHorizontal && project.caseStudy?.whatWorks && (
              <ul className="mt-4 hidden space-y-2 border-t border-[#F5F6F0]/10 pt-4 lg:block">
                {project.caseStudy.whatWorks.slice(0, 2).map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#9CA4AD]">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#C4F56D]" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[#F5F6F0]/10 pt-4">
            {project.tech.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
