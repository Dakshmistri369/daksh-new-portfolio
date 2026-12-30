/**
 * src/components/ui/PageRipPreloader.tsx
 * Intro Page-Rip Preloader (<1.8s total, skippable, bypassed under prefers-reduced-motion).
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { SITE_PROFILE } from '../../data/portfolioData';

interface PageRipPreloaderProps {
  reducedMotion: boolean;
  onComplete: () => void;
}

const LEFT_TEAR_CLIP =
  'polygon(0% 0%, 51.5% 0%, 49% 6%, 52.2% 12%, 48.5% 19%, 52% 26%, 49% 33%, 52.5% 41%, 48.6% 49%, 52% 57%, 49% 65%, 52.4% 73%, 48.8% 81%, 52% 89%, 49.3% 95%, 51.2% 100%, 0% 100%)';

const RIGHT_TEAR_CLIP =
  'polygon(51.5% 0%, 100% 0%, 100% 100%, 51.2% 100%, 49.3% 95%, 52% 89%, 48.8% 81%, 52.4% 73%, 49% 65%, 52% 57%, 48.6% 49%, 52.5% 41%, 49% 33%, 52% 26%, 48.5% 19%, 52.2% 12%, 49% 6%)';

export function PageRipPreloader({ reducedMotion, onComplete }: PageRipPreloaderProps) {
  const [visible, setVisible] = useState(!reducedMotion);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setVisible(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion) {
      finish();
      return;
    }

    const leftEl = leftRef.current;
    const rightEl = rightRef.current;
    const seamEl = seamRef.current;
    if (!leftEl || !rightEl) {
      finish();
      return;
    }

    const tl = gsap.timeline({
      onComplete: finish,
    });

    tl.to(seamEl, { opacity: 1, duration: 0.18, delay: 0.35 })
      .to(
        leftEl,
        {
          xPercent: -102,
          rotateY: 38,
          rotateZ: -3.5,
          z: 140,
          opacity: 0.15,
          duration: 1.08,
          ease: 'power3.inOut',
        },
        0.46
      )
      .to(
        rightEl,
        {
          xPercent: 102,
          rotateY: -38,
          rotateZ: 3.5,
          z: 140,
          opacity: 0.15,
          duration: 1.08,
          ease: 'power3.inOut',
        },
        0.46
      )
      .to(
        seamEl,
        {
          opacity: 0,
          duration: 0.3,
        },
        0.65
      );

    const safetyTimer = window.setTimeout(finish, 1750);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        tl.kill();
        finish();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(safetyTimer);
      window.removeEventListener('keydown', onKey);
      tl.kill();
    };
  }, [reducedMotion, finish]);

  if (!visible) return null;

  const CoverSheet = () => (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-12 bg-paper-surface text-ink-primary relative select-none">
      <div className="absolute inset-0 paper-grain-overlay" />
      <div className="relative z-10 flex items-center justify-between border-y-2 border-[var(--rule-strong)] py-2 font-mono text-[10px] sm:text-xs tracking-widest uppercase text-ink-secondary">
        <span>{SITE_PROFILE.location}</span>
        <span>SPECIAL PRESS EDITION</span>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <p className="font-mono text-xs sm:text-sm tracking-[0.35em] uppercase text-press-accent mb-3">
          EXTRA! EXTRA! STOP THE PRESSES
        </p>
        <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[0.95] uppercase">
          {SITE_PROFILE.publicationName}
        </h1>
        <div className="mt-4 inline-flex items-center gap-3 border-t border-b border-[var(--rule-color)] py-1.5 px-4 font-mono text-xs tracking-widest uppercase text-ink-secondary">
          <span>{SITE_PROFILE.name}</span>
          <span>•</span>
          <span>{SITE_PROFILE.roleHeadline}</span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[var(--rule-color)] pt-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
        <span>PRINTING ARCHIVE // 3D DOSSIER</span>
        <span>TEARING EDITION OPEN...</span>
      </div>
    </div>
  );

  return (
    <div
      role="dialog"
      aria-label="Opening newspaper edition animation"
      className="fixed inset-0 z-[100] overflow-hidden"
      style={{ perspective: '1400px' }}
    >
      <div
        ref={leftRef}
        className="absolute inset-0 will-change-transform shadow-2xl"
        style={{
          clipPath: LEFT_TEAR_CLIP,
          transformOrigin: 'left center',
          transformStyle: 'preserve-3d',
          filter: 'drop-shadow(12px 0 24px rgba(0,0,0,0.65))',
        }}
      >
        <CoverSheet />
      </div>

      <div
        ref={rightRef}
        className="absolute inset-0 will-change-transform shadow-2xl"
        style={{
          clipPath: RIGHT_TEAR_CLIP,
          transformOrigin: 'right center',
          transformStyle: 'preserve-3d',
          filter: 'drop-shadow(-12px 0 24px rgba(0,0,0,0.65))',
        }}
      >
        <CoverSheet />
      </div>

      <div
        ref={seamRef}
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] opacity-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, transparent, var(--accent-primary) 20%, var(--accent-secondary) 80%, transparent)',
          boxShadow: '0 0 18px var(--accent-primary)',
        }}
      />

      <button
        type="button"
        onClick={finish}
        className="fixed bottom-6 right-6 z-[110] px-4 py-2 bg-paper-elevated border border-[var(--rule-strong)] text-ink-primary font-mono text-xs uppercase tracking-widest hover:border-press-accent transition-colors"
      >
        Skip Rip →
      </button>
    </div>
  );
}
