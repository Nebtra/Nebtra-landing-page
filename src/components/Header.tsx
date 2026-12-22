import React, { useState } from 'react';
import { BRAND } from '../data/content';
import { NebtraMark } from './NebtraMark';
import { IconArrowUpRight, IconClose, IconMenu, IconMoon, IconSun } from './Icons';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Partner', href: '#partner' },
  { label: 'Contact', href: '#brief' },
];

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-wrapper">
      <div className="nav-pill">
        <a href="#top" className="brand-link" aria-label="NEBTRA Home">
          <NebtraMark size={24} />
          <span className="brand-name">{BRAND.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="nav-item">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <button
            type="button"
            className="theme-orb"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Toggle theme (${theme === 'light' ? 'Dark' : 'Light'}) [T]`}
          >
            {theme === 'light' ? <IconMoon size={16} /> : <IconSun size={16} />}
          </button>

          <a href="#brief" className="cta-pill cta-primary cta-compact nav-cta-desktop">
            <span>Start a Venture</span>
            <span className="cta-arrow">
              <IconArrowUpRight size={14} />
            </span>
          </a>

          <button
            type="button"
            className="mobile-menu-trigger"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose size={18} /> : <IconMenu size={18} />}
          </button>
        </div>
      </div>

      <div className="mobile-sheet" data-open={open}>
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="nav-item"
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#brief"
          className="cta-pill cta-coral"
          style={{ marginTop: 8, width: '100%' }}
          onClick={() => setOpen(false)}
        >
          <span>Start a Venture</span>
          <IconArrowUpRight size={15} />
        </a>
      </div>
    </header>
  );
};
