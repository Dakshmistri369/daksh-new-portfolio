/**
 * src/components/sections/TimelineSection.tsx
 * "ACHIEVEMENTS & HACKATHONS" — Chronicle of competitions & engineering sprints from the resume.
 */

import { Award } from 'lucide-react';
import { ACHIEVEMENTS_LIST } from '../../data/portfolioData';
import { TornClipping } from '../ui/TornClipping';

interface TimelineSectionProps {
  disableTilt: boolean;
}

export function TimelineSection({ disableTilt }: TimelineSectionProps) {
  return (
    <section
      id="timeline"
      className="section-rip-reveal relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <div className="border-y-2 border-[var(--rule-strong)] py-4 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-press-accent mb-1.5">
            SECTION III // COMPETITION CHRONICLE
          </p>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-ink-primary uppercase tracking-tight">
            ACHIEVEMENTS &amp; HACKATHONS
          </h2>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-secondary">
          <Award className="w-4 h-4 text-press-secondary" />
          <span>STATE &amp; UNIVERSITY HACKATHONS</span>
        </span>
      </div>

      <div className="relative space-y-6 md:pl-8 md:border-l-2 md:border-dashed md:border-[var(--rule-strong)]">
        {ACHIEVEMENTS_LIST.map((item, idx) => (
          <div key={item.id} className="relative">
            <span
              aria-hidden="true"
              className="hidden md:block absolute -left-[41px] top-8 w-4 h-4 rotate-45 border-2 border-press-accent bg-paper-void"
            />

            <TornClipping
              clipVariant={idx % 2 === 0 ? 'all-edges-rip' : 'corner-tear'}
              tiltDeg={idx % 2 === 0 ? -0.45 : 0.45}
              tapeCorners={idx % 2 === 0 ? ['top-left'] : ['top-right']}
              disableTilt={disableTilt}
            >
              <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="text-press-accent font-bold">{item.date}</span>
                    <span className="text-ink-muted">//</span>
                    <span className="text-ink-secondary">{item.wireCode}</span>
                    <span className="rubber-stamp text-press-secondary press-stamp-slam">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-ink-primary">
                    {item.headline}
                  </h3>

                  <p className="font-serif text-sm sm:text-base text-ink-secondary leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="flex flex-wrap md:flex-col md:items-end gap-1.5 shrink-0">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 border border-[var(--rule-color)] bg-paper-elevated font-mono text-[10px] uppercase tracking-wider text-ink-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </TornClipping>
          </div>
        ))}
      </div>
    </section>
  );
}
