import React, { useState } from 'react';
import { PARTNERSHIP_OPTIONS, type PartnershipOption } from '../data/content';
import { IconArrowUpRight } from './Icons';
import Reveal from './Reveal';

interface PartnershipSectionProps {
  onSelectModelForBrief: (model: 'Shared Revenue' | 'Fixed Build') => void;
}

const LEDGER_ROWS = [
  {
    key: 'Upfront / Pricing',
    shared: {
      value: 'Reduced build retainer',
      note: 'Lower cash outlay while we co-invest engineering time',
    },
    fixed: {
      value: 'Fixed milestone fee',
      note: 'Predictable scope and budget with zero revenue share',
    },
  },
  {
    key: 'Alignment',
    shared: {
      value: 'Agreed revenue-share %',
      note: 'Incentives stay tied directly to customer revenue',
    },
    fixed: {
      value: 'Verified slice by slice',
      note: 'Weekly staging acceptance before each milestone sign-off',
    },
  },
  {
    key: 'Launch Window',
    shared: { value: '5–8 weeks to v1', note: '' },
    fixed: { value: '4–6 week sprint', note: '' },
  },
  {
    key: 'Codebase & IP',
    shared: {
      value: 'Clean & buyout-ready',
      note: 'Full Git access from Day 1, zero vendor lock-in',
    },
    fixed: {
      value: '100% client IP on handoff',
      note: 'Full Git history, CI/CD pipelines & architecture docs',
    },
  },
];

const MOBILE_META: Record<
  PartnershipOption['id'],
  {
    eyebrow: string;
    prompt: string;
    timelineChip: string;
    mixTag: string;
    segA: number;
    segB: number;
    lblA: string;
    lblB: string;
  }
> = {
  shared: {
    eyebrow: '01 / CO-BUILDER',
    prompt:
      'I have domain edge or pilot demand — I want lower upfront cost and an engineering partner sharing the upside.',
    timelineChip: '5–8 wks',
    mixTag: 'Shared Risk & Upside',
    segA: 42,
    segB: 58,
    lblA: 'Reduced Retainer',
    lblB: 'Revenue Share Upside',
  },
  fixed: {
    eyebrow: '02 / MILESTONE BUILD',
    prompt:
      'We have budget and clear scope — deliver production software fast with 100% client IP and zero revenue share.',
    timelineChip: '4–6 wks',
    mixTag: '100% Milestone Fee',
    segA: 100,
    segB: 0,
    lblA: 'Fixed Milestone Build',
    lblB: '0% Revenue Share',
  },
};

export const PartnershipSection: React.FC<PartnershipSectionProps> = ({
  onSelectModelForBrief,
}) => {
  const [selected, setSelected] = useState<PartnershipOption['id']>('shared');
  const sharedOpt =
    PARTNERSHIP_OPTIONS.find((item) => item.id === 'shared') ?? PARTNERSHIP_OPTIONS[0];
  const fixedOpt =
    PARTNERSHIP_OPTIONS.find((item) => item.id === 'fixed') ?? PARTNERSHIP_OPTIONS[1];
  const activeOption = selected === 'shared' ? sharedOpt : fixedOpt;
  const activeMix = MOBILE_META[selected];

  const handleSelect = (id: PartnershipOption['id']) => {
    onSelectModelForBrief(id === 'shared' ? 'Shared Revenue' : 'Fixed Build');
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
          <div className="partner-intro-bar">
            <div>
              <p className="eyebrow-label">Partnership Models</p>
              <h2 className="section-heading" id="partner-heading">
                Pick the alignment that fits your venture.
              </h2>
            </div>

            {/* Desktop (> 900px): Column highlight toggle for Option 2 Ledger */}
            <div
              className="partner-focus-pills"
              role="group"
              aria-label="Highlight partnership model column"
            >
              {PARTNERSHIP_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="partner-focus-pill"
                  aria-pressed={selected === item.id}
                  onClick={() => setSelected(item.id)}
                >
                  Highlight {item.name}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          {/* Desktop (> 900px) — Option 2: Swiss Editorial Term Ledger */}
          <div className="partner-desktop-ledger" aria-label="Partnership terms comparison">
            <div className="ledger-head">
              <div className="ledger-stub">
                <span>
                  Term Sheet
                  <br />
                  Comparison
                </span>
                <span>2 Models</span>
              </div>

              {PARTNERSHIP_OPTIONS.map((item, idx) => {
                const isFocused = selected === item.id;
                return (
                  <div
                    key={item.id}
                    className={`ledger-col-head${isFocused ? ' is-focused' : ''}`}
                    onClick={() => setSelected(item.id)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isFocused}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelected(item.id);
                      }
                    }}
                  >
                    <div className="ledger-col-meta">
                      <span className="ledger-col-index">0{idx + 1}</span>
                      <span
                        className={`ledger-col-badge${item.id === 'fixed' ? ' is-neutral' : ''}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="ledger-col-title">{item.name}</h3>
                    <p className="ledger-col-headline">{item.headline}</p>
                    <p className="ledger-col-summary">{item.summary}</p>
                  </div>
                );
              })}
            </div>

            {LEDGER_ROWS.map((row) => (
              <div key={row.key} className="ledger-row">
                <div className="ledger-row-key">{row.key}</div>
                <div
                  className={`ledger-row-cell${selected === 'shared' ? ' is-focused' : ''}`}
                >
                  <span>{row.shared.value}</span>
                  {row.shared.note && <small>{row.shared.note}</small>}
                </div>
                <div
                  className={`ledger-row-cell${selected === 'fixed' ? ' is-focused' : ''}`}
                >
                  <span>{row.fixed.value}</span>
                  {row.fixed.note && <small>{row.fixed.note}</small>}
                </div>
              </div>
            ))}

            <div className="ledger-row">
              <div className="ledger-row-key">Best Fit For</div>
              {PARTNERSHIP_OPTIONS.map((item) => (
                <div
                  key={item.id}
                  className={`ledger-row-cell${selected === item.id ? ' is-focused' : ''}`}
                >
                  <ul className="ledger-check-list">
                    {item.idealFor.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="ledger-row">
              <div className="ledger-row-key">Next Step</div>
              {PARTNERSHIP_OPTIONS.map((item) => (
                <div
                  key={item.id}
                  className={`ledger-row-cell${selected === item.id ? ' is-focused' : ''}`}
                >
                  <div>
                    <button
                      type="button"
                      className="cta-pill cta-primary"
                      onClick={() => handleSelect(item.id)}
                    >
                      <span>{item.cta}</span>
                      <span className="cta-arrow">
                        <IconArrowUpRight size={15} />
                      </span>
                    </button>
                  </div>
                  <p className="ledger-guarantee">{item.guarantee}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Smaller screens (<= 900px) — Option 3: Interactive Fit Selector & Deal Blueprint */}
          <div className="partner-mobile-selector">
            <div className="selector-rail" role="tablist" aria-label="Choose partnership model">
              <p className="selector-prompt">Which sounds more like you?</p>

              {PARTNERSHIP_OPTIONS.map((item) => {
                const meta = MOBILE_META[item.id];
                const isSelected = selected === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className="partner-model-tile"
                    onClick={() => setSelected(item.id)}
                  >
                    <div className="tile-top">
                      <span className="tile-num">{meta.eyebrow}</span>
                      <span className="tile-radio" aria-hidden="true" />
                    </div>
                    <h3 className="tile-name">{item.name}</h3>
                    <p className="tile-trigger">{meta.prompt}</p>
                    <div className="tile-meta">
                      <span className="tile-chip is-accent">{item.badge}</span>
                      <span className="tile-chip">{meta.timelineChip}</span>
                    </div>
                  </button>
                );
              })}

              <div className="split-visual" aria-live="polite">
                <div className="sv-head">
                  <span>Commercial Alignment Mix</span>
                  <span>{activeMix.mixTag}</span>
                </div>
                <div className="sv-bar" aria-hidden="true">
                  <div className="sv-seg-a" style={{ width: `${activeMix.segA}%` }} />
                  {activeMix.segB > 0 && (
                    <div className="sv-seg-b" style={{ width: `${activeMix.segB}%` }} />
                  )}
                </div>
                <div className="sv-legend">
                  <strong>{activeMix.lblA}</strong>
                  <strong>{activeMix.lblB}</strong>
                </div>
              </div>
            </div>

            <div key={activeOption.id} className="partner-blueprint" role="tabpanel">
              <div>
                <span className="bp-badge">{activeOption.badge}</span>
                <h3 className="bp-headline">{activeOption.headline}</h3>
                <p className="bp-summary">{activeOption.summary}</p>

                <div className="bp-specs">
                  {activeOption.terms.map((row) => (
                    <div key={row.label} className="bp-spec">
                      <span>{row.label}</span>
                      <strong>{row.value}</strong>
                    </div>
                  ))}
                </div>

                <ul className="clean-list">
                  {activeOption.idealFor.map((bullet) => (
                    <li key={bullet}>
                      <span className="list-dot" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bp-foot">
                <p className="bp-guarantee">{activeOption.guarantee}</p>
                <button
                  type="button"
                  className="cta-pill cta-primary"
                  onClick={() => handleSelect(activeOption.id)}
                >
                  <span>{activeOption.cta}</span>
                  <span className="cta-arrow">
                    <IconArrowUpRight size={15} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
