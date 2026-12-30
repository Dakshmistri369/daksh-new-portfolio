/**
 * src/components/ui/TornClipping.tsx
 * Reusable torn-edge newspaper clipping with layered deckled backing sheet for physical thickness,
 * serrated masking tape corners, punched staples, and CSS 3D pointer hover tilt.
 */

import { useRef, useState, type ReactNode } from 'react';
import type { ClipVariant } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

const CLIP_CLASS_MAP: Record<ClipVariant, string> = {
  'top-rip': 'clip-top-rip',
  'bottom-rip': 'clip-bottom-rip',
  'all-edges-rip': 'clip-all-edges-rip',
  'corner-tear': 'clip-corner-tear',
  'jagged-strip': 'clip-jagged-strip',
};

interface TornClippingProps {
  children: ReactNode;
  clipVariant?: ClipVariant;
  tiltDeg?: number;
  tapeCorners?: ('top-left' | 'top-right' | 'bottom-left' | 'bottom-right')[];
  stapled?: boolean;
  interactive?: boolean;
  disableTilt?: boolean;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function TornClipping({
  children,
  clipVariant = 'all-edges-rip',
  tiltDeg = 0,
  tapeCorners = ['top-left', 'top-right'],
  stapled = false,
  interactive = false,
  disableTilt = false,
  className = '',
  onClick,
  ariaLabel,
}: TornClippingProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [hoverTilt, setHoverTilt] = useState({ rx: 0, ry: 0, glint: -15, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disableTilt || e.pointerType === 'touch' || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    setHoverTilt({
      rx: -ny * 4.5,
      ry: nx * 5.5,
      glint: nx * 35,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setHoverTilt({ rx: 0, ry: 0, glint: -15, active: false });
  };

  const transformStyle = disableTilt
    ? `rotate(${tiltDeg}deg)`
    : `perspective(1000px) rotateX(${hoverTilt.rx}deg) rotateY(${hoverTilt.ry}deg) rotateZ(${
        hoverTilt.active ? tiltDeg * 0.35 : tiltDeg
      }deg) translateY(${hoverTilt.active ? '-5px' : '0px'})`;

  const clipClass = CLIP_CLASS_MAP[clipVariant];

  const innerContent = (
    <>
      {/* Offset aged backing sheet simulating torn paper layer thickness */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-x-[3px] translate-y-[4px] press-paper-backing ${clipClass} opacity-85 pointer-events-none transition-transform duration-200 ${
          hoverTilt.active ? 'translate-x-[5px] translate-y-[7px]' : ''
        }`}
      />

      {/* Serrated Crêpe Masking Tape Corners */}
      {tapeCorners.includes('top-left') && (
        <span
          aria-hidden="true"
          className="masking-tape absolute -top-2.5 left-5 z-30 w-14 h-5 -rotate-12 pointer-events-none"
          style={{ ['--glint-x' as string]: `${hoverTilt.glint}%` }}
        />
      )}
      {tapeCorners.includes('top-right') && (
        <span
          aria-hidden="true"
          className="masking-tape absolute -top-2.5 right-5 z-30 w-14 h-5 rotate-12 pointer-events-none"
          style={{ ['--glint-x' as string]: `${hoverTilt.glint}%` }}
        />
      )}
      {tapeCorners.includes('bottom-left') && (
        <span
          aria-hidden="true"
          className="masking-tape absolute -bottom-2.5 left-6 z-30 w-12 h-4 rotate-6 pointer-events-none"
          style={{ ['--glint-x' as string]: `${hoverTilt.glint}%` }}
        />
      )}
      {tapeCorners.includes('bottom-right') && (
        <span
          aria-hidden="true"
          className="masking-tape absolute -bottom-2.5 right-6 z-30 w-12 h-4 -rotate-6 pointer-events-none"
          style={{ ['--glint-x' as string]: `${hoverTilt.glint}%` }}
        />
      )}

      {/* Punched Metallic Press Staple */}
      {stapled && (
        <span
          aria-hidden="true"
          className="press-staple absolute top-2.5 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
        />
      )}

      {/* Primary Clipped Newsprint Sheet */}
      <div
        className={`relative z-10 press-paper-surface border border-[var(--rule-color)] ${clipClass} transition-colors duration-300 group-hover:border-[var(--rule-strong)]`}
      >
        <div className="paper-grain-overlay absolute inset-0 z-10" />
        <div className="relative z-20">{children}</div>
      </div>
    </>
  );

  if (interactive && onClick) {
    return (
      <div
        ref={wrapperRef}
        className={`group relative press-drop-shadow transition-transform duration-200 ease-out will-change-transform ${className}`}
        style={{ transform: transformStyle }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <button
          type="button"
          onClick={() => {
            soundEngine.playPaperRustle();
            onClick();
          }}
          aria-label={ariaLabel}
          data-interactive="true"
          className="w-full h-full text-left relative focus-visible:outline-2"
        >
          {innerContent}
        </button>
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      className={`group relative press-drop-shadow transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{ transform: transformStyle }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {innerContent}
    </div>
  );
}
