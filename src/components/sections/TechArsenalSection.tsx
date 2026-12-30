/**
 * src/components/sections/TechArsenalSection.tsx
 * "TECHNICAL SKILLS — CLASSIFIED DIRECTORY"
 * Displays all technical skills from Mistri Daksh Ashokkumar's resume in vintage ledger tables.
 */

import { TECH_ARSENAL } from '../../data/portfolioData';
import { TornClipping } from '../ui/TornClipping';

interface TechArsenalSectionProps {
  disableTilt: boolean;
}

export function TechArsenalSection({ disableTilt }: TechArsenalSectionProps) {
  return (
    <section
      id="arsenal"
      className="section-rip-reveal relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <div className="border-y-2 border-[var(--rule-strong)] py-4 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-press-secondary mb-1.5">
            SECTION II // RESUME SKILLS DIRECTORY
          </p>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-ink-primary uppercase tracking-tight">
            TECHNICAL SKILLS — THE ARSENAL
          </h2>
        </div>
        <span className="rubber-stamp text-press-secondary press-stamp-slam">
          FULL STACK &amp; AI
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {TECH_ARSENAL.map((category, idx) => (
          <TornClipping
            key={category.id}
            clipVariant={idx % 2 === 0 ? 'top-rip' : 'bottom-rip'}
            tiltDeg={idx % 2 === 0 ? -0.5 : 0.6}
            tapeCorners={idx % 2 === 0 ? ['top-left'] : ['top-right']}
            stapled={idx >= 2}
            disableTilt={disableTilt}
          >
            <div className="p-6">
              <div className="flex items-baseline justify-between gap-2 border-b-2 border-[var(--rule-strong)] pb-2.5 mb-2">
                <h3 className="font-display font-bold text-2xl text-ink-primary uppercase">
                  {category.title}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-widest text-press-accent font-semibold">
                  {category.deskCode}
                </span>
              </div>
              <p className="font-serif italic text-xs sm:text-sm text-ink-secondary mb-4">
                {category.subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-2 border-b border-dotted border-[var(--rule-color)] py-1.5"
                  >
                    <span className="font-serif font-medium text-sm text-ink-primary">
                      {item.name}
                    </span>
                    <span className="font-mono text-[10px] tracking-wider uppercase text-press-secondary shrink-0">
                      [{item.tag}]
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </TornClipping>
        ))}
      </div>
    </section>
  );
}
