import React, { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../data/content';
import Reveal from './Reveal';

export const WorkflowInspector: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const activeStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];
  const progressScale = (activeIndex + 1) / PROCESS_STEPS.length;

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const handleTrackScroll = () => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      const track = trackRef.current;
      if (!track) return;
      const cards = Array.from(track.querySelectorAll<HTMLElement>('.process-snap-card'));
      if (cards.length === 0) return;
      const padLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
      const targetLeft = track.scrollLeft + padLeft;
      let closest = 0;
      let bestDist = Infinity;
      cards.forEach((card, idx) => {
        const dist = Math.abs(card.offsetLeft - targetLeft);
        if (dist < bestDist) {
          bestDist = dist;
          closest = idx;
        }
      });
      setActiveIndex(closest);
    }, 60);
  };

  const jumpToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(PROCESS_STEPS.length - 1, idx));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const target = track.querySelectorAll<HTMLElement>('.process-snap-card')[clamped];
    if (!target) return;
    const padLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
    track.scrollTo({
      left: Math.max(0, target.offsetLeft - padLeft),
      behavior: 'smooth',
    });
  };

  return (
    <section className="studio-section" id="process" aria-labelledby="process-heading">
      <div className="container">
        <Reveal>
          <div className="section-intro">
            <div>
              <p className="eyebrow-label">Process</p>
              <h2 className="section-heading" id="process-heading">
                Four clear steps from idea to live product.
              </h2>
            </div>
            <p className="section-copy">
              No hidden development sprints or endless discovery decks. Click any phase to see exactly what ships and how we verify quality.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          {/* Desktop timeline (unchanged > 900px) */}
          <div className="process-desktop-only">
            <div className="process-rail" role="tablist" aria-label="Nebtra delivery steps">
              <div className="process-track-line" aria-hidden="true">
                <div
                  className="process-track-fill"
                  style={{ transform: `scaleX(${progressScale})` }}
                />
              </div>

              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                const isComplete = idx < activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`process-step-btn ${isComplete ? 'is-complete' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="step-node">{step.number}</span>
                    <div>
                      <div className="step-label">{step.title}</div>
                      <div className="step-time">{step.duration}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div key={activeStep.id} className="process-detail-card" role="tabpanel">
              <div>
                <p className="eyebrow-label" style={{ marginBottom: 8 }}>
                  Step {activeStep.number} · {activeStep.duration}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(28px, 3vw, 38px)',
                    fontWeight: 700,
                    letterSpacing: '-0.035em',
                    margin: '0 0 14px',
                  }}
                >
                  {activeStep.title}
                </h3>
                <p style={{ margin: 0, fontSize: '16.5px', lineHeight: 1.6, color: 'var(--ink-muted)' }}>
                  {activeStep.summary}
                </p>
                <div className="process-outcome-pill">
                  <span aria-hidden="true">→</span>
                  <span>{activeStep.outcome}</span>
                </div>
              </div>

              <div style={{ display: 'grid', gap: 24 }}>
                <div>
                  <h4
                    className="mono"
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--ink-faint)',
                      margin: '0 0 12px',
                    }}
                  >
                    What You Receive
                  </h4>
                  <ul className="clean-list">
                    {activeStep.deliverables.map((item) => (
                      <li key={item}>
                        <span className="list-dot" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4
                    className="mono"
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--ink-faint)',
                      margin: '0 0 12px',
                    }}
                  >
                    Quality Bar
                  </h4>
                  <ul className="clean-list">
                    {activeStep.checks.map((item) => (
                      <li key={item}>
                        <span className="list-dot" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Small-screen Option 3 — Swipeable Snap Carousel (<= 900px) */}
          <div className="process-mobile-carousel" aria-label="Nebtra delivery steps carousel">
            <div className="process-snap-meta">
              <div className="process-snap-dots" role="tablist" aria-label="Jump to phase">
                {PROCESS_STEPS.map((step, idx) => (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    className="process-snap-dot"
                    aria-label={`Step ${step.number}: ${step.title}`}
                    aria-selected={idx === activeIndex}
                    onClick={() => jumpToSlide(idx)}
                  />
                ))}
              </div>
              <span className="process-snap-hint" aria-hidden="true">
                Swipe →
              </span>
            </div>

            <div
              className="process-snap-track"
              ref={trackRef}
              onScroll={handleTrackScroll}
            >
              {PROCESS_STEPS.map((step, idx) => (
                <article
                  key={step.id}
                  className={`process-snap-card${idx === activeIndex ? ' is-active' : ''}`}
                >
                  <div>
                    <div className="snap-card-top">
                      <span className="snap-card-badge">{step.number}</span>
                      <span className="snap-card-time">{step.duration}</span>
                    </div>
                    <h3 className="snap-card-title">{step.title}</h3>
                    <p className="snap-card-summary">{step.summary}</p>
                    <div className="process-outcome-pill snap-card-outcome">
                      <span aria-hidden="true">→</span>
                      <span>{step.outcome}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="snap-card-subhead">What You Receive</h4>
                    <ul className="clean-list snap-card-list">
                      {step.deliverables.map((item) => (
                        <li key={item}>
                          <span className="list-dot" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <h4 className="snap-card-subhead" style={{ marginTop: 14 }}>
                      Quality Bar
                    </h4>
                    <ul className="clean-list snap-card-list">
                      {step.checks.map((item) => (
                        <li key={item}>
                          <span className="list-dot" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="process-snap-controls">
              <span className="process-snap-count mono">
                Step {PROCESS_STEPS[activeIndex]?.number} of 0{PROCESS_STEPS.length}
              </span>
              <div className="process-snap-arrows">
                <button
                  type="button"
                  className="snap-arrow-btn"
                  aria-label="Previous step"
                  disabled={activeIndex === 0}
                  onClick={() => jumpToSlide(activeIndex - 1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="snap-arrow-btn"
                  aria-label="Next step"
                  disabled={activeIndex === PROCESS_STEPS.length - 1}
                  onClick={() => jumpToSlide(activeIndex + 1)}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
