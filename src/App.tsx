/**
 * src/App.tsx
 * Root orchestrator for DAKSH MISTRI — AI Research Engineer portfolio.
 * Light newsprint aesthetic, live 3D WebGL newspaper scene, Lenis + GSAP ScrollTrigger
 * (pausing Lenis cleanly while modals are open so modal wheel scrolling always works),
 * CaseFileModal, and ResumeModal.
 */

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { ProjectCaseFile } from './data/portfolioData';
import { WebGLFallbackBackdrop } from './components/three/WebGLFallback';
import { MastheadNav } from './components/ui/MastheadNav';
import { PageRipPreloader } from './components/ui/PageRipPreloader';
import { TornClipDefs } from './components/ui/TornClipDefs';
import { CaseFileModal } from './components/ui/CaseFileModal';
import { ResumeModal } from './components/ui/ResumeModal';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { TechArsenalSection } from './components/sections/TechArsenalSection';
import { TimelineSection } from './components/sections/TimelineSection';
import { InteractiveDeskSection } from './components/sections/InteractiveDeskSection';
import { ContactSection } from './components/sections/ContactSection';
import { FooterSection } from './components/sections/FooterSection';

const NewspaperScene = lazy(() =>
  import('./components/three/NewspaperScene').then((mod) => ({
    default: mod.NewspaperScene,
  }))
);

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseFile | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.section-rip-reveal').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 24 },
          {
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.press-stamp-slam').forEach((stamp) => {
        gsap.fromTo(
          stamp,
          { scale: 1.45, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.42,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: stamp,
              start: 'top 96%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const anyModalOpen = resumeOpen || Boolean(selectedProject);
    if (!lenisRef.current) return;
    if (anyModalOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [resumeOpen, selectedProject]);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-paper-void text-ink-primary">
      <TornClipDefs />

      <div aria-hidden="true" className="fixed inset-0 paper-grain-overlay z-[5]" />

      {!preloaderDone && (
        <PageRipPreloader
          reducedMotion={reducedMotion}
          onComplete={() => setPreloaderDone(true)}
        />
      )}

      <Suspense fallback={<WebGLFallbackBackdrop />}>
        <NewspaperScene reducedMotion={reducedMotion} />
      </Suspense>

      <MastheadNav
        audioEnabled={audioEnabled}
        onToggleAudio={setAudioEnabled}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content" className="relative z-10">
        <HeroSection
          disableTilt={reducedMotion}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ProjectsSection
          onSelectProject={(proj) => setSelectedProject(proj)}
          disableTilt={reducedMotion}
        />
        <TechArsenalSection disableTilt={reducedMotion} />
        <TimelineSection disableTilt={reducedMotion} />
        <InteractiveDeskSection />
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <FooterSection />

      <CaseFileModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <Analytics />
    </div>
  );
}

export default App;
