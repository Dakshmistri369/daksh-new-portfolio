/**
 * src/components/ui/MastheadNav.tsx
 * Editorial masthead navigation with Skip-to-Content landmark, responsive menu drawer,
 * live IST clock, Resume trigger, and Web Audio SFX toggle.
 */

import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { formatISTClock, SITE_PROFILE } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';
import { AudioToggle } from './AudioToggle';

interface MastheadNavProps {
  audioEnabled: boolean;
  onToggleAudio: (next: boolean) => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { label: 'Profile', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#arsenal' },
  { label: 'Hackathons', href: '#timeline' },
  { label: 'Desk', href: '#desk' },
  { label: 'Resume & Contact', href: '#contact' },
];

export function MastheadNav({
  audioEnabled,
  onToggleAudio,
  onOpenResume,
}: MastheadNavProps) {
  const [clock, setClock] = useState(() => formatISTClock());
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClock(formatISTClock());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleLinkClick = () => {
    soundEngine.playTypewriterTick();
    setMobileNavOpen(false);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2 focus:bg-paper-elevated focus:border-2 focus:border-press-secondary focus:text-ink-primary focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--rule-color)] bg-paper-surface/95 backdrop-blur-md shadow-sm">
        <div className="px-4 sm:px-6 lg:px-10 py-3 max-w-7xl mx-auto flex items-center justify-between gap-3">
          <a
            href="#hero"
            onClick={handleLinkClick}
            className="group flex items-baseline gap-2.5 shrink-0"
          >
            <span className="font-display font-black text-lg sm:text-2xl tracking-tight text-ink-primary group-hover:text-press-accent transition-colors">
              {SITE_PROFILE.publicationName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="font-mono text-[11px] uppercase tracking-widest text-ink-secondary hover:text-press-accent transition-colors border-b border-transparent hover:border-press-accent py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Clock, Resume, SFX & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <span
              className="hidden sm:inline tabular-nums font-mono text-[11px] uppercase tracking-wider text-ink-secondary pr-1"
              aria-label="Live India Standard Time"
            >
              {clock}
            </span>

            <button
              type="button"
              onClick={() => {
                soundEngine.playPaperRustle();
                onOpenResume();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--rule-strong)] bg-paper-elevated text-press-accent hover:bg-press-accent hover:text-paper-elevated transition-colors font-mono font-semibold text-[11px] uppercase tracking-wider"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            <AudioToggle enabled={audioEnabled} onToggle={onToggleAudio} />

            <button
              type="button"
              onClick={() => {
                soundEngine.playTypewriterTick();
                setMobileNavOpen((prev) => !prev);
              }}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-section-nav"
              aria-label={mobileNavOpen ? 'Close section menu' : 'Open section menu'}
              className="lg:hidden inline-flex items-center justify-center p-1.5 border border-[var(--rule-color)] bg-paper-elevated text-ink-primary hover:border-press-accent transition-colors"
            >
              {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Section Drawer */}
        {mobileNavOpen && (
          <nav
            id="mobile-section-nav"
            aria-label="Mobile section navigation"
            className="lg:hidden border-t border-[var(--rule-color)] bg-paper-elevated px-4 py-3"
          >
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block px-3 py-2 border border-[var(--rule-color)] font-mono text-[11px] uppercase tracking-wider text-ink-primary hover:border-press-accent hover:text-press-accent transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
