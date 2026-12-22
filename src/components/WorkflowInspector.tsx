import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/content';
import Reveal from './Reveal';

export const WorkflowInspector: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];
  const progressScale = (activeIndex + 1) / PROCESS_STEPS.length;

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
        </Reveal>
      </div>
    </section>
  );
};
