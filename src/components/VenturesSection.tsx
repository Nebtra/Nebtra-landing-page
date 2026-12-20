import React, { useState } from 'react';
import { VENTURES, type VentureCaseStudy } from '../data/content';

const VentureVisualStage: React.FC<{ venture: VentureCaseStudy }> = ({ venture }) => {
  return (
    <div className="work-visual-stage">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        <span className="mono" style={{ fontSize: '11px', color: 'rgba(244,243,239,0.58)', letterSpacing: '0.08em' }}>
          {venture.category.toUpperCase()}
        </span>
        <span className="mono" style={{ fontSize: '11px', color: '#FF7154' }}>
          {venture.timeline}
        </span>
      </div>

      {venture.visualType === 'kestrel' && (
        <div style={{ display: 'grid', gap: 10, marginBlock: 22, position: 'relative', zIndex: 1 }}>
          {[
            { label: 'Supplier Quote #402', delta: '−14.2%', accent: true },
            { label: 'Freight Allocation', delta: 'Verified', accent: false },
            { label: 'Margin Risk Alert', delta: 'Flagged', accent: false },
          ].map((row) => (
            <div
              key={row.label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 14px',
                borderRadius: '10px',
                background: row.accent ? 'rgba(255,77,42,0.16)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${row.accent ? 'rgba(255,77,42,0.45)' : 'rgba(255,255,255,0.08)'}`,
              }}
            >
              <span style={{ fontSize: '14px', color: '#F4F3EF', fontWeight: 500 }}>{row.label}</span>
              <span
                className="mono"
                style={{
                  fontSize: '11.5px',
                  color: row.accent ? '#FF7154' : 'rgba(244,243,239,0.68)',
                  fontWeight: 600,
                }}
              >
                {row.delta}
              </span>
            </div>
          ))}
        </div>
      )}

      {venture.visualType === 'verdict' && (
        <div style={{ display: 'grid', gap: 10, marginBlock: 22, position: 'relative', zIndex: 1 }}>
          <div style={{ padding: '14px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="mono" style={{ fontSize: '10.5px', color: '#FF7154', marginBottom: 6 }}>CLAUSE 8.2 · INDEMNITY</div>
            <div style={{ fontSize: '13.5px', color: 'rgba(244,243,239,0.86)', lineHeight: 1.45 }}>
              Liability cap deviates from playbook rule #14. Suggested redline grounded in approved MSA template.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <span className="bento-chip" style={{ background: '#FF4D2A', borderColor: '#FF4D2A', color: '#FFF' }}>96.4% grounded</span>
            <span className="bento-chip" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.14)', color: '#F4F3EF' }}>180 evals passing</span>
          </div>
        </div>
      )}

      {venture.visualType === 'pulse' && (
        <div style={{ marginBlock: 22, position: 'relative', zIndex: 1 }}>
          <div className="scene-bars" style={{ height: 92 }}>
            {[34, 48, 44, 62, 71, 66, 84, 92, 100].map((h, i) => (
              <div
                key={i}
                className={`scene-bar ${i >= 6 ? 'is-coral' : ''}`}
                style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="work-metrics-row" style={{ position: 'relative', zIndex: 1 }}>
        {venture.metrics.map((m) => (
          <div key={m.label}>
            <span className="work-metric-val">{m.value}</span>
            <span className="work-metric-lbl">{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const VenturesSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(VENTURES[0].id);
  const activeVenture = VENTURES.find((v) => v.id === activeId) ?? VENTURES[0];

  return (
    <section className="showcase-band" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-intro">
          <div>
            <p className="eyebrow-label">Selected Work</p>
            <h2 className="section-heading" id="work-heading" style={{ color: '#F4F3EF' }}>
              Products engineered to carry real revenue.
            </h2>
          </div>
          <p className="section-copy">
            A curated snapshot of AI workbenches, custom web platforms, and shared ventures shipped alongside ambitious founders.
          </p>
        </div>

        <div className="showcase-grid">
          <div className="work-list" role="tablist" aria-label="Selected Nebtra projects">
            {VENTURES.map((venture) => (
              <button
                key={venture.id}
                type="button"
                role="tab"
                aria-selected={venture.id === activeVenture.id}
                className="work-row-btn"
                onClick={() => setActiveId(venture.id)}
              >
                <span className="work-num">{venture.num}</span>
                <span>
                  <span className="work-row-title">{venture.title}</span>
                  <span className="work-row-sub">{venture.tagline}</span>
                </span>
                <span className="work-row-model">{venture.model}</span>
              </button>
            ))}
          </div>

          <div key={activeVenture.id} className="work-preview-card" role="tabpanel">
            <VentureVisualStage venture={activeVenture} />

            <p style={{ margin: 0, fontSize: '15.5px', lineHeight: 1.6, color: 'rgba(244,243,239,0.78)' }}>
              {activeVenture.summary}
            </p>

            <ul className="work-bullets">
              {activeVenture.highlights.map((item) => (
                <li key={item}>
                  <span className="work-bullet-mark" aria-hidden="true">↗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="bento-chip-list">
              {activeVenture.stack.map((tech) => (
                <span
                  key={tech}
                  className="bento-chip"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    borderColor: 'rgba(255,255,255,0.14)',
                    color: '#F4F3EF',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
