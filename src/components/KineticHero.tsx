import React, { useRef } from 'react';
import { IconArrowUpRight } from './Icons';
import SideRays from './SideRays';
import NebtraPixelMark from './NebtraPixelMark';

interface KineticHeroProps {
  theme: 'light' | 'dark';
}

export const KineticHero: React.FC<KineticHeroProps> = ({ theme }) => {
  const magRef = useRef<HTMLAnchorElement | null>(null);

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
        rayColor2={theme === 'dark' ? '#FFB38A' : '#E8C3B2'}
        blend={theme === 'dark' ? 0.42 : 0.35}
        origin="top-right"
        speed={2.2}
        intensity={theme === 'dark' ? 1.65 : 1.45}
        spread={2.1}
        density={5.2}
        sharpness={0.52}
        tilt={-6}
        falloff={1.55}
        glow={theme === 'dark' ? 1.05 : 0.85}
        dust={theme === 'dark' ? 0.32 : 0.16}
        followMouse={true}
        mouseInfluence={0.55}
        lightMode={theme === 'light'}
        opacity={theme === 'dark' ? 0.82 : 0.58}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -2,
          pointerEvents: 'none',
        }}
      />
      <div className="hero-grain" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy-col">
          <h1 className="hero-display">
            <span className="line-mask">
              <span className="line-reveal">Structured Workflow,</span>
            </span>
            <span className="line-mask">
              <span className="line-reveal reveal-delay-1 hero-display-coral">
                Shared Ventures.
              </span>
            </span>
          </h1>

          <p className="hero-subcopy fade-lift fade-delay-1">
            NEBTRA is a software agency turning business ideas into custom web applications and AI tools — engineered with precision, built alongside founders.
          </p>

          <div className="hero-cta-row fade-lift fade-delay-2">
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

        {/* Exact Interactive 49×41 Pixel Logo Mark from nebtra.github.io/Nebtra-landing-page/ */}
        <NebtraPixelMark theme={theme} />
      </div>

      <div className="container">
        <div className="hero-footer-strip fade-lift fade-delay-3">
          <div className="hero-proof-group">
            <div className="proof-stat">
              <span className="proof-num">5</span>
              <span className="proof-label">Core engineers, zero layers</span>
            </div>
            <div className="proof-stat">
              <span className="proof-num">4–7 wks</span>
              <span className="proof-label">Typical v1 launch window</span>
            </div>
            <div className="proof-stat">
              <span className="proof-num">2 models</span>
              <span className="proof-label">Shared Venture or Fixed Sprint</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <a href="./nebtra-glass.html" className="glass-hero-link">
              <span>3D Smoked-Glass Hero</span>
              <IconArrowUpRight size={13} />
            </a>
            <a href="#capabilities" className="hero-scroll-hint">
              <span>Scroll to explore</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
