/**
 * src/components/ui/AudioToggle.tsx
 * Web Audio API toggle (OFF by default) producing ultra-soft paper-rustle & key ticks.
 */

import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface AudioToggleProps {
  enabled: boolean;
  onToggle: (next: boolean) => void;
}

export function AudioToggle({ enabled, onToggle }: AudioToggleProps) {
  const handleClick = () => {
    const next = !enabled;
    soundEngine.setEnabled(next);
    if (next) {
      soundEngine.playPaperRustle();
    }
    onToggle(next);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute tactile press audio' : 'Enable subtle tactile press audio'}
      title={enabled ? 'Press Audio: ON' : 'Press Audio: OFF'}
      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--rule-color)] bg-paper-elevated text-ink-secondary hover:text-ink-primary hover:border-press-accent transition-colors font-mono text-[11px] uppercase tracking-wider"
    >
      {enabled ? (
        <Volume2 className="w-3.5 h-3.5 text-press-accent" />
      ) : (
        <VolumeX className="w-3.5 h-3.5" />
      )}
      <span className="hidden sm:inline">{enabled ? 'SFX ON' : 'SFX OFF'}</span>
    </button>
  );
}
