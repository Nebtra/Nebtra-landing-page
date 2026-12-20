import React, { useEffect, useState } from 'react';

const handleSpotlight = (e: React.PointerEvent<HTMLElement>) => {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  card.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

/* Live micro-widgets adapted from 21st.dev "bento grid 01" (id 9594) to NEBTRA tokens */

const AdaptiveLayoutDemo: React.FC = () => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setPhase((p) => (p + 1) % 3), 2400);
    return () => window.clearInterval(id);
  }, []);

  const cls =
    phase === 0 ? 'bento-layout-2' : phase === 1 ? 'bento-layout-3' : 'bento-layout-1';

  return (
    <div className="bento-widget-stage" aria-hidden="true">
      <div className={`bento-layout-grid ${cls}`}>
        {[0, 1, 2].map((i) => (
          <div key={i} className={`bento-layout-cell ${i === phase ? 'is-coral' : ''}`} />
        ))}
      </div>
    </div>
  );
};

const SpeedMeterDemo: React.FC = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 600);
    const loop = window.setInterval(() => {
      setReady(false);
      window.setTimeout(() => setReady(true), 450);
    }, 4800);
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(loop);
    };
  }, []);

  return (
    <div className="bento-widget-stage bento-speed-wrap" aria-hidden="true">
      <div className={`bento-speed-value ${ready ? 'is-ready' : ''}`}>
        {ready ? '58ms' : '···'}
      </div>
      <div className="bento-speed-track">
        <div className={`bento-speed-fill ${ready ? 'is-ready' : ''}`} />
      </div>
      <span className="bento-speed-label">P95 API Response Target</span>
    </div>
  );
};

const GateShieldsDemo: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % 4), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="bento-gate-row" aria-hidden="true">
      {['SPEC', 'ARCH', 'TEST', 'SHIP'].map((label, idx) => (
        <div key={label} className={`bento-gate-pill ${idx <= step ? 'is-lit' : ''}`}>
          <span className="bento-gate-dot" />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
};

const EdgePulseDemo: React.FC = () => (
  <div className="bento-widget-stage bento-pulse-wrap" aria-hidden="true">
    <div className="bento-pulse-ring r1" />
    <div className="bento-pulse-ring r2" />
    <div className="bento-pulse-ring r3" />
    <div className="bento-pulse-core">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18" />
        <path d="M12 3a14 14 0 0 0 0 18" />
      </svg>
    </div>
  </div>
);

export const CapabilitiesBento: React.FC = () => {
  return (
    <section
      className="studio-section"
      id="capabilities"
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <div className="section-intro">
          <div>
            <p className="eyebrow-label">Capabilities</p>
            <h2 className="section-heading" id="capabilities-heading">
              Everything you need to go from spark to shipped product.
            </h2>
          </div>
          <p className="section-copy">
            We blend product taste with serious engineering. Every system is modular, measurable, and designed to survive real customer traffic — not just demo day.
          </p>
        </div>

        <div className="bento-grid bento-grid-v2">
          {/* 1. Large Obsidian AI Tile with Animated 4-Gate Check Sequence */}
          <article className="bento-card bento-v2-ai" onPointerMove={handleSpotlight}>
            <div>
              <span className="bento-tag">01 / Intelligence</span>
              <h3 className="bento-title">AI Tools &amp; LLM Orchestration</h3>
              <p className="bento-desc">
                Production AI systems with structured outputs, grounded retrieval, latency monitoring, and automated evaluation suites — real intelligence, never fragile prompt wrappers.
              </p>
            </div>

            <div className="bento-neural-strip" aria-hidden="true">
              <span className="neural-node">Prompt</span>
              <span className="neural-line" />
              <span className="neural-node is-active">LLM Router</span>
              <span className="neural-line" />
              <span className="neural-node">Eval Gate</span>
              <span className="neural-line" />
              <span className="neural-node">Ship</span>
            </div>

            <GateShieldsDemo />
          </article>

          {/* 2. Tall Signal Coral Co-Building Tile */}
          <article className="bento-card bento-v2-coral" onPointerMove={handleSpotlight}>
            <div>
              <span className="bento-tag">02 / Alignment</span>
              <h3 className="bento-title">Shared-Revenue Co-Building</h3>
              <p className="bento-desc">
                Have deep domain knowledge and real demand? We lower upfront build costs and tie our upside directly to the revenue your product generates.
              </p>
            </div>

            <div className="bento-coral-stat">
              Aligned
              <br />
              to grow.
            </div>

            <div className="bento-chip-list">
              <span className="bento-chip">Co-builder mindset</span>
              <span className="bento-chip">Zero lock-in</span>
            </div>
          </article>

          {/* 3. Adaptive Web Platforms Tile (animated grid morph) */}
          <article className="bento-card bento-v2-third" onPointerMove={handleSpotlight}>
            <AdaptiveLayoutDemo />
            <div>
              <span className="bento-tag">03 / Platforms</span>
              <h3 className="bento-title" style={{ fontSize: '24px' }}>
                Custom Web Apps
              </h3>
              <p className="bento-desc" style={{ fontSize: '14.5px' }}>
                Multi-tenant SaaS, portals, and responsive interfaces built on typed APIs and clean state.
              </p>
            </div>
          </article>

          {/* 4. Speed Meter Tile */}
          <article className="bento-card bento-v2-third" onPointerMove={handleSpotlight}>
            <SpeedMeterDemo />
            <div>
              <span className="bento-tag">04 / Performance</span>
              <h3 className="bento-title" style={{ fontSize: '24px' }}>
                Built For Speed
              </h3>
              <p className="bento-desc" style={{ fontSize: '14.5px' }}>
                Lean bundles, sub-100ms interactions, and verified Core Web Vitals before launch.
              </p>
            </div>
          </article>

          {/* 5. Edge Reliability & Observability Tile */}
          <article className="bento-card bento-v2-third" onPointerMove={handleSpotlight}>
            <EdgePulseDemo />
            <div>
              <span className="bento-tag">05 / Reliability</span>
              <h3 className="bento-title" style={{ fontSize: '24px' }}>
                Live Observability
              </h3>
              <p className="bento-desc" style={{ fontSize: '14.5px' }}>
                Global edge deployment, real-time alerts, and clean repository handoff you can scale.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
