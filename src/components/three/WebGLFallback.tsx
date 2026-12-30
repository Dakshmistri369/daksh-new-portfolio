/**
 * src/components/three/WebGLFallback.tsx
 * React ErrorBoundary + CSS 3D layered newsprint fallback when Light 3D mode is active
 * or when WebGL is unavailable.
 */

import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.warn('WebGL scene recovered via CSS 3D fallback:', error.message, info.componentStack);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function WebGLFallbackBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      style={{ perspective: '1100px' }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 28%, rgba(176,42,42,0.08), transparent 45%), radial-gradient(circle at 18% 72%, rgba(27,54,93,0.08), transparent 42%)',
        }}
      />

      <div
        className="hidden md:block absolute -right-12 top-20 w-72 h-96 press-paper-surface clip-all-edges-rip opacity-60"
        style={{
          transform: 'rotateY(-18deg) rotateX(10deg) rotateZ(7deg)',
          border: '1px solid var(--rule-color)',
        }}
      >
        <div className="p-5 font-mono text-[10px] tracking-widest uppercase text-ink-muted border-b border-[var(--rule-color)]">
          ARCHIVAL SHEET // AI RESEARCH
        </div>
        <div className="p-5 space-y-2.5 opacity-55">
          <div className="h-3 w-4/5 bg-[var(--ink-secondary)]" />
          <div className="h-2 w-full bg-[var(--ink-muted)]" />
          <div className="h-2 w-5/6 bg-[var(--ink-muted)]" />
          <div className="h-20 w-full halftone-dots text-press-secondary opacity-40 mt-3" />
        </div>
      </div>

      <div
        className="hidden lg:block absolute left-8 bottom-16 w-56 h-72 press-paper-surface clip-corner-tear opacity-50"
        style={{
          transform: 'rotateY(16deg) rotateX(8deg) rotateZ(-9deg)',
          border: '1px solid var(--rule-color)',
        }}
      >
        <div className="p-4 font-mono text-[10px] tracking-widest uppercase text-press-accent border-b border-[var(--rule-color)]">
          PRESS PROOF // RAG &amp; 3D
        </div>
      </div>
    </div>
  );
}
