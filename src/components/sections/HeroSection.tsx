/**
 * src/components/sections/HeroSection.tsx
 * Multi-column broadsheet Front Page featuring Mistri Daksh Ashokkumar's Research Profile,
 * printed Key Research Benchmarks sub-column, Education card, and Direct Resume Links.
 */

import {
  ArrowDownRight,
  Download,
  FileText,
  GraduationCap,
  Mail,
  Phone,
  Terminal,
} from 'lucide-react';
import {
  CONTACT_LINKS,
  EDUCATION_HISTORY,
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_PATH,
  SITE_PROFILE,
} from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';
import { TornClipping } from '../ui/TornClipping';

interface HeroSectionProps {
  disableTilt: boolean;
  onOpenResume: () => void;
}

const KEY_FIGURES = [
  { metric: '8-Stage', label: 'Gujarati–English voice RAG pipeline with SQLite caching' },
  { metric: '3,609 → 0', label: 'Simulated laptop poses tested; corner overflow cut 2,518 → 0' },
  { metric: '0.01s / 98', label: 'Warm 8-bit CPU transcription & all 98 automated tests passing' },
  { metric: 'Semgrep + OSV', label: 'Static & dependency repo scans queued via Redis + ARQ' },
];

export function HeroSection({ disableTilt, onOpenResume }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative z-10 pt-8 sm:pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Front-Page Broadsheet Column */}
        <div className="lg:col-span-8">
          <TornClipping
            clipVariant="corner-tear"
            tiltDeg={-0.6}
            tapeCorners={['top-left', 'top-right']}
            disableTilt={disableTilt}
          >
            <div className="p-6 sm:p-8 lg:p-10">
              {/* Top Kicker & Stamp */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-5 border-b border-[var(--rule-color)]">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-press-secondary font-semibold">
                  {SITE_PROFILE.location}
                </span>
                <span className="rubber-stamp text-press-accent animate-stamp-slam">
                  {SITE_PROFILE.roleHeadline}
                </span>
              </div>

              {/* Masthead Name & Title */}
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[0.98] text-ink-primary uppercase mb-3">
                {SITE_PROFILE.name}
              </h1>

              <p className="font-display italic font-bold text-xl sm:text-2xl text-press-accent mb-6">
                {SITE_PROFILE.roleHeadline}
              </p>

              {/* Multi-column Newspaper Lead + Benchmarks Ledger */}
              <div className="broadsheet-double-rule mb-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-4">
                  <div className="md:col-span-7 space-y-4">
                    <p className="newsprint-dropcap font-serif text-base sm:text-lg leading-relaxed text-ink-primary">
                      {SITE_PROFILE.subHeadline}
                    </p>
                    <p className="font-serif text-sm sm:text-base leading-relaxed text-ink-secondary">
                      {SITE_PROFILE.editorialLead}
                    </p>
                  </div>

                  <aside
                    aria-label="Key measured engineering benchmarks"
                    className="md:col-span-5 md:border-l md:border-[var(--rule-color)] md:pl-5 space-y-3"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-press-secondary font-semibold border-b border-[var(--rule-color)] pb-1.5">
                      MEASURED BENCHMARKS
                    </p>
                    <dl className="space-y-2.5">
                      {KEY_FIGURES.map((item) => (
                        <div
                          key={item.metric}
                          className="border-b border-dotted border-[var(--rule-color)] pb-2 last:border-b-0 last:pb-0"
                        >
                          <dt className="font-mono font-bold text-xs text-press-accent">
                            {item.metric}
                          </dt>
                          <dd className="font-serif text-xs text-ink-secondary leading-snug mt-0.5">
                            {item.label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </aside>
                </div>
              </div>

              {/* Redaction-bar interactive focus line */}
              <div className="group inline-flex flex-wrap items-center gap-2 px-3 py-2 border border-dashed border-[var(--rule-color)] bg-paper-elevated mb-7 font-mono text-xs">
                <Terminal className="w-3.5 h-3.5 text-press-secondary" />
                <span className="text-ink-muted uppercase tracking-wider">RESEARCH FOCUS:</span>
                <span tabIndex={0} className="redaction-reveal font-semibold">
                  MULTILINGUAL RAG • 8-BIT CPU SPEECH • 3D MOTION • APPSEC
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  onClick={() => soundEngine.playPaperRustle()}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-press-accent text-paper-elevated font-mono font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  <span>Inspect Projects</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playPaperRustle();
                    onOpenResume();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--rule-strong)] bg-paper-elevated text-ink-primary font-mono font-semibold text-xs uppercase tracking-widest hover:border-press-accent transition-colors"
                >
                  <FileText className="w-4 h-4 text-press-secondary" />
                  <span>View Resume</span>
                </button>

                <a
                  href={RESUME_PDF_PATH}
                  download={RESUME_DOWNLOAD_NAME}
                  onClick={() => soundEngine.playTypewriterTick()}
                  className="inline-flex items-center gap-2 px-4 py-3 border border-[var(--rule-color)] bg-paper-elevated text-ink-primary hover:border-press-secondary font-mono text-xs uppercase tracking-wider transition-colors"
                >
                  <Download className="w-4 h-4 text-press-accent" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </TornClipping>
        </div>

        {/* Side Column: Education & Direct Contact from Resume */}
        <div className="lg:col-span-4 space-y-6 lg:mt-8">
          <TornClipping
            clipVariant="all-edges-rip"
            tiltDeg={1.3}
            tapeCorners={['top-right']}
            stapled
            disableTilt={disableTilt}
          >
            <div className="p-6">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--rule-color)] pb-2.5 mb-4">
                <h2 className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-press-accent font-semibold">
                  <GraduationCap className="w-4 h-4" />
                  <span>EDUCATION</span>
                </h2>
                <span className="font-mono text-[10px] text-ink-muted">SPU // GSEB</span>
              </div>

              <div className="space-y-4">
                {EDUCATION_HISTORY.map((edu) => (
                  <div
                    key={edu.id}
                    className="border-b border-dotted border-[var(--rule-color)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-press-secondary mb-1">
                      {edu.badge}
                    </span>
                    <h3 className="font-display font-bold text-base sm:text-lg text-ink-primary leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="font-serif text-sm text-ink-secondary leading-snug">
                      {edu.institution}
                    </p>
                    <p className="font-mono text-[11px] text-ink-muted mt-1">{edu.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </TornClipping>

          <TornClipping
            clipVariant="jagged-strip"
            tiltDeg={-1.0}
            tapeCorners={['bottom-left']}
            disableTilt={disableTilt}
          >
            <div className="p-6">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-press-secondary font-semibold mb-3">
                RESUME CONTACT &amp; LINKS
              </h2>
              <ul className="space-y-2.5 font-mono text-xs">
                {CONTACT_LINKS.map((link) => (
                  <li
                    key={link.id}
                    className="flex items-center justify-between gap-2 border-b border-dotted border-[var(--rule-color)] pb-1.5 last:border-b-0 last:pb-0"
                  >
                    <span className="inline-flex items-center gap-1.5 text-ink-muted uppercase text-[10px] shrink-0">
                      {link.id === 'email' && <Mail className="w-3 h-3 text-press-accent" />}
                      {link.id === 'phone' && <Phone className="w-3 h-3 text-press-secondary" />}
                      {link.label}
                    </span>
                    {link.url ? (
                      <a
                        href={link.url}
                        download={link.id === 'portfolio' ? RESUME_DOWNLOAD_NAME : undefined}
                        target={link.url.startsWith('http') ? '_blank' : undefined}
                        rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-press-accent hover:underline truncate max-w-[190px]"
                      >
                        {link.handle}
                      </a>
                    ) : (
                      <span className="text-ink-secondary text-[11px]">Available on Request</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </TornClipping>
        </div>
      </div>
    </section>
  );
}
