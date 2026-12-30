/**
 * src/components/ui/ResumeModal.tsx
 * Scrollable Resume Dossier modal matching Mistri Daksh Ashokkumar's CV,
 * with smooth native mouse-wheel/trackpad/keyboard scrolling (data-lenis-prevent + outer scroll container),
 * direct PDF download (/Daksh_Mistri_Resume.pdf), and Print support.
 */

import { useEffect, useRef } from 'react';
import { Download, Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS_LIST,
  EDUCATION_HISTORY,
  FEATURED_PROJECTS,
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_PATH,
  SITE_PROFILE,
  TECH_ARSENAL,
} from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={scrollContainerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-lenis-prevent="true"
      className="fixed inset-0 z-[95] overflow-y-auto overscroll-contain bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          soundEngine.playPaperRustle();
          onClose();
        }
      }}
    >
      <div
        className="min-h-full flex items-start justify-center p-4 sm:p-6 md:p-10"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            soundEngine.playPaperRustle();
            onClose();
          }
        }}
      >
        <article className="relative z-10 w-full max-w-4xl press-paper-surface border border-[var(--rule-strong)] clip-corner-tear shadow-2xl p-6 sm:p-10 pr-14 sm:pr-24 my-2">
          <div className="paper-grain-overlay absolute inset-0" />

          {/* Sticky Action Bar inside modal so controls remain easy to reach while scrolling */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--rule-strong)] pb-3 mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-press-accent font-bold">
              OFFICIAL CURRICULUM VITAE // ATTACHED DOSSIER
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={RESUME_PDF_PATH}
                download={RESUME_DOWNLOAD_NAME}
                onClick={() => soundEngine.playPaperRustle()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-press-accent text-paper-elevated font-mono font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--rule-color)] bg-paper-elevated text-ink-primary hover:border-press-secondary font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  soundEngine.playPaperRustle();
                  onClose();
                }}
                aria-label="Close resume modal"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--rule-color)] bg-paper-elevated text-ink-primary hover:border-press-accent font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Close [ESC]</span>
              </button>
            </div>
          </div>

          {/* Resume Body */}
          <div className="relative z-10 space-y-6">
            <div className="text-center border-b border-[var(--rule-color)] pb-5">
              <h2
                id="resume-modal-title"
                className="font-display font-black text-3xl sm:text-4xl text-ink-primary"
              >
                {SITE_PROFILE.name}
              </h2>
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-press-accent mt-1.5">
                {SITE_PROFILE.roleHeadline}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 font-mono text-xs text-ink-secondary">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-press-secondary" />
                  {SITE_PROFILE.location}
                </span>
                <a
                  href={`tel:${SITE_PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1 hover:text-press-accent transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-press-secondary" />
                  {SITE_PROFILE.phone}
                </a>
                <a
                  href={`mailto:${SITE_PROFILE.email}`}
                  className="inline-flex items-center gap-1 hover:text-press-accent transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-press-secondary" />
                  {SITE_PROFILE.email}
                </a>
              </div>
            </div>

            <section>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-press-accent border-b border-[var(--rule-color)] pb-1 mb-2.5">
                Research Profile
              </h3>
              <p className="font-serif text-sm sm:text-base text-ink-primary leading-relaxed">
                {SITE_PROFILE.subHeadline} Built a Gujarati voice advisory system using
                retrieval-augmented generation (RAG) and benchmarked an 8-bit speech model on a CPU.
              </p>
            </section>

            <section>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-press-accent border-b border-[var(--rule-color)] pb-1 mb-3">
                Research &amp; Engineering Projects
              </h3>
              <div className="space-y-4">
                {FEATURED_PROJECTS.map((proj) => (
                  <div key={proj.id} className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display font-bold text-lg text-ink-primary">
                        {proj.title}
                      </h4>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-press-secondary">
                        {proj.statusStamp}
                      </span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1 font-serif text-sm text-ink-secondary">
                      {proj.architectureHighlights.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                      {proj.engineeringTakeaways.slice(0, 1).map((bullet, idx) => (
                        <li key={`t-${idx}`}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-press-accent border-b border-[var(--rule-color)] pb-1 mb-3">
                Technical Skills
              </h3>
              <div className="space-y-2">
                {TECH_ARSENAL.map((cat) => (
                  <div
                    key={cat.id}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 border-b border-dotted border-[var(--rule-color)] pb-1.5 font-serif text-sm"
                  >
                    <span className="sm:col-span-3 font-semibold text-ink-primary">
                      {cat.title}
                    </span>
                    <span className="sm:col-span-9 text-ink-secondary">
                      {cat.items.map((item) => item.name).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-press-accent border-b border-[var(--rule-color)] pb-1 mb-2.5">
                  Education
                </h3>
                <ul className="space-y-2 font-serif text-sm">
                  {EDUCATION_HISTORY.map((edu) => (
                    <li key={edu.id}>
                      <p className="font-semibold text-ink-primary">{edu.degree}</p>
                      <p className="text-ink-secondary">
                        {edu.institution} • <span className="font-mono text-xs">{edu.period}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-press-accent border-b border-[var(--rule-color)] pb-1 mb-2.5">
                  Achievements &amp; Hackathons
                </h3>
                <ul className="space-y-2 font-serif text-sm text-ink-secondary">
                  {ACHIEVEMENTS_LIST.map((ach) => (
                    <li key={ach.id}>
                      <span className="font-semibold text-ink-primary">{ach.headline}:</span>{' '}
                      {ach.summary}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
