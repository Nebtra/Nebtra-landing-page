import React, { useState } from 'react';
import Reveal from './Reveal';

interface CapabilityIndexItem {
  id: string;
  num: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  visual: React.ReactNode;
}

const CAPABILITY_ITEMS: CapabilityIndexItem[] = [
  {
    id: 'ai',
    num: '01',
    title: 'AI Tools & LLM Orchestration',
    category: 'Production Intelligence',
    description:
      'Structured outputs, grounded retrieval, latency monitoring, and automated evaluation suites — real intelligence engineered for reliability, never fragile prompt wrappers.',
    tags: ['Multi-model routing', 'RAG pipelines', 'Eval suites', 'Cost telemetry'],
    visual: (
      <div className="cap-visual-box">
        <div className="cap-flow-strip" aria-hidden="true">
          <span className="cap-node">Prompt</span>
          <span className="cap-arrow">→</span>
          <span className="cap-node is-hot">LLM Router</span>
          <span className="cap-arrow">→</span>
          <span className="cap-node">Eval Gate</span>
          <span className="cap-arrow">→</span>
          <span className="cap-node">Ship</span>
        </div>
        <ul className="cap-deliverables">
          <li>180+ automated regression checks per update</li>
          <li>Deterministic JSON schema enforcement</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'alignment',
    num: '02',
    title: 'Shared-Revenue Co-Building',
    category: 'Aligned Venture Model',
    description:
      'Bring domain expertise and real demand. We lower upfront build costs and tie our upside directly to the revenue your product generates — zero lock-in, buyout-ready code.',
    tags: ['Co-builder mindset', 'Lower upfront', 'Clear buyout clause'],
    visual: (
      <div className="cap-visual-box">
        <div className="cap-split-track" aria-label="Illustrative shared revenue split">
          <div className="cap-split-founder">Founder Majority Upside</div>
          <div className="cap-split-nebtra">NEBTRA</div>
        </div>
        <ul className="cap-deliverables">
          <li>Full Git repository access from Day 1</li>
          <li>Continuous post-launch shipping loop</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'platforms',
    num: '03',
    title: 'Custom Web Applications',
    category: 'Full-Stack Platforms',
    description:
      'Multi-tenant SaaS products, operational dashboards, and responsive customer portals built on typed APIs, reliable relational databases, and crisp UI systems.',
    tags: ['React & Next.js', 'TypeScript', 'PostgreSQL', 'Stripe & Auth'],
    visual: (
      <div className="cap-visual-box">
        <ul className="cap-deliverables">
          <li>Role-based auth &amp; multi-tenant isolation</li>
          <li>Mobile-first responsive layouts (375px → 1440px+)</li>
          <li>Clean modular components ready for handoff</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'performance',
    num: '04',
    title: 'Built For Speed',
    category: 'Performance Engineering',
    description:
      'Lean bundles, sub-100ms interactions, optimized database queries, and verified Core Web Vitals checked before every production cutover.',
    tags: ['Core Web Vitals', 'Edge caching', 'Query tuning'],
    visual: (
      <div className="cap-visual-box">
        <div className="cap-metric-big">
          <strong>58ms</strong>
          <span>P95 API Target</span>
        </div>
        <div className="cap-meter" aria-hidden="true">
          <span />
        </div>
      </div>
    ),
  },
  {
    id: 'reliability',
    num: '05',
    title: 'Live Observability & Handoff',
    category: 'Reliability & Scale',
    description:
      'Global edge deployments, structured error tracking, automated CI/CD gates, and crystal-clear documentation so your future team scales effortlessly.',
    tags: ['CI/CD Pipelines', 'OpenTelemetry', 'Playwright QA'],
    visual: (
      <div className="cap-visual-box">
        <ul className="cap-deliverables">
          <li>Automated preview builds on every PR</li>
          <li>Uptime checks &amp; real-time alert routing</li>
          <li>Runbooks &amp; architecture decision records</li>
        </ul>
      </div>
    ),
  },
];

export const CapabilitiesBento: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(CAPABILITY_ITEMS[0].id);

  return (
    <section
      className="studio-section"
      id="capabilities"
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <Reveal>
          <div className="section-intro">
            <div>
              <p className="eyebrow-label">Capabilities</p>
              <h2 className="section-heading" id="capabilities-heading">
                Everything you need to go from spark to shipped product.
              </h2>
            </div>
            <p className="section-copy">
              Clean horizontal rhythm with zero card clutter. Click any discipline to inspect deliverables, architecture proof, and stack details.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="cap-index-list">
            {CAPABILITY_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <article
                  key={item.id}
                  className="cap-index-row"
                  data-open={isOpen}
                >
                  <button
                    type="button"
                    className="cap-index-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`cap-panel-${item.id}`}
                    id={`cap-trigger-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                  >
                    <span className="cap-row-num">{item.num}</span>
                    <span className="cap-row-title">{item.title}</span>
                    <span className="cap-row-cat">{item.category}</span>
                    <span className="cap-row-icon" aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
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

                  <div
                    className="cap-index-panel"
                    id={`cap-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`cap-trigger-${item.id}`}
                  >
                    <div className="cap-index-panel-inner">
                      <div className="cap-panel-content">
                        <span aria-hidden="true" />
                        <div>
                          <p className="cap-panel-desc">{item.description}</p>
                          <div className="bento-chip-list">
                            {item.tags.map((tag) => (
                              <span key={tag} className="bento-chip">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        {item.visual}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
