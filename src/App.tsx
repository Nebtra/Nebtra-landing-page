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
import { FooterMorphLogo } from './components/FooterMorphLogo';
import Reveal from './components/Reveal';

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
        {/* Approved Hero with React Bits SideRays & Interactive 49x41 Pixel Mark */}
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

        {/* Core 5-Engineer Architectural Roster */}
        <section className="studio-section" id="team" aria-labelledby="team-heading">
          <div className="container">
            <Reveal>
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
            </Reveal>

            <Reveal delay={80}>
              <div className="team-roster" role="list">
                {CORE_TEAM.map((member) => (
                  <article key={member.index} className="roster-row" role="listitem">
                    <span className="roster-index">{member.index}</span>
                    <h3 className="roster-role">{member.role}</h3>
                    <p className="roster-focus">{member.focus}</p>
                    <span className="roster-tag">{member.deliverable}</span>
                  </article>
                ))}
              </div>
            </Reveal>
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
                <li><a href="#brief">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Connect</h3>
              <ul className="footer-list">
                <li><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
                <li style={{ color: 'var(--ink-faint)' }}>{BRAND.location}</li>
              </ul>
            </div>
          </div>

          {/* Desktop (> 900px): Code-brackets to logo morph canvas */}
          <FooterMorphLogo theme={theme} />

          {/* Tablet & Mobile (<= 900px): Existing monumental wordmark preserved */}
          <div className="footer-monument" aria-hidden="true">
            <span>
              NEBTRA<span className="footer-monument-dot">.</span>
            </span>
          </div>

          <div className="footer-meta-bar">
            <span>© {new Date().getFullYear()} NEBTRA Studio. All rights reserved.</span>
            <div className="footer-meta-right">
              <span>Press T for {theme === 'light' ? 'Dark' : 'Light'} Mode</span>
              <a href="#top" className="back-top-pill" aria-label="Back to top">
                <span>Top</span>
                <span aria-hidden="true">↑</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default App;
