/**
 * src/components/sections/FooterSection.tsx
 * Broadsheet Press Colophon & Resume Contact Sign-off.
 */

import { ArrowUp, Download } from 'lucide-react';
import {
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_PATH,
  SITE_PROFILE,
} from '../../data/portfolioData';

export function FooterSection() {
  return (
    <footer className="relative z-10 border-t-2 border-[var(--rule-strong)] bg-paper-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[var(--rule-color)]">
          <div>
            <p className="font-display font-black text-2xl text-ink-primary uppercase tracking-tight">
              {SITE_PROFILE.publicationName}
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-secondary mt-1">
              {SITE_PROFILE.name} • {SITE_PROFILE.roleHeadline} • {SITE_PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_DOWNLOAD_NAME}
              className="inline-flex items-center gap-2 px-4 py-2 bg-press-accent text-paper-elevated font-mono font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </a>

            <a
              href="#hero"
              className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--rule-strong)] font-mono text-xs uppercase tracking-widest text-ink-primary hover:border-press-accent transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          <span>
            © 2026 {SITE_PROFILE.name}. Built with React 19, Three.js, GSAP &amp; Procedural Canvas Textures.
          </span>

          <div className="flex flex-wrap items-center gap-4">
            <a href={`mailto:${SITE_PROFILE.email}`} className="text-press-accent hover:underline">
              {SITE_PROFILE.email}
            </a>
            <a
              href={`tel:${SITE_PROFILE.phone.replace(/\s+/g, '')}`}
              className="text-ink-secondary hover:text-press-secondary"
            >
              {SITE_PROFILE.phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
