import React, { useEffect, useState } from 'react';
import { BRAND, CORE_TEAM } from './data/content';
import { Header } from './components/Header';
import { KineticHero } from './components/KineticHero';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { VenturesSection } from './components/VenturesSection';
import { WorkflowInspector } from './components/WorkflowInspector';
import { PartnershipSection } from './components/PartnershipSection';
import { FaqSection } from './components/FaqSection';
import { VentureBriefForm, type ModelChoice } from './components/VentureBriefForm';
import { NebtraMark } from './components/NebtraMark';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [preferredModel, setPreferredModel] = useState<ModelChoice>('Shared Revenue');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === 't') {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main>
        {/* Show-stopping Kinetic Hero with React Bits SideRays */}
        <KineticHero theme={theme} />

        {/* Editorial Infinite Marquee Band */}
        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-group">
                {BRAND.marqueeItems.map((text) => (
                  <span key={`${dup}-${text}`} className="marquee-item">
                    <span>{text}</span>
                    <span className="marquee-dot" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Asymmetric Spotlight Capabilities Bento */}
        <CapabilitiesBento />

        {/* Full-Bleed Dark Obsidian Selected Work Showcase */}
        <VenturesSection />

        {/* Fluid 4-Step Process Timeline */}
        <WorkflowInspector />

        {/* Shared Venture vs Fixed Sprint Switcher */}
        <PartnershipSection onSelectModelForBrief={setPreferredModel} />

        {/* Core 5-Engineer Studio Strip */}
        <section className="studio-section" id="team" aria-labelledby="team-heading">
          <div className="container">
            <div className="section-intro">
              <div>
                <p className="eyebrow-label">The Core Team</p>
                <h2 className="section-heading" id="team-heading">
                  Five builders. Zero account layers.
                </h2>
              </div>
              <p className="section-copy">
                You collaborate directly with the engineers shipping your code — combining systems architecture, applied AI, product engineering, design craft, and infrastructure rigor.
              </p>
            </div>

            <div className="team-strip">
              {CORE_TEAM.map((member) => (
                <article key={member.initials} className="team-tile">
                  <div className="team-avatar" aria-hidden="true">
                    {member.initials}
                  </div>
                  <h3 className="team-tile-role">{member.role}</h3>
                  <p className="team-tile-desc">{member.focus}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Founders FAQ (21st.dev Contained Accordion) */}
        <FaqSection />

        {/* Venture Brief Inquiry Section */}
        <VentureBriefForm preferredModel={preferredModel} />
      </main>

      {/* Monumental Studio Footer */}
      <footer className="studio-footer">
        <div className="container">
          <div className="footer-top-grid">
            <div>
              <a href="#top" className="brand-link" style={{ marginBottom: 16 }}>
                <NebtraMark size={28} />
                <span className="brand-name">{BRAND.name}</span>
              </a>
              <p style={{ margin: '14px 0 0', maxWidth: '38ch', color: 'var(--ink-muted)', fontSize: '15.5px', lineHeight: 1.6 }}>
                A student software studio operating at senior production standards — turning ambitious business ideas into custom web platforms, AI tools, and shared ventures.
              </p>
            </div>

            <div>
              <h3 className="footer-heading">Explore</h3>
              <ul className="footer-list">
                <li><a href="#capabilities">Capabilities</a></li>
                <li><a href="#work">Selected Work</a></li>
                <li><a href="#process">Process</a></li>
                <li><a href="#partner">Partnership Models</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="./nebtra-glass.html">3D Glass Hero ↗</a></li>
                <li><a href="#brief">Start a Venture</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Connect</h3>
              <ul className="footer-list">
                <li><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
                <li>
                  <a href={BRAND.identityUrl} target="_blank" rel="noreferrer">
                    Brand Identity v2.0 ↗
                  </a>
                </li>
                <li style={{ color: 'var(--ink-faint)' }}>{BRAND.location}</li>
              </ul>
            </div>
          </div>

          <div className="footer-monument" aria-hidden="true">
            <span>
              NEBTRA<span className="footer-monument-dot">.</span>
            </span>
          </div>

          <div className="footer-meta-bar">
            <span>© {new Date().getFullYear()} NEBTRA Studio. All rights reserved.</span>
            <span>Structured Workflow · Shared Ventures · Press T for {theme === 'light' ? 'Dark' : 'Light'} Mode</span>
          </div>
        </div>
      </footer>
    </>
  );
};

export default App;
