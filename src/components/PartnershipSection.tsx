import React, { useState } from 'react';
import { PARTNERSHIP_OPTIONS, type PartnershipOption } from '../data/content';
import { IconArrowUpRight } from './Icons';
import Reveal from './Reveal';

interface PartnershipSectionProps {
  onSelectModelForBrief: (model: 'Shared Revenue' | 'Fixed Build') => void;
}

export const PartnershipSection: React.FC<PartnershipSectionProps> = ({
  onSelectModelForBrief,
}) => {
  const [selected, setSelected] = useState<PartnershipOption['id']>('shared');
  const option =
    PARTNERSHIP_OPTIONS.find((item) => item.id === selected) ?? PARTNERSHIP_OPTIONS[0];

  const handleSelect = () => {
    onSelectModelForBrief(option.id === 'shared' ? 'Shared Revenue' : 'Fixed Build');
    document.getElementById('brief')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="studio-section partner-band"
      id="partner"
      aria-labelledby="partner-heading"
    >
      <div className="container">
        <Reveal>
          <div className="section-intro">
            <div>
              <p className="eyebrow-label">Partnership Models</p>
              <h2 className="section-heading" id="partner-heading">
                Pick the alignment that fits your venture.
              </h2>
            </div>

            <div style={{ justifySelf: 'start' }}>
              <div className="sliding-switch" role="tablist" aria-label="Partnership options">
                {PARTNERSHIP_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={item.id === selected}
                    className="switch-btn"
                    onClick={() => setSelected(item.id)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
        <div key={option.id} className="partner-card" role="tabpanel">
          <div>
            <span
              className="bento-chip"
              style={{
                background: 'var(--accent-soft)',
                borderColor: 'transparent',
                color: 'var(--accent-ink)',
                fontWeight: 600,
              }}
            >
              {option.badge}
            </span>

            <h3 className="partner-headline">{option.headline}</h3>

            <p style={{ margin: '0 0 28px', fontSize: '16.5px', lineHeight: 1.6, color: 'var(--ink-muted)', maxWidth: '50ch' }}>
              {option.summary}
            </p>

            <ul className="clean-list" style={{ marginBottom: 32 }}>
              {option.idealFor.map((item) => (
                <li key={item}>
                  <span className="list-dot" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button type="button" className="cta-pill cta-primary" onClick={handleSelect}>
              <span>{option.cta}</span>
              <span className="cta-arrow">
                <IconArrowUpRight size={15} />
              </span>
            </button>
          </div>

          <div className="partner-specs">
            <div>
              {option.terms.map((row) => (
                <div key={row.label} className="partner-spec-row">
                  <span className="partner-spec-key">{row.label}</span>
                  <span className="partner-spec-val">{row.value}</span>
                </div>
              ))}
            </div>

            <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.55, color: 'var(--ink-muted)', paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
              {option.guarantee}
            </p>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
};
