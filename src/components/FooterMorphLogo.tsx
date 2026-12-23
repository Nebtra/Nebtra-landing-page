import React, { useCallback, useEffect, useRef } from 'react';

interface FooterMorphLogoProps {
  theme: 'light' | 'dark';
}

interface TintedAssets {
  wordDark: HTMLCanvasElement;
  wordLight: HTMLCanvasElement;
  tagDark: HTMLCanvasElement;
  tagLight: HTMLCanvasElement;
  ready: boolean;
}

const LOGICAL_W = 1920;
const FULL_H = 1080;
const CROP_Y = 300;
const CROP_H = 452;
const HOLD_END = 4.95;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (t: number, start: number, end: number) => clamp01((t - start) / (end - start));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const easeOutExpo = (x: number) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x));
const easeOutQuart = (x: number) => 1 - (1 - x) ** 4;
const easeInOutQuart = (x: number) =>
  x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2;
const easeInOutQuint = (x: number) =>
  x < 0.5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2;
const easeOutBack = (x: number) =>
  1 + 2.35 * (x - 1) ** 3 + 1.35 * (x - 1) ** 2;

const POLYS = {
  blackTop: [
    [0, 51], [58, 1], [127, 61], [127, 110], [58, 50], [0, 100],
  ] as [number, number][],
  blackBottom: [
    [58, 70], [127, 130], [185, 80], [185, 129], [127, 179], [58, 119],
  ] as [number, number][],
  orangeLeft: [
    [0, 117], [43, 80], [43, 180], [0, 180],
  ] as [number, number][],
  orangeRight: [
    [142, 0], [185, 0], [185, 63], [142, 100],
  ] as [number, number][],
};

const PIVOT_TOP = { x: 63.5, y: 55.5 };
const PIVOT_BOT = { x: 121.5, y: 124.5 };

function tintImage(img: HTMLImageElement, color: string): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth || img.width;
  c.height = img.naturalHeight || img.height;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.drawImage(img, 0, 0);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, c.width, c.height);
  }
  return c;
}

function fillPoly(
  ctx: CanvasRenderingContext2D,
  pts: [number, number][],
  scale: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  pts.forEach(([x, y], i) => {
    const px = x * scale;
    const py = y * scale;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.fill();
}

export const FooterMorphLogo: React.FC<FooterMorphLogoProps> = ({ theme }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const assetsRef = useRef<TintedAssets | null>(null);
  const timeRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number>(0);
  const playingRef = useRef<boolean>(false);
  const startedRef = useRef<boolean>(false);
  const themeRef = useRef<'light' | 'dark'>(theme);
  themeRef.current = theme;

  const drawFrame = useCallback((t: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isDark = themeRef.current === 'dark';
    const bg = isDark ? '#111214' : '#F4F3EF';
    const ink = isDark ? '#F4F3EF' : '#111214';
    const coral = '#FF4D2A';

    const scaleX = canvas.width / LOGICAL_W;
    const scaleY = canvas.height / CROP_H;

    ctx.save();
    ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, LOGICAL_W, CROP_H);

    // Translate into canonical 1920x1080 vertical coordinate space
    ctx.translate(0, -CROP_Y);

    const pBrackets = easeOutExpo(seg(t, 0.08, 0.72));
    const pRotate = easeInOutQuint(seg(t, 1.25, 2.35));
    const pCoralLock = easeOutExpo(seg(t, 2.08, 2.82));
    const pShift = easeInOutQuart(seg(t, 2.78, 3.55));
    const pWord = easeOutExpo(seg(t, 3.05, 3.82));
    const pTag = easeOutQuart(seg(t, 3.42, 4.08));

    const logoScale = lerp(1.75, 1.48, pShift);
    const fullW = 715 * logoScale;
    const markW = 185 * logoScale;
    const markH = 180 * logoScale;
    const baseX = lerp((LOGICAL_W - markW) / 2, (LOGICAL_W - fullW) / 2, pShift);
    const baseY = (FULL_H - markH) / 2 - 14;

    // 1. Opening slash
    const slashIn = easeOutExpo(seg(t, 0.32, 0.85));
    const slashFade = 1 - easeInOutQuart(seg(t, 1.38, 2.02));

    if (slashIn > 0 && slashFade > 0.01) {
      const cx = LOGICAL_W / 2;
      const cy = FULL_H / 2 - 14;
      const spread = easeInOutQuart(seg(t, 1.35, 2.05)) * 120;
      const ang = lerp((22 * Math.PI) / 180, 0, easeInOutQuart(seg(t, 1.35, 1.95)));
      const barH = 186 * slashIn;
      ctx.save();
      ctx.globalAlpha = slashFade;
      ctx.fillStyle = coral;

      ctx.save();
      ctx.translate(cx - spread, cy + spread * 0.28);
      ctx.rotate(ang);
      ctx.fillRect(-10, -barH * 0.5, 20, barH);
      ctx.restore();

      if (spread > 1) {
        ctx.save();
        ctx.translate(cx + spread, cy - spread * 0.28);
        ctx.rotate(ang);
        ctx.fillRect(-10, -barH * 0.5, 20, barH);
        ctx.restore();
      }
      ctx.restore();
    }

    // 2. Dashed coral rotation arcs
    const arcAlpha = easeOutQuart(seg(t, 1.25, 1.55)) * (1 - easeInOutQuart(seg(t, 2.15, 2.55)));
    if (arcAlpha > 0.01) {
      const acx = baseX + markW / 2;
      const acy = baseY + markH / 2;
      ctx.save();
      ctx.globalAlpha = arcAlpha * 0.55;
      ctx.strokeStyle = coral;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.arc(acx, acy, 208, -Math.PI * 0.78, -Math.PI * 0.78 + pRotate * Math.PI * 0.52);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(acx, acy, 208, Math.PI * 0.22, Math.PI * 0.22 + pRotate * Math.PI * 0.52);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 3. Rotating bracket chevrons -> N core polygons
    const openDist = lerp(240, 178, pBrackets);
    const startLeft = { x: LOGICAL_W / 2 - openDist, y: FULL_H / 2 - 14 };
    const startRight = { x: LOGICAL_W / 2 + openDist, y: FULL_H / 2 - 14 };
    const endTop = { x: baseX + PIVOT_TOP.x * logoScale, y: baseY + PIVOT_TOP.y * logoScale };
    const endBot = { x: baseX + PIVOT_BOT.x * logoScale, y: baseY + PIVOT_BOT.y * logoScale };
    const arcLift = Math.sin(pRotate * Math.PI) * 34;

    const topX = lerp(startLeft.x, endTop.x, pRotate);
    const topY = lerp(startLeft.y, endTop.y, pRotate) - arcLift;
    const botX = lerp(startRight.x, endBot.x, pRotate);
    const botY = lerp(startRight.y, endBot.y, pRotate) + arcLift;
    const rot = lerp(-Math.PI / 2, 0, pRotate);
    const polyScale = lerp(1.06, 1, pRotate) * (0.86 + 0.14 * easeOutBack(pBrackets));

    if (pBrackets > 0) {
      ctx.save();
      ctx.globalAlpha = clamp01(pBrackets * 2.4);
      ctx.translate(topX, topY);
      ctx.rotate(rot);
      ctx.scale(polyScale, polyScale);
      ctx.translate(-PIVOT_TOP.x * logoScale, -PIVOT_TOP.y * logoScale);
      fillPoly(ctx, POLYS.blackTop, logoScale, ink);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = clamp01(pBrackets * 2.4);
      ctx.translate(botX, botY);
      ctx.rotate(rot);
      ctx.scale(polyScale, polyScale);
      ctx.translate(-PIVOT_BOT.x * logoScale, -PIVOT_BOT.y * logoScale);
      fillPoly(ctx, POLYS.blackBottom, logoScale, ink);
      ctx.restore();
    }

    // 4. Signal Coral anchor bars locking in
    if (pCoralLock > 0) {
      ctx.save();
      ctx.globalAlpha = clamp01(pCoralLock * 2.2);
      ctx.translate(baseX, baseY + (1 - pCoralLock) * 140);
      fillPoly(ctx, POLYS.orangeLeft, logoScale, coral);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = clamp01(pCoralLock * 2.2);
      ctx.translate(baseX, baseY - (1 - pCoralLock) * 140);
      fillPoly(ctx, POLYS.orangeRight, logoScale, coral);
      ctx.restore();
    }

    // Expanding diamond impact pulse
    const pPulse = seg(t, 2.32, 2.86);
    if (pPulse > 0 && pPulse < 1) {
      const e = easeOutExpo(pPulse);
      const pcx = baseX + markW / 2;
      const pcy = baseY + markH / 2;
      const rx = (118 + e * 135) * logoScale * 0.7;
      const ry = (102 + e * 116) * logoScale * 0.7;
      ctx.save();
      ctx.strokeStyle = coral;
      ctx.globalAlpha = (1 - pPulse) * 0.88;
      ctx.lineWidth = 2.6 * (1 - pPulse * 0.6);
      ctx.beginPath();
      ctx.moveTo(pcx, pcy - ry);
      ctx.lineTo(pcx + rx, pcy);
      ctx.lineTo(pcx, pcy + ry);
      ctx.lineTo(pcx - rx, pcy);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    // 5. NEBTRA wordmark slit reveal + tagline
    const assets = assetsRef.current;
    const wordImg = assets ? (isDark ? assets.wordDark : assets.wordLight) : null;
    const tagImg = assets ? (isDark ? assets.tagDark : assets.tagLight) : null;

    const wx = baseX + 238 * logoScale;
    const wy = baseY + 21 * logoScale;
    const ww = 476 * logoScale;
    const wh = 96 * logoScale;

    if (pWord > 0 && wordImg) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(wx - 4, wy - 6, (ww + 8) * pWord, wh + 12);
      ctx.clip();
      ctx.drawImage(wordImg, wx + (1 - pWord) * -32, wy, ww, wh);
      ctx.restore();

      const caretAlpha = clamp01(seg(t, 3.02, 3.14)) * (1 - clamp01(seg(t, 3.72, 3.94)));
      if (caretAlpha > 0.01) {
        ctx.save();
        ctx.fillStyle = coral;
        ctx.globalAlpha = caretAlpha;
        ctx.fillRect(wx + ww * pWord, wy - 8, 4, wh + 16);
        ctx.restore();
      }
    }

    if (pTag > 0 && tagImg) {
      const tx = baseX + 237 * logoScale;
      const ty = baseY + 137 * logoScale;
      const tw = 478 * logoScale;
      const th = 28 * logoScale;
      ctx.save();
      ctx.beginPath();
      ctx.rect(tx - 4, ty - 4, tw + 8, th + 8);
      ctx.clip();
      ctx.globalAlpha = pTag * 0.92;
      ctx.drawImage(tagImg, tx, ty + (1 - pTag) * 26, tw, th);
      ctx.restore();
    }

    // Diagonal light sheen sweep
    const pSheen = seg(t, 3.95, 4.62);
    if (pSheen > 0 && pSheen < 1) {
      const sx = baseX - 180 + (fullW + 360) * easeInOutQuart(pSheen);
      ctx.save();
      ctx.beginPath();
      ctx.rect(baseX - 8, baseY - 8, fullW + 16, markH + 16);
      ctx.clip();
      ctx.translate(sx, baseY + markH / 2);
      ctx.rotate((24 * Math.PI) / 180);
      const grad = ctx.createLinearGradient(-70, 0, 70, 0);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      grad.addColorStop(0.5, isDark ? 'rgba(255, 255, 255, 0.24)' : 'rgba(255, 77, 42, 0.16)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(-70, -markH, 140, markH * 2);
      ctx.restore();
    }

    ctx.restore();
  }, []);

  const stopLoop = useCallback(() => {
    playingRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startPlayback = useCallback(
    (fromTime: number) => {
      stopLoop();
      timeRef.current = fromTime;
      playingRef.current = true;
      lastTsRef.current = performance.now();

      const tick = (now: number) => {
        if (!playingRef.current) return;
        const dt = Math.min(0.05, Math.max(0, (now - lastTsRef.current) / 1000));
        lastTsRef.current = now;
        timeRef.current = Math.min(HOLD_END, timeRef.current + dt);
        drawFrame(timeRef.current);

        if (timeRef.current < HOLD_END) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          playingRef.current = false;
          rafRef.current = null;
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [drawFrame, stopLoop],
  );

  // Redraw immediately when theme toggles (even on the held end frame)
  useEffect(() => {
    drawFrame(timeRef.current);
  }, [theme, drawFrame]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const mqDesktop = window.matchMedia('(min-width: 901px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let resizeRaf: number | null = null;
    let observer: IntersectionObserver | null = null;

    const measureCanvas = () => {
      if (!mqDesktop.matches) return;
      const rect = wrap.getBoundingClientRect();
      if (rect.width <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(((rect.width * CROP_H) / LOGICAL_W) * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      drawFrame(timeRef.current);
    };

    const loadAssets = () => {
      if (assetsRef.current?.ready) return;
      const wordImg = new Image();
      const tagImg = new Image();
      let loaded = 0;

      const onAssetReady = () => {
        loaded += 1;
        if (loaded === 2) {
          assetsRef.current = {
            wordDark: tintImage(wordImg, '#F4F3EF'),
            wordLight: tintImage(wordImg, '#111214'),
            tagDark: tintImage(tagImg, '#F4F3EF'),
            tagLight: tintImage(tagImg, '#111214'),
            ready: true,
          };
          drawFrame(timeRef.current);
        }
      };

      wordImg.onload = onAssetReady;
      tagImg.onload = onAssetReady;
      wordImg.src = './assets/nebtra-wordmark-mask.png';
      tagImg.src = './assets/nebtra-tagline-mask.png';
    };

    const setupDesktop = () => {
      if (!mqDesktop.matches) {
        stopLoop();
        observer?.disconnect();
        observer = null;
        return;
      }
      loadAssets();
      measureCanvas();

      if (reducedMotion) {
        timeRef.current = HOLD_END;
        startedRef.current = true;
        drawFrame(HOLD_END);
        return;
      }

      if (!observer) {
        observer = new IntersectionObserver(
          (entries) => {
            const visible = entries.some((entry) => entry.isIntersecting);
            if (visible && !startedRef.current) {
              startedRef.current = true;
              startPlayback(0);
            }
          },
          { threshold: 0.25 },
        );
        observer.observe(wrap);
      }
    };

    const ro = new ResizeObserver(() => {
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(measureCanvas);
    });
    ro.observe(wrap);

    mqDesktop.addEventListener('change', setupDesktop);
    setupDesktop();

    return () => {
      stopLoop();
      observer?.disconnect();
      ro.disconnect();
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
      mqDesktop.removeEventListener('change', setupDesktop);
    };
  }, [drawFrame, startPlayback, stopLoop]);

  const handleReplay = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timeRef.current = HOLD_END;
      drawFrame(HOLD_END);
      return;
    }
    startedRef.current = true;
    startPlayback(0);
  };

  return (
    <div
      ref={wrapRef}
      className="footer-morph-wrap"
      onClick={handleReplay}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleReplay();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Replay NEBTRA code brackets to logo morph motion graphic"
      title="Click to replay animation"
    >
      <canvas
        ref={canvasRef}
        className="footer-morph-canvas"
        aria-label="NEBTRA code brackets to logo morph motion graphic"
      />
    </div>
  );
};

export default FooterMorphLogo;
