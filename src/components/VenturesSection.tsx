import React, { useState } from 'react';
import { VENTURES, type VentureCaseStudy } from '../data/content';
import Reveal from './Reveal';

type FilterModel = 'ALL' | VentureCaseStudy['model'];

const FILTER_OPTIONS: { value: FilterModel; label: string }[] = [
  { value: 'ALL', label: `All (${VENTURES.length})` },
  { value: 'Shared Venture', label: 'Shared Venture' },
  { value: 'Fixed Sprint', label: 'Fixed Sprint' },
];

const VentureMockStage: React.FC<{ venture: VentureCaseStudy; compact?: boolean }> = ({
  venture,
  compact = false,
}) => (
  <div className={`plate-mock${compact ? ' is-compact' : ''}`}>
    {venture.visualType === 'kestrel' && (
      <div className="plate-mock-stack">
        <div className="plate-mock-row is-hot">
          <span>Supplier Quote #402</span>
          <span className="plate-mock-accent">−14.2%</span>
        </div>
        <div className="plate-mock-row">
          <span>Freight Allocation</span>
          <span className="plate-mock-muted">Verified</span>
        </div>
        <div className="plate-mock-row">
          <span>Margin Risk Alert</span>
          <span className="plate-mock-muted">Flagged</span>
        </div>
        <div className="plate-mock-row">
          <span>Auto-Normalized Lines</span>
          <span className="plate-mock-ok">24 / 24</span>
        </div>
      </div>
    )}

    {venture.visualType === 'verdict' && (
      <div className="plate-mock-stack">
        <div className="plate-mock-clause">
          <div className="plate-clause-label">CLAUSE 8.2 · INDEMNITY</div>
          <div className="plate-clause-text">
            Liability cap deviates from playbook rule #14. Suggested redline grounded in approved MSA template.
          </div>
        </div>
        <div className="plate-clause-chips">
          <span className="plate-pill">96.4% grounded</span>
          <span className="plate-tag-chip">180 evals</span>
        </div>
      </div>
    )}

    {venture.visualType === 'pulse' && (
      <div className="scene-bars plate-bars" aria-hidden="true">
        {[34, 48, 44, 62, 71, 66, 84, 92, 100].map((h, i) => (
          <div
            key={i}
            className={`scene-bar${i >= 6 ? ' is-coral' : ''}`}
            style={{
              height: `${h}%`,
              animationDelay: `${i * 0.12}s`,
            }}
          />
        ))}
      </div>
    )}
  </div>
);

export const VenturesSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterModel>('ALL');
  const visible =
    filter === 'ALL' ? VENTURES : VENTURES.filter((v) => v.model === filter);

  return (
    <section className="showcase-band" id="work" aria-labelledby="work-heading">
      <div className="showcase-bg-grid" aria-hidden="true" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <Reveal>
          <div className="plate-top-bar">
            <div>
              <p className="eyebrow-label">Selected Work</p>
              <h2
                className="section-heading"
                id="work-heading"
                style={{ color: '#F4F3EF', maxWidth: '15ch' }}
              >
                Products engineered to carry real revenue.
              </h2>
            </div>

            <div className="plate-filters" role="group" aria-label="Filter projects by model">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className="plate-filter-btn"
                  aria-pressed={filter === opt.value}
                  onClick={() => setFilter(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="gallery-grid" key={filter}>
            {visible.map((venture, idx) => {
              const isFeatured = filter === 'ALL' && idx === 0;
              return (
                <article
                  key={venture.id}
                  className={`plate${isFeatured ? ' is-featured' : ' is-half'}`}
                >
                  {isFeatured ? (
                    <>
                      <div className="plate-copy">
                        <div className="plate-meta">
                          <span>
                            {venture.num} · {venture.timeline}
                          </span>
                          <span className="plate-pill">{venture.model}</span>
                        </div>
                        <h3 className="plate-title">{venture.title}</h3>
                        <p className="plate-subtitle">{venture.tagline}</p>
                        <p className="plate-desc">{venture.summary}</p>
                        <div className="plate-kpis">
                          {venture.metrics.map((m) => (
                            <div key={m.label}>
                              <strong>{m.value}</strong>
                              <small>{m.label}</small>
                            </div>
                          ))}
                        </div>
                        <div className="plate-tags">
                          {venture.stack.map((tech) => (
                            <span key={tech} className="plate-tag-chip">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <VentureMockStage venture={venture} />
                    </>
                  ) : (
                    <>
                      <div>
                        <div className="plate-meta">
                          <span>
                            {venture.num} · {venture.timeline}
                          </span>
                          <span
                            className={`plate-pill${
                              venture.model === 'Fixed Sprint' ? ' is-neutral' : ''
                            }`}
                          >
                            {venture.model}
                          </span>
                        </div>
                        <h3 className="plate-title">{venture.title}</h3>
                        <p className="plate-subtitle">{venture.tagline}</p>
                        <VentureMockStage venture={venture} compact />
                        <p className="plate-desc" style={{ marginTop: 18 }}>
                          {venture.summary}
                        </p>
                      </div>
                      <div>
                        <div className="plate-kpis">
                          {venture.metrics.map((m) => (
                            <div key={m.label}>
                              <strong>{m.value}</strong>
                              <small>{m.label}</small>
                            </div>
                          ))}
                        </div>
                        <div className="plate-tags">
                          {venture.stack.map((tech) => (
                            <span key={tech} className="plate-tag-chip">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
