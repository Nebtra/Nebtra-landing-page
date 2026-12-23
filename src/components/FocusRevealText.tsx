import React, { useEffect, useMemo, useRef } from 'react';

export interface FocusLine {
  text: string;
  className?: string;
}

interface FocusRevealTextProps {
  lines: FocusLine[];
  className?: string;
  duration?: number;
  delay?: number;
}

function segmentGraphemes(word: string): string[] {
  const Seg = (Intl as unknown as {
    Segmenter?: new (
      locale?: string,
      opts?: { granularity: 'grapheme' }
    ) => { segment: (s: string) => Iterable<{ segment: string }> };
  }).Segmenter;
  if (typeof Seg === 'function') {
    const seg = new Seg('en', { granularity: 'grapheme' });
    return Array.from(seg.segment(word), (item) => item.segment);
  }
  return Array.from(word);
}

const power2InOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

/**
 * UberDesigner "Focus Reveal" rack-focus typography animation (pure rAF, zero extra deps).
 * A plane of focus sweeps left-to-right across Space Grotesk characters, pulling them
 * out of optical blur & slight scale into razor-sharp focus.
 */
export const FocusRevealText: React.FC<FocusRevealTextProps> = ({
  lines,
  className = '',
  duration = 1.45,
  delay = 0.08,
}) => {
  const visualRef = useRef<HTMLSpanElement | null>(null);

  const parsedLines = useMemo(
    () =>
      lines.map((line) => ({
        className: line.className ?? '',
        words: line.text.split(' ').map((word) => segmentGraphemes(word)),
      })),
    [lines],
  );

  const fullAccessibleText = useMemo(
    () => lines.map((l) => l.text).join(' '),
    [lines],
  );

  useEffect(() => {
    const root = visualRef.current;
    if (!root) return;

    const chars = Array.from(root.querySelectorAll<HTMLSpanElement>('[data-focus-char]'));
    if (chars.length === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      chars.forEach((el) => {
        el.style.opacity = '1';
        el.style.filter = '';
        el.style.transform = '';
      });
      return;
    }

    let rafId = 0;
    let cancelled = false;
    const dof = 0.48;
    const startOpacity = 0.16;
    const startScale = 1.045;
    const maxBlurPx = 11;

    // Paint initial defocused state immediately before fonts settle
    chars.forEach((el) => {
      el.style.opacity = String(startOpacity);
      el.style.filter = `blur(${maxBlurPx}px)`;
      el.style.transform = `scale(${startScale})`;
    });

    const runSweep = () => {
      if (cancelled) return;
      const box = root.getBoundingClientRect();
      const boxW = Math.max(1, box.width);
      const centers = chars.map((el) => {
        const r = el.getBoundingClientRect();
        return Math.max(0, Math.min(1, (r.left + r.width / 2 - box.left) / boxW));
      });

      const startTime = performance.now() + delay * 1000;

      const tick = (now: number) => {
        if (cancelled) return;
        const raw = (now - startTime) / (duration * 1000);
        if (raw <= 0) {
          rafId = requestAnimationFrame(tick);
          return;
        }

        const f = power2InOut(Math.min(1, raw));
        const plane = -dof + f * (1 + 2 * dof);

        if (raw >= 1) {
          chars.forEach((el) => {
            el.style.opacity = '1';
            el.style.filter = '';
            el.style.transform = '';
          });
          return;
        }

        for (let i = 0; i < chars.length; i++) {
          const el = chars[i];
          const distAhead = centers[i] - plane;
          if (distAhead <= 0) {
            el.style.opacity = '1';
            el.style.filter = '';
            el.style.transform = '';
          } else {
            const blurAmt = smoothstep(0, dof, distAhead);
            const op = 1 - (1 - startOpacity) * blurAmt;
            const sc = 1 + (startScale - 1) * blurAmt;
            const bl = (maxBlurPx * blurAmt).toFixed(2);
            el.style.opacity = op.toFixed(3);
            el.style.filter = blurAmt > 0.01 ? `blur(${bl}px)` : '';
            el.style.transform = `scale(${sc.toFixed(4)})`;
          }
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    };

    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    fontsReady.then(runSweep);

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [parsedLines, duration, delay]);

  return (
    <h1 className={className}>
      <span className="sr-only">{fullAccessibleText}</span>
      <span ref={visualRef} aria-hidden="true" className="focus-reveal-root">
        {parsedLines.map((line, li) => (
          <span key={li} className={`focus-reveal-line ${line.className}`.trim()}>
            {line.words.map((graphemes, wi) => (
              <React.Fragment key={wi}>
                <span className="focus-reveal-word">
                  {graphemes.map((ch, ci) => (
                    <span key={ci} data-focus-char="" className="focus-reveal-char">
                      {ch}
                    </span>
                  ))}
                </span>
                {wi < line.words.length - 1 ? ' ' : null}
              </React.Fragment>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
};

export default FocusRevealText;
