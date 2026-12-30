/**
 * src/components/sections/ProjectClippingCard.tsx
 * Individual editorial project clipping card with printed halftone press plate
 * and concise measured highlights.
 */

import { ArrowUpRight, FolderOpen } from 'lucide-react';
import type { ProjectCaseFile } from '../../data/portfolioData';
import { TornClipping } from '../ui/TornClipping';

interface ProjectClippingCardProps {
  project: ProjectCaseFile;
  index: number;
  featured?: boolean;
  disableTilt: boolean;
  onSelect: (project: ProjectCaseFile) => void;
}

const STAMP_COLOR_CLASS: Record<ProjectCaseFile['stampTone'], string> = {
  accent: 'text-press-accent',
  secondary: 'text-press-secondary',
  crimson: 'text-[var(--stamp-crimson)]',
  navy: 'text-[var(--stamp-navy)]',
};

export function ProjectClippingCard({
  project,
  index,
  featured = false,
  disableTilt,
  onSelect,
}: ProjectClippingCardProps) {
  return (
    <TornClipping
      clipVariant={project.clipVariant}
      tiltDeg={project.tiltDeg}
      tapeCorners={index % 2 === 0 ? ['top-left', 'top-right'] : ['top-right', 'bottom-left']}
      stapled={index % 2 === 1}
      interactive
      disableTilt={disableTilt}
      onClick={() => onSelect(project)}
      ariaLabel={`Open project dossier ${project.caseNumber}: ${project.title}`}
      className="h-full"
    >
      <div className="p-6 sm:p-7 flex flex-col justify-between h-full">
        <div>
          <div className="flex items-start justify-between gap-3 border-b border-[var(--rule-color)] pb-3 mb-4">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                {project.issueRef}
              </span>
              <span className="font-mono text-xs font-semibold text-press-secondary">
                {project.caseNumber}
              </span>
            </div>
            <span className={`rubber-stamp press-stamp-slam ${STAMP_COLOR_CLASS[project.stampTone]}`}>
              {project.statusStamp}
            </span>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted mb-1">
            {project.kicker}
          </p>
          <h3 className="font-display font-bold text-2xl text-ink-primary leading-snug mb-3 group-hover:text-press-accent transition-colors">
            {project.title}
          </h3>

          {/* Printed Halftone Press Plate Preview */}
          <div className="relative border border-[var(--rule-color)] bg-paper-elevated px-3.5 py-2.5 mb-4 overflow-hidden">
            <div className="absolute inset-0 halftone-dots text-press-secondary opacity-15 pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
              <span className="truncate">{project.screenshotCaption}</span>
              <span className="text-press-accent font-semibold shrink-0">FIG. 0{index + 1}</span>
            </div>
          </div>

          <p
            className={`font-serif text-sm sm:text-base leading-relaxed text-ink-secondary mb-4 ${
              featured ? 'newsprint-dropcap' : ''
            }`}
          >
            {project.summary}
          </p>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.slice(0, 6).map((chip) => (
              <span
                key={chip}
                className="px-2 py-0.5 border border-[var(--rule-color)] bg-paper-elevated font-mono text-[10px] text-ink-primary"
              >
                {chip}
              </span>
            ))}
            {project.techStack.length > 6 && (
              <span className="px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                +{project.techStack.length - 6} more
              </span>
            )}
          </div>

          <div className="pt-3 border-t border-dotted border-[var(--rule-color)] flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-press-accent">
            <span className="inline-flex items-center gap-1.5">
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Open Full Dossier</span>
            </span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </TornClipping>
  );
}
