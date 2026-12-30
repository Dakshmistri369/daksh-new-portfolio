/**
 * src/components/sections/ContactSection.tsx
 * Direct Contact & Attached Resume Dossier coupon (no message/comment form).
 * Displays real resume details: email, phone, location, external profile slots,
 * View Full Resume modal trigger, and one-click PDF download.
 */

import { Download, Eye, Mail, MapPin, Phone, Scissors } from 'lucide-react';
import {
  CONTACT_LINKS,
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_PATH,
  SITE_PROFILE,
} from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="section-rip-reveal relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-10 max-w-5xl mx-auto"
    >
      <div className="relative press-paper-surface scissor-coupon p-6 sm:p-10 press-drop-shadow">
        <div className="paper-grain-overlay absolute inset-0" />

        <span
          aria-hidden="true"
          className="absolute -top-3.5 -left-3.5 bg-paper-void p-1 text-press-accent border border-[var(--rule-color)]"
        >
          <Scissors className="w-4 h-4 -rotate-45" />
        </span>
        <span
          aria-hidden="true"
          className="hidden sm:inline-flex items-center gap-1 absolute -top-3 right-6 bg-paper-void px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted"
        >
          ATTACHED RESUME &amp; DIRECT WIRE
        </span>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Details from Resume */}
          <div className="lg:col-span-6 space-y-5 lg:border-r lg:border-dashed lg:border-[var(--rule-color)] lg:pr-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-press-accent mb-1.5">
                DIRECT CONTACT DESK
              </p>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-ink-primary uppercase leading-tight">
                REACH {SITE_PROFILE.shortName}
              </h2>
            </div>

            <div className="space-y-3 font-serif text-sm sm:text-base text-ink-secondary">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-press-accent shrink-0" />
                <span>{SITE_PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-press-secondary shrink-0" />
                <a
                  href={`tel:${SITE_PROFILE.phone.replace(/\s+/g, '')}`}
                  className="text-ink-primary hover:text-press-accent transition-colors"
                >
                  {SITE_PROFILE.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-press-accent shrink-0" />
                <a
                  href={`mailto:${SITE_PROFILE.email}`}
                  className="text-ink-primary hover:text-press-accent transition-colors"
                >
                  {SITE_PROFILE.email}
                </a>
              </div>
            </div>

            <div className="border-t border-[var(--rule-color)] pt-4 space-y-2 font-mono text-xs">
              {CONTACT_LINKS.filter((l) => l.id === 'linkedin' || l.id === 'github').map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-2">
                  <span className="text-ink-secondary uppercase">{item.label}</span>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-press-accent hover:underline"
                    >
                      {item.handle}
                    </a>
                  ) : (
                    <span className="text-ink-muted">Available on Request</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Attached Resume Dossier Card */}
          <div className="lg:col-span-6 space-y-5">
            <div className="border border-[var(--rule-strong)] bg-paper-elevated p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--rule-color)] pb-2.5 mb-3">
                <span className="font-mono text-[11px] uppercase tracking-widest text-press-secondary font-semibold">
                  ATTACHED CURRICULUM VITAE
                </span>
                <span className="rubber-stamp text-press-accent">PDF READY</span>
              </div>

              <h3 className="font-display font-bold text-xl text-ink-primary">
                {SITE_PROFILE.name} — {SITE_PROFILE.roleHeadline}
              </h3>
              <p className="font-serif text-sm text-ink-secondary mt-2 leading-relaxed">
                Complete 1-page research &amp; engineering resume covering the Gujarati Voice RAG
                Advisory System, Orbit Atlas 3D Skill, Jarvise CPU Assistant, AgentGuard AI, full
                technical skills, B.Tech Computer Engineering at SPU, and hackathon finals.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playPaperRustle();
                    onOpenResume();
                  }}
                  className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[var(--rule-strong)] text-ink-primary font-mono font-semibold text-xs uppercase tracking-widest hover:border-press-accent transition-colors"
                >
                  <Eye className="w-4 h-4 text-press-secondary" />
                  <span>View Resume</span>
                </button>

                <a
                  href={RESUME_PDF_PATH}
                  download={RESUME_DOWNLOAD_NAME}
                  onClick={() => soundEngine.playPaperRustle()}
                  className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-press-accent text-paper-elevated font-mono font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
