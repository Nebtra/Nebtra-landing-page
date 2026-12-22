import React, { useEffect, useRef, useState } from 'react';
import { BRAND } from '../data/content';
import { NebtraMark } from './NebtraMark';
import { IconArrowUpRight, IconClose, IconMenu, IconMoon, IconSun } from './Icons';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'partner', label: 'Partner', href: '#partner' },
  { id: 'brief', label: 'Contact', href: '#brief' },
];

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [progress, setProgress] = useState<number>(0);
  const headerRef = useRef<HTMLElement | null>(null);

  // Scroll progress hairline (GPU scaleX via rAF)
  useEffect(() => {
    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      setProgress(ratio);
      if (ratio > 0.94) {
        setActiveId('brief');
      } else if (window.scrollY < 260) {
        setActiveId('');
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Scroll-spy for active navbar pill highlight
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const doc = document.documentElement;
        if (window.scrollY + window.innerHeight >= doc.scrollHeight - 160) {
          setActiveId('brief');
          return;
        }
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        } else if (window.scrollY < 260) {
          setActiveId('');
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: [0, 0.25, 0.5, 0.75] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close mobile drawer on Escape or click outside
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [open]);

  return (
    <header className="nav-wrapper" ref={headerRef}>
      <div className="nav-pill">
        <a href="#top" className="brand-link" aria-label="NEBTRA Home">
          <NebtraMark size={24} />
          <span className="brand-name">{BRAND.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-item${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
              >
                {item.label}
              </a>
            );
          })}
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

        {/* Razor-thin Signal Coral scroll progress indicator */}
        <div
          className="nav-progress-bar"
          aria-hidden="true"
          style={{ transform: `scaleX(${progress.toFixed(4)})` }}
        />
      </div>

      <div className="mobile-sheet" data-open={open}>
        {NAV_LINKS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.href}
              href={item.href}
              className={`nav-item${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          );
        })}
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
