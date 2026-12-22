import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/content';
import Reveal from './Reveal';

/**
 * Contained FAQ Accordion adapted from 21st.dev @boardui/accordion (id 45610)
 * Styled strictly in NEBTRA's Alabaster / Obsidian / Signal Coral design tokens.
 */
export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      className="studio-section faq-band"
      id="faq"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <Reveal>
        <div className="faq-layout">
          <div>
            <p className="eyebrow-label">FAQ</p>
            <h2 className="section-heading" id="faq-heading">
              Clear answers before we build.
            </h2>
            <p className="section-copy" style={{ marginTop: 18 }}>
              No hidden retainers, vague timelines, or vendor lock-in. Here is how founders work with Nebtra day to day.
            </p>
          </div>

          <div className="accordion-tray" role="list">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="accordion-card"
                  data-expanded={isOpen}
                  role="listitem"
                >
                  <h3 className="accordion-heading">
                    <button
                      type="button"
                      className="accordion-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                    >
                      <span>{item.question}</span>
                      <span className="accordion-plus" aria-hidden="true">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    className="accordion-panel-wrap"
                  >
                    <div className="accordion-panel-inner">
                      <p className="accordion-answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
};
