import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { STATUS_STYLES } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';
import { Tag } from './Tag';

export function ProjectCard({ project, index }) {
  const statusStyle = STATUS_STYLES[project.status] || STATUS_STYLES.Prototype;
  const isFeaturedLarge = project.bentoSpan?.includes('col-span-7') && index === 0;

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
        className="group flex h-full flex-col justify-between border border-[#F5F6F0]/12 bg-[#10141C] transition-colors duration-300 hover:border-[#C4F56D]/55 focus-visible:border-[#C4F56D]"
      >
        {/* Media / Schematic Frame */}
        <ProjectVisual
          project={project}
          className={
            isFeaturedLarge
              ? 'aspect-[16/10] w-full border-b border-[#F5F6F0]/10'
              : 'aspect-[16/10] w-full border-b border-[#F5F6F0]/10 lg:aspect-[16/9]'
          }
        />

        {/* Editorial Body */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 font-mono-tech text-[11px] uppercase tracking-[0.08em] ${statusStyle.badgeClass}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dotClass}`} aria-hidden="true" />
                {statusStyle.label}
              </span>

              <span className="font-mono-tech text-[11px] text-[#6C7582]">
                {project.year}
              </span>
            </div>

            <div className="mt-4 flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-bold tracking-tight text-[#F5F6F0] transition-colors group-hover:text-[#C4F56D] sm:text-2xl">
                {project.name}
              </h3>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#F5F6F0]/14 text-[#9CA4AD] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#C4F56D] group-hover:bg-[#C4F56D] group-hover:text-[#090B0F]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-[#9CA4AD]">
              {project.oneLiner}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#F5F6F0]/10 pt-4">
            {project.tech.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
