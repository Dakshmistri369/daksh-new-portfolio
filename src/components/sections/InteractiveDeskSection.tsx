/**
 * src/components/sections/InteractiveDeskSection.tsx
 * Authentic archival cutting-mat drafting board where visitors can drag or keyboard-nudge
 * 4 pinned research benchmark clippings with automatic z-index stacking.
 */

import { useEffect, useRef, useState } from 'react';
import { Move, RotateCcw } from 'lucide-react';
import { DESK_NOTES, type DeskNote } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

interface NoteState extends DeskNote {
  x: number;
  y: number;
  z: number;
}

function createInitialNotes(): NoteState[] {
  return DESK_NOTES.map((note, idx) => ({
    ...note,
    x: note.initialX,
    y: note.initialY,
    z: idx + 1,
  }));
}

export function InteractiveDeskSection() {
  const [notes, setNotes] = useState<NoteState[]>(() => createInitialNotes());
  const [activeId, setActiveId] = useState<string | null>(null);
  const topZRef = useRef(DESK_NOTES.length + 1);
  const deskRef = useRef<HTMLDivElement>(null);
  const dragOffsetRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });

  const bringToFront = (id: string) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, z: nextZ } : n)));
  };

  const nudgeNote = (id: string, dx: number, dy: number) => {
    const deskW = deskRef.current?.clientWidth ?? 900;
    const deskH = deskRef.current?.clientHeight ?? 440;
    const maxW = Math.max(deskW - 264, 40);
    const maxH = Math.max(deskH - 185, 40);
    bringToFront(id);
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              x: Math.min(Math.max(n.x + dx, 16), maxW),
              y: Math.min(Math.max(n.y + dy, 20), maxH),
            }
          : n
      )
    );
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, note: NoteState) => {
    if (!deskRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const deskRect = deskRef.current.getBoundingClientRect();
    dragOffsetRef.current = {
      dx: e.clientX - deskRect.left - note.x,
      dy: e.clientY - deskRect.top - note.y,
    };
    setActiveId(note.id);
    bringToFront(note.id);
    soundEngine.playPaperRustle();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>, id: string) => {
    if (activeId !== id || !deskRef.current) return;
    const deskRect = deskRef.current.getBoundingClientRect();
    const maxW = Math.max(deskRect.width - 264, 40);
    const maxH = Math.max(deskRect.height - 185, 40);

    const nextX = Math.min(Math.max(e.clientX - deskRect.left - dragOffsetRef.current.dx, 16), maxW);
    const nextY = Math.min(Math.max(e.clientY - deskRect.top - dragOffsetRef.current.dy, 20), maxH);

    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, x: nextX, y: nextY } : n))
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeId) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if already released
      }
      setActiveId(null);
    }
  };

  const resetPinboard = () => {
    topZRef.current = DESK_NOTES.length + 1;
    setNotes(clampNotesToDesk(createInitialNotes()));
    soundEngine.playPaperRustle();
  };

  const clampNotesToDesk = (list: NoteState[]): NoteState[] => {
    const deskW = deskRef.current?.clientWidth ?? 1160;
    const deskH = deskRef.current?.clientHeight ?? 440;
    const maxW = Math.max(deskW - 268, 16);
    const maxH = Math.max(deskH - 185, 24);
    return list.map((n) => ({
      ...n,
      x: Math.min(Math.max(n.x, 16), maxW),
      y: Math.min(Math.max(n.y, 28), maxH),
    }));
  };

  useEffect(() => {
    const syncBounds = () => {
      if (!deskRef.current || deskRef.current.clientWidth === 0) return;
      setNotes((prev) => clampNotesToDesk(prev));
    };
    syncBounds();
    window.addEventListener('resize', syncBounds);
    return () => window.removeEventListener('resize', syncBounds);
  }, []);

  const pinColorMap: Record<DeskNote['pinColor'], { fill: string; highlight: string }> = {
    gold: { fill: '#b8861d', highlight: '#f2d37c' },
    cyan: { fill: '#183661', highlight: '#5b8fd9' },
    crimson: { fill: '#a32626', highlight: '#e36b6b' },
  };

  return (
    <section
      id="desk"
      className="section-rip-reveal relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <div className="border-y-2 border-[var(--rule-strong)] py-4 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-press-secondary mb-1.5">
            SECTION IV // RESEARCH BENCHMARK PINBOARD
          </p>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-ink-primary uppercase tracking-tight">
            THE PINNED SCRAPBOARD
          </h2>
        </div>

        <button
          type="button"
          onClick={resetPinboard}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[var(--rule-color)] bg-paper-elevated text-ink-primary font-mono text-xs uppercase tracking-wider hover:border-press-accent transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Notes</span>
        </button>
      </div>

      {/* Realistic Archival Cutting Mat Pinboard */}
      <div
        ref={deskRef}
        className="hidden md:block relative h-[440px] border-2 border-[#313e37] overflow-hidden shadow-inner"
        style={{
          backgroundColor: '#25352d',
          backgroundImage: `
            radial-gradient(ellipse at 50% 35%, rgba(255,250,236,0.08) 0%, transparent 65%),
            linear-gradient(rgba(232,226,208,0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(232,226,208,0.12) 1px, transparent 1px),
            linear-gradient(rgba(232,226,208,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(232,226,208,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 64px 64px, 64px 64px, 16px 16px, 16px 16px',
        }}
      >
        {/* Top Cutting Mat Ruler Scale */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-6 border-b border-[rgba(232,226,208,0.22)] flex items-center justify-between px-4 font-mono text-[9px] tracking-widest text-[rgba(232,226,208,0.65)] pointer-events-none select-none"
        >
          <span>00 CM</span>
          <span>10</span>
          <span>20</span>
          <span>30</span>
          <span>40</span>
          <span>50</span>
          <span>60 CM // ARCHIVAL MAT</span>
        </div>

        <div className="absolute bottom-3 right-4 z-0 font-mono text-[10px] uppercase tracking-widest text-[rgba(232,226,208,0.72)] inline-flex items-center gap-1.5 pointer-events-none">
          <Move className="w-3.5 h-3.5" />
          <span>Drag or focus + Arrow keys to move pinned clippings</span>
        </div>

        {notes.map((note) => {
          const isDragging = activeId === note.id;
          const pin = pinColorMap[note.pinColor];
          return (
            <div
              key={note.id}
              role="button"
              tabIndex={0}
              data-interactive="true"
              aria-label={`Pinned research note: ${note.title}. Press Enter to bring forward or arrow keys to move.`}
              onPointerDown={(e) => handlePointerDown(e, note)}
              onPointerMove={(e) => handlePointerMove(e, note.id)}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={(e) => {
                const step = 16;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  bringToFront(note.id);
                  soundEngine.playPaperRustle();
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  nudgeNote(note.id, step, 0);
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  nudgeNote(note.id, -step, 0);
                } else if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  nudgeNote(note.id, 0, step);
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  nudgeNote(note.id, 0, -step);
                }
              }}
              className="absolute w-64 select-none touch-none cursor-grab active:cursor-grabbing focus-visible:outline-2"
              style={{
                left: 0,
                top: 0,
                zIndex: note.z,
                filter: isDragging
                  ? 'drop-shadow(0 18px 24px rgba(0,0,0,0.48))'
                  : 'drop-shadow(0 8px 14px rgba(0,0,0,0.36))',
                transform: `translate3d(${note.x}px, ${note.y}px, 0) rotate(${
                  isDragging ? 0 : note.rotation
                }deg) scale(${isDragging ? 1.03 : 1})`,
                transition: isDragging ? 'none' : 'transform 0.18s ease-out, filter 0.18s ease-out',
              }}
            >
              {/* Domed 3D Pushpin with Cast Pin Shadow */}
              <span
                aria-hidden="true"
                className="absolute -top-1.5 left-1/2 -translate-x-1/2 translate-x-1.5 translate-y-1.5 z-20 w-4 h-4 rounded-full bg-black/45 blur-[1.5px]"
              />
              <span
                aria-hidden="true"
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-30 w-4 h-4 rounded-full border border-black/35 shadow-md"
                style={{
                  background: `radial-gradient(circle at 32% 30%, ${pin.highlight}, ${pin.fill} 72%)`,
                }}
              />

              <div className="press-paper-surface border border-[var(--rule-strong)] clip-all-edges-rip p-4 pt-5 relative">
                <div className="paper-grain-overlay absolute inset-0" />
                <div className="relative z-10">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-press-accent font-semibold">
                    {note.stamp}
                  </span>
                  <h3 className="font-display font-bold text-lg text-ink-primary mt-0.5 mb-1.5">
                    {note.title}
                  </h3>
                  <p className="font-serif text-xs leading-relaxed text-ink-secondary mb-3">
                    {note.body}
                  </p>
                  <span className="block border-t border-dotted border-[var(--rule-color)] pt-1.5 font-mono text-[9px] uppercase tracking-widest text-ink-muted">
                    {note.footnote}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Responsive Mobile Note Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
        {DESK_NOTES.map((note) => (
          <div
            key={note.id}
            className="press-paper-surface border border-[var(--rule-color)] clip-all-edges-rip p-4"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-press-accent font-semibold">
              {note.stamp}
            </span>
            <h3 className="font-display font-bold text-lg text-ink-primary mt-1 mb-1">
              {note.title}
            </h3>
            <p className="font-serif text-xs leading-relaxed text-ink-secondary mb-2">
              {note.body}
            </p>
            <span className="font-mono text-[9px] uppercase tracking-widest text-ink-muted">
              {note.footnote}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
