/**
 * src/components/ui/CaseFileModal.tsx
 * Scrollable broadsheet Case File modal with Escape-key close, smooth mouse-wheel/touch scrolling
 * via outer scroll container + data-lenis-prevent, architecture highlights, and source/report links.
 */

import { useEffect, useRef } from 'react';
import { ExternalLink, FileText, GitBranch, ShieldCheck, X } from 'lucide-react';
import type { ProjectCaseFile } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

interface CaseFileModalProps {
  project: ProjectCaseFile | null;
  onClose: () => void;
}

export function CaseFileModal({ project, onClose }: CaseFileModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEngine.playPaperRustle();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasSourceUrl = Boolean(project.sourceUrl.trim());
  const hasReportUrl = Boolean(project.reportUrl.trim());

  return (
    <div
      ref={scrollContainerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="casefile-modal-title"
      data-lenis-prevent="true"
      className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          soundEngine.playPaperRustle();
          onClose();
        }
      }}
    >
      <div
        className="min-h-full flex items-start sm:items-center justify-center p-4 sm:p-6 md:p-10"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            soundEngine.playPaperRustle();
            onClose();
          }
        }}
      >
        <article className="relative z-10 w-full max-w-4xl press-paper-surface border border-[var(--rule-strong)] clip-corner-tear shadow-2xl p-6 sm:p-9 pr-14 sm:pr-24 my-2">
          <div className="paper-grain-overlay absolute inset-0" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--rule-strong)] pb-3 mb-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-secondary">
              <span className="text-press-accent font-bold">{project.caseNumber}</span>
              <span>•</span>
              <span>{project.issueRef}</span>
              <span className="rubber-stamp text-press-accent">{project.statusStamp}</span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                soundEngine.playPaperRustle();
                onClose();
              }}
              aria-label="Close case file modal"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--rule-color)] bg-paper-elevated text-ink-primary hover:border-press-accent font-mono text-xs uppercase tracking-wider transition-colors"
            >
              <X className="w-4 h-4" />
              <span>Close [ESC]</span>
            </button>
          </div>

          <div className="relative z-10 mb-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-press-secondary mb-2">
              {project.kicker}
            </p>
            <h2
              id="casefile-modal-title"
              className="font-display font-black text-3xl sm:text-4xl text-ink-primary leading-tight"
            >
              {project.title}
            </h2>
          </div>

          <figure className="relative z-10 mb-7 border border-[var(--rule-color)] bg-paper-elevated p-3">
            {project.screenshotUrl ? (
              <img
                src={project.screenshotUrl}
                alt={project.screenshotCaption || project.title}
                className="w-full h-56 sm:h-72 object-cover"
              />
            ) : (
              <div className="relative h-44 sm:h-52 flex flex-col justify-between p-5 overflow-hidden border border-dashed border-[var(--rule-color)]">
                <div className="absolute inset-0 halftone-dots text-press-secondary opacity-20 pointer-events-none" />
                <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  <span>PRESS ARCHIVE PLATE</span>
                  <span>{project.caseNumber}</span>
                </div>
                <div className="relative z-10 max-w-xl">
                  <p className="font-display font-bold text-xl sm:text-2xl text-ink-primary">
                    {project.title}
                  </p>
                  <p className="font-mono text-xs text-ink-secondary mt-1">
                    {project.techStack.slice(0, 5).join(' • ')}
                  </p>
                </div>
                <div className="relative z-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-press-accent">
                  <FileText className="w-3.5 h-3.5" />
                  <span>{project.screenshotCaption || 'ARCHIVAL SYSTEM SCHEMATIC'}</span>
                </div>
              </div>
            )}
          </figure>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-7">
            <div className="md:col-span-7 space-y-5">
              <p className="newsprint-dropcap font-serif text-base sm:text-lg leading-relaxed text-ink-primary">
                {project.leadParagraph}
              </p>
              <p className="font-serif text-sm sm:text-base leading-relaxed text-ink-secondary">
                {project.summary}
              </p>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-press-accent border-b border-[var(--rule-color)] pb-1.5 mb-3">
                  Architecture Highlights
                </h3>
                <ul className="space-y-2.5 font-serif text-sm sm:text-base text-ink-primary">
                  {project.architectureHighlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-press-secondary mt-1">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="md:col-span-5 space-y-5 md:border-l md:border-[var(--rule-color)] md:pl-6">
              <div>
                <h3 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-press-secondary mb-3">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Key Engineering Takeaways</span>
                </h3>
                <ul className="space-y-2 font-serif text-sm text-ink-secondary">
                  {project.engineeringTakeaways.map((item, idx) => (
                    <li key={idx} className="border-l-2 border-[var(--rule-strong)] pl-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted mb-2.5">
                  Stack Blueprint
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 border border-[var(--rule-color)] bg-paper-elevated font-mono text-[11px] text-ink-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--rule-color)] space-y-2.5">
                {hasSourceUrl ? (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-press-accent text-paper-elevated font-mono font-semibold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                  >
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>{project.sourceLabel || 'Source Code'}</span>
                  </a>
                ) : (
                  <div className="w-full px-3.5 py-2 border border-dashed border-[var(--rule-color)] font-mono text-[11px] uppercase tracking-wider text-ink-secondary flex items-center justify-between">
                    <span>{project.sourceLabel || 'Source Code'}</span>
                    <span className="text-press-accent">Available on Request</span>
                  </div>
                )}

                {hasReportUrl ? (
                  <a
                    href={project.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[var(--rule-strong)] text-ink-primary font-mono text-xs uppercase tracking-widest hover:border-press-accent transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{project.reportLabel || 'Technical Report'}</span>
                  </a>
                ) : (
                  <div className="w-full px-3.5 py-2 border border-dashed border-[var(--rule-color)] font-mono text-[11px] uppercase tracking-wider text-ink-secondary flex items-center justify-between">
                    <span>{project.reportLabel || 'Technical Report'}</span>
                    <span className="text-press-secondary">Available on Request</span>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </article>
      </div>
    </div>
  );
}
