import React, { useEffect, useRef } from 'react';

interface NebtraPixelMarkProps {
  theme: 'light' | 'dark';
}

interface PixelParticle {
  gx: number;
  gy: number;
  tgx: number;
  tgy: number;
  vgx: number;
  vgy: number;
  scale: number;
  alpha: number;
  delay: number;
  tone: 'ink' | 'accent';
}

const COLS = 49;
const ROWS = 41;
const CENTER_X = 24;
const CENTER_Y = 20;

// Exact 4 polygons from NEBTRA Brand Identity System v2.0 (185x180 coordinate space)
const POLYGONS: { pts: [number, number][]; tone: 'ink' | 'accent' }[] = [
  {
    tone: 'accent',
    pts: [
      [0, 117],
      [43, 80],
      [43, 180],
      [0, 180],
    ],
  },
  {
    tone: 'accent',
    pts: [
      [142, 0],
      [185, 0],
      [185, 63],
      [142, 100],
    ],
  },
  {
    tone: 'ink',
    pts: [
      [0, 51],
      [58, 1],
      [127, 61],
      [127, 110],
      [58, 50],
      [0, 100],
    ],
  },
  {
    tone: 'ink',
    pts: [
      [58, 70],
      [127, 130],
      [185, 80],
      [185, 129],
      [127, 179],
      [58, 119],
    ],
  },
];

function pointInPoly(px: number, py: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function buildMarkParticles(animateEntry: boolean): PixelParticle[] {
  const out: PixelParticle[] = [];
  // Enlarged mark inside the 49x41 grid with balanced breathing margin
  const scale = 36 / 180;
  const markW = 185 * scale;
  const markH = 180 * scale;
  const padX = (COLS - markW) / 2;
  const padY = (ROWS - markH) / 2;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const lx = (c + 0.5 - padX) / scale;
      const ly = (r + 0.5 - padY) / scale;
      if (lx < 0 || lx > 185 || ly < 0 || ly > 180) continue;

      let tone: 'ink' | 'accent' | null = null;
      for (const poly of POLYGONS) {
        if (pointInPoly(lx, ly, poly.pts)) {
          tone = poly.tone;
          break;
        }
      }
      if (!tone) continue;

      const dist = Math.hypot(c - CENTER_X, r - CENTER_Y);
      if (animateEntry) {
        const angle = Math.atan2(r - CENTER_Y, c - CENTER_X) + (Math.random() - 0.5) * 0.6;
        const radius = 9 + Math.random() * 14;
        out.push({
          gx: CENTER_X + Math.cos(angle) * radius,
          gy: CENTER_Y + Math.sin(angle) * radius,
          tgx: c,
          tgy: r,
          vgx: 0,
          vgy: 0,
          scale: 0.35,
          alpha: 0,
          delay: dist * 0.018 + Math.random() * 0.1,
          tone,
        });
      } else {
        out.push({
          gx: c,
          gy: r,
          tgx: c,
          tgy: r,
          vgx: 0,
          vgy: 0,
          scale: 1,
          alpha: 1,
          delay: 0,
          tone,
        });
      }
    }
  }
  return out;
}

/**
 * Interactive 49×41 pixel-grid NEBTRA monogram ported directly from
 * https://nebtra.github.io/Nebtra-landing-page/ (exact grid, colors, and spring physics).
 */
export const NebtraPixelMark: React.FC<NebtraPixelMarkProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'light' | 'dark'>(theme);
  const particlesRef = useRef<PixelParticle[]>([]);
  const metricsRef = useRef({ width: 440, height: 380, cell: 8, offsetX: 24, offsetY: 26 });
  const pointerRef = useRef({ gx: 0, gy: 0, active: false });
  const reducedRef = useRef(false);
  const startTimeRef = useRef(performance.now());

  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedRef.current = mq.matches;
    const onMqChange = (e: MediaQueryListEvent) => {
      reducedRef.current = e.matches;
    };
    mq.addEventListener('change', onMqChange);

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(240, Math.round(rect.width));
      const height = Math.max(220, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cell = Math.max(5, Math.floor(Math.min((width * 0.98) / COLS, (height * 0.98) / ROWS)));
      const offsetX = Math.floor((width - COLS * cell) / 2);
      const offsetY = Math.floor((height - ROWS * cell) / 2);
      metricsRef.current = { width, height, cell, offsetX, offsetY };
    };

    measure();
    if (particlesRef.current.length === 0) {
      particlesRef.current = buildMarkParticles(!reducedRef.current);
      startTimeRef.current = performance.now();
    }

    let resizeRaf = 0;
    const observer = new ResizeObserver(() => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(measure);
    });
    observer.observe(canvas);

    const drawGrid = (ox: number, oy: number, cell: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= COLS; i++) {
        const x = ox + i * cell + 0.5;
        ctx.moveTo(x, oy);
        ctx.lineTo(x, oy + ROWS * cell);
      }
      for (let j = 0; j <= ROWS; j++) {
        const y = oy + j * cell + 0.5;
        ctx.moveTo(ox, y);
        ctx.lineTo(ox + COLS * cell, y);
      }
      ctx.stroke();
    };

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const { width, height, cell, offsetX, offsetY } = metricsRef.current;
      const palette =
        themeRef.current === 'dark'
          ? {
              ink: '#F4F3EF',
              accent: '#FF4D2A',
              grid: 'rgba(244, 243, 239, 0.08)',
            }
          : {
              ink: '#111214',
              accent: '#FF4D2A',
              grid: 'rgba(17, 18, 20, 0.085)',
            };

      const sq = Math.max(2, cell - (cell >= 8 ? 1 : 0.6));
      ctx.clearRect(0, 0, width, height);
      drawGrid(offsetX, offsetY, cell, palette.grid);

      if (reducedRef.current) {
        for (const p of particlesRef.current) {
          ctx.fillStyle = palette[p.tone];
          ctx.fillRect(
            Math.round(offsetX + p.tgx * cell),
            Math.round(offsetY + p.tgy * cell),
            sq,
            sq
          );
        }
        rafId = requestAnimationFrame(frame);
        return;
      }

      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = (now - startTimeRef.current) / 1000;
      const damp = Math.exp(-14.5 * dt);
      const radius = 6.5;
      const ptr = pointerRef.current;
      const lerpFactor = Math.min(1, dt * 10);

      for (const p of particlesRef.current) {
        if (elapsed < p.delay && p.alpha < 0.01) continue;

        p.vgx += (p.tgx - p.gx) * 135 * dt;
        p.vgy += (p.tgy - p.gy) * 135 * dt;

        if (ptr.active) {
          const dx = p.gx + 0.5 - ptr.gx;
          const dy = p.gy + 0.5 - ptr.gy;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.001 && dist < radius) {
            const impulse = (1 - dist / radius) ** 2 * 160 * dt;
            p.vgx += (dx / dist) * impulse;
            p.vgy += (dy / dist) * impulse;
          }
        }

        p.vgx *= damp;
        p.vgy *= damp;
        p.gx += p.vgx * dt;
        p.gy += p.vgy * dt;

        p.scale += (1 - p.scale) * lerpFactor;
        p.alpha += (1 - p.alpha) * lerpFactor;
        if (p.alpha < 0.02 || p.scale < 0.04) continue;

        const size = sq * p.scale;
        const px = offsetX + p.gx * cell + (sq - size) * 0.5;
        const py = offsetY + p.gy * cell + (sq - size) * 0.5;
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = palette[p.tone];
        ctx.fillRect(px, py, size, size);
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      observer.disconnect();
      mq.removeEventListener('change', onMqChange);
    };
  }, []);

  const handlePointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const { cell, offsetX, offsetY } = metricsRef.current;
    pointerRef.current = {
      gx: (e.clientX - rect.left - offsetX) / cell,
      gy: (e.clientY - rect.top - offsetY) / cell,
      active: true,
    };
  };

  const clearPointer = () => {
    pointerRef.current.active = false;
  };

  return (
    <div className="nb-pixel-wrap fade-lift fade-delay-2">
      <canvas
        ref={canvasRef}
        className="nb-pixel-canvas"
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        onPointerLeave={clearPointer}
        onPointerCancel={clearPointer}
        aria-label="Interactive Nebtra pixel logo mark"
        role="img"
      />
    </div>
  );
};

export default NebtraPixelMark;
