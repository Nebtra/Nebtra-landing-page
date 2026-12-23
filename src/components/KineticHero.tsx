import React, { useEffect, useRef, useState } from 'react';
import { IconArrowUpRight } from './Icons';
import SideRays from './SideRays';
import NebtraPixelMark from './NebtraPixelMark';
import { FocusRevealText } from './FocusRevealText';

interface KineticHeroProps {
  theme: 'light' | 'dark';
}

export const KineticHero: React.FC<KineticHeroProps> = ({ theme }) => {
  const magRef = useRef<HTMLAnchorElement | null>(null);
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsSmallScreen(e.matches);
    setIsSmallScreen(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isDark = theme === 'dark';
  const rayIntensity = isSmallScreen ? (isDark ? 1.95 : 1.8) : isDark ? 2.55 : 2.35;
  const rayGlow = isSmallScreen ? (isDark ? 1.2 : 1.05) : isDark ? 1.55 : 1.35;
  const rayOpacity = isSmallScreen ? (isDark ? 0.8 : 0.68) : isDark ? 0.96 : 0.84;
  const rayFalloff = isSmallScreen ? 1.48 : 1.25;
  const rayDust = isSmallScreen ? (isDark ? 0.3 : 0.18) : isDark ? 0.38 : 0.22;

  const handleMagneticMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const btn = magRef.current;
    if (!btn || e.pointerType === 'touch') return;
    const rect = btn.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    btn.style.transform = `translate3d(${(dx * 0.16).toFixed(1)}px, ${(dy * 0.22).toFixed(1)}px, 0)`;
  };

  const handleMagneticLeave = () => {
    const btn = magRef.current;
    if (!btn) return;
    btn.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <section
      id="top"
      className="kinetic-hero"
      aria-label="Nebtra Creative Studio Introduction"
    >
      {/* React Bits WebGL2 SideRays tuned to NEBTRA Signal Coral & Alabaster/Obsidian */}
      <SideRays
        rayColor1="#FF4D2A"
        rayColor2={isDark ? '#FFA87A' : '#FF9E7A'}
        blend={isDark ? 0.42 : 0.36}
        origin="top-right"
        speed={2.2}
        intensity={rayIntensity}
        spread={2.15}
        density={5.2}
        sharpness={0.58}
        tilt={-6}
        falloff={rayFalloff}
        glow={rayGlow}
        saturation={1.12}
        dust={rayDust}
        followMouse={true}
        mouseInfluence={0.55}
        lightMode={theme === 'light'}
        opacity={rayOpacity}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -2,
          pointerEvents: 'none',
        }}
      />
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <div className="container hero-inner">
        <FocusRevealText
          className="hero-display hero-area-heading"
          lines={[
            { text: 'Structured Workflow,' },
            { text: 'Shared Ventures.', className: 'hero-display-coral' },
          ]}
        />

        {/* Exact Interactive 49×41 Pixel Logo Mark from nebtra.github.io/Nebtra-landing-page/ */}
        <div className="hero-area-mark">
          <NebtraPixelMark theme={theme} />
        </div>

        <p className="hero-subcopy hero-area-subcopy fade-lift fade-delay-1">
          NEBTRA is a software agency turning business ideas into custom web applications and AI tools — engineered with precision, built alongside founders.
        </p>

        <div className="hero-cta-row hero-area-ctas fade-lift fade-delay-2">
          <a
            ref={magRef}
            href="#brief"
            className="cta-pill cta-primary"
            onPointerMove={handleMagneticMove}
            onPointerLeave={handleMagneticLeave}
          >
            <span>Pitch Your Idea</span>
            <span className="cta-arrow">
              <IconArrowUpRight size={16} />
            </span>
          </a>

          <a href="#work" className="cta-pill cta-ghost">
            <span>Explore Work</span>
          </a>
        </div>
      </div>

      <div className="container">
        <div className="hero-footer-strip fade-lift fade-delay-3">
          <div className="hero-proof-group" aria-label="NEBTRA studio highlights">
            <div className="proof-stat">
              <span className="proof-index" aria-hidden="true">01</span>
              <span className="proof-num">5</span>
              <span className="proof-label">Core engineers, zero layers</span>
            </div>
            <div className="proof-stat">
              <span className="proof-index" aria-hidden="true">02</span>
              <span className="proof-num">4–7 wks</span>
              <span className="proof-label">Typical v1 launch window</span>
            </div>
            <div className="proof-stat proof-stat-wide">
              <span className="proof-index" aria-hidden="true">03</span>
              <span className="proof-num">2 models</span>
              <span className="proof-label">Shared Venture or Fixed Sprint</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
