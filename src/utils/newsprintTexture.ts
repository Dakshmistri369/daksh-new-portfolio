/**
 * src/utils/newsprintTexture.ts
 * Procedural HTML5 CanvasTexture generator for 3D torn newsprint sheets.
 * Paints true irregular jagged torn-edge alpha masks, deckled fiber rims, fold creases,
 * halftone engravings, multi-column typography, and ink stamps.
 */

import * as THREE from 'three';

export interface NewsprintSheetOptions {
  variant: 'frontpage' | 'editorial' | 'classifieds' | 'casefile';
  headline: string;
  kicker: string;
  stamp?: string;
  seed?: number;
}

function createSeededRng(seed: number): () => number {
  let s = Math.floor(seed * 9973) + 1337;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function buildTornPolygon(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  rng: () => number
): void {
  const margin = 18;
  const amp = 11;
  const stepsX = 28;
  const stepsY = 36;

  ctx.beginPath();
  // Top edge
  for (let i = 0; i <= stepsX; i++) {
    const x = margin + ((width - margin * 2) * i) / stepsX;
    const y = margin + (rng() - 0.5) * amp * 1.4;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  // Right edge
  for (let i = 1; i <= stepsY; i++) {
    const x = width - margin + (rng() - 0.5) * amp * 1.5;
    const y = margin + ((height - margin * 2) * i) / stepsY;
    ctx.lineTo(x, y);
  }
  // Bottom edge
  for (let i = stepsX - 1; i >= 0; i--) {
    const x = margin + ((width - margin * 2) * i) / stepsX;
    const y = height - margin + (rng() - 0.5) * amp * 1.5;
    ctx.lineTo(x, y);
  }
  // Left edge
  for (let i = stepsY - 1; i >= 1; i--) {
    const x = margin + (rng() - 0.5) * amp * 1.4;
    const y = margin + ((height - margin * 2) * i) / stepsY;
    ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function createNewsprintTexture(options: NewsprintSheetOptions): THREE.CanvasTexture {
  const width = 512;
  const height = 680;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const rng = createSeededRng(options.seed ?? options.headline.length * 1.7);

  // Transparent background outside the torn silhouette
  ctx.clearRect(0, 0, width, height);

  // Construct ragged torn edge path
  buildTornPolygon(ctx, width, height, rng);

  // Deckled paper-fiber rim along the tear line before clipping
  ctx.save();
  ctx.strokeStyle = '#dfd2b8';
  ctx.lineWidth = 6;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.clip();

  const paperBg = '#f2eadb';
  const paperAlt = '#e6dcc6';
  const ink = '#171513';
  const mutedInk = '#4c453d';
  const accent = '#a32626';
  const secondary = '#183661';

  // 1. Base aged newsprint parchment
  ctx.fillStyle = paperBg;
  ctx.fillRect(0, 0, width, height);

  // Subtle cellulose fibers & aging specks
  for (let i = 0; i < 2800; i++) {
    const x = rng() * width;
    const y = rng() * height;
    const alpha = rng() * 0.05;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,252,244,${alpha})` : `rgba(48,36,20,${alpha * 1.5})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  // Aged oxidation gradient near sheet edges
  const edgePatina = ctx.createRadialGradient(
    width * 0.5,
    height * 0.48,
    width * 0.25,
    width * 0.5,
    height * 0.5,
    width * 0.72
  );
  edgePatina.addColorStop(0, 'rgba(255, 250, 240, 0.16)');
  edgePatina.addColorStop(1, 'rgba(138, 108, 66, 0.18)');
  ctx.fillStyle = edgePatina;
  ctx.fillRect(0, 0, width, height);

  // Center fold crease
  const foldGrad = ctx.createLinearGradient(width * 0.46, 0, width * 0.54, 0);
  foldGrad.addColorStop(0, 'rgba(0,0,0,0)');
  foldGrad.addColorStop(0.47, 'rgba(65,48,28,0.13)');
  foldGrad.addColorStop(0.51, 'rgba(255,252,244,0.22)');
  foldGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = foldGrad;
  ctx.fillRect(width * 0.46, 0, width * 0.08, height);

  const pad = 36;

  // 2. Top broadsheet double rule & kicker
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(pad, 44);
  ctx.lineTo(width - pad, 44);
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.font = 'bold 12px "IBM Plex Mono", monospace';
  ctx.fillText(options.kicker.toUpperCase(), pad, 64);

  ctx.fillStyle = mutedInk;
  ctx.font = '11px "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('AI RESEARCH', width - pad, 64);
  ctx.textAlign = 'left';

  ctx.strokeStyle = mutedInk;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad, 74);
  ctx.lineTo(width - pad, 74);
  ctx.stroke();

  // 3. Headline
  ctx.fillStyle = ink;
  ctx.font =
    options.variant === 'frontpage'
      ? '900 32px "Playfair Display", Georgia, serif'
      : '800 27px "Playfair Display", Georgia, serif';

  const words = options.headline.split(' ');
  let line = '';
  let y = 114;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > width - pad * 2) {
      ctx.fillText(line, pad, y);
      line = words[i];
      y += 37;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, pad, y);
    y += 20;
  }

  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, y);
  ctx.lineTo(width - pad, y);
  ctx.stroke();
  y += 18;

  // 4. Halftone press-plate box
  const plateHeight = options.variant === 'frontpage' ? 155 : 126;
  ctx.fillStyle = paperAlt;
  ctx.fillRect(pad, y, width - pad * 2, plateHeight);
  ctx.strokeStyle = mutedInk;
  ctx.lineWidth = 1;
  ctx.strokeRect(pad, y, width - pad * 2, plateHeight);

  ctx.fillStyle = 'rgba(24, 54, 97, 0.25)';
  for (let hx = pad + 10; hx < width - pad - 10; hx += 9) {
    for (let hy = y + 10; hy < y + plateHeight - 10; hy += 9) {
      const dist = Math.hypot(hx - width * 0.5, hy - (y + plateHeight * 0.5));
      const r = Math.max(0.7, 3.1 - dist / 46);
      ctx.beginPath();
      ctx.arc(hx, hy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = secondary;
  ctx.font = 'bold 12px "IBM Plex Mono", monospace';
  ctx.fillText('ARCHIVAL PRESS PLATE // BENCHMARK', pad + 12, y + plateHeight - 14);

  y += plateHeight + 22;

  // 5. Multi-column newspaper body blocks
  const cols = options.variant === 'classifieds' ? 3 : 2;
  const colGap = 16;
  const colWidth = (width - pad * 2 - colGap * (cols - 1)) / cols;

  for (let c = 0; c < cols; c++) {
    const colX = pad + c * (colWidth + colGap);

    if (c > 0) {
      ctx.strokeStyle = 'rgba(23,21,19,0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(colX - colGap / 2, y);
      ctx.lineTo(colX - colGap / 2, height - 48);
      ctx.stroke();
    }

    ctx.fillStyle = accent;
    ctx.font = 'bold 10.5px "IBM Plex Mono", monospace';
    ctx.fillText(`COL. 0${c + 1} // DISPATCH`, colX, y + 8);

    for (let row = 0; row < 16; row++) {
      const lineY = y + 24 + row * 12;
      if (lineY > height - 48) break;
      const fillRatio = row === 15 ? 0.52 : 0.82 + Math.sin(row * 2.1 + c) * 0.14;
      ctx.fillStyle = row % 5 === 0 ? ink : mutedInk;
      ctx.globalAlpha = row % 5 === 0 ? 0.62 : 0.34;
      ctx.fillRect(colX, lineY, colWidth * fillRatio, 4.2);
    }
    ctx.globalAlpha = 1;
  }

  // 6. Distressed stamp badge
  if (options.stamp) {
    ctx.save();
    ctx.translate(width - 135, 118);
    ctx.rotate(-0.14);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(-62, -17, 124, 34);
    ctx.fillStyle = accent;
    ctx.font = 'bold 14px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(options.stamp, 0, 1);
    ctx.restore();
  }

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
