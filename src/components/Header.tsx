import React, { useCallback, useEffect, useRef, useState } from 'react';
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
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [pillRect, setPillRect] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const targetId = hoveredId ?? activeId;

  const syncSpotlightPill = useCallback(() => {
    const navEl = navRef.current;
    if (!navEl || !targetId) {
      setPillRect((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const anchor = linkRefs.current[targetId];
    if (!anchor) {
      setPillRect((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const navBox = navEl.getBoundingClientRect();
    const linkBox = anchor.getBoundingClientRect();
    const left = linkBox.left - navBox.left;
    const width = linkBox.width;
    setPillRect((prev) =>
      Math.abs(prev.left - left) < 0.5 && Math.abs(prev.width - width) < 0.5 && prev.visible
        ? prev
        : { left, width, visible: true }
    );
  }, [targetId]);

  useEffect(() => {
    syncSpotlightPill();
  }, [syncSpotlightPill]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    let raf = 0;
    const ro = new ResizeObserver(() => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(syncSpotlightPill);
    });
    ro.observe(navEl);
    return () => {
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [syncSpotlightPill]);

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

  const isDark = theme === 'dark';

  return (
    <header className="nav-wrapper" ref={headerRef}>
      <div className="nav-pill">
        <a href="#top" className="brand-link" aria-label="NEBTRA Home">
          <NebtraMark size={24} />
          <span className="brand-name">{BRAND.name}</span>
        </a>

        {/* UberDesigner Spotlight-Tabs inspired sliding glass pill + coral top rim beam */}
        <nav
          className="nav-links"
          ref={navRef}
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredId(null)}
        >
          <span
            className="nav-spotlight-pill"
            aria-hidden="true"
            data-visible={pillRect.visible ? 'true' : 'false'}
            style={{
              width: `${pillRect.width}px`,
              transform: `translate3d(${pillRect.left}px, 0, 0)`,
            }}
          >
            <span className="nav-spotlight-beam" />
          </span>

          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            const isLit = targetId === item.id;
            return (
              <a
                key={item.href}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={item.href}
                className={`nav-item${isActive ? ' is-active' : ''}${isLit ? ' is-lit' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="nav-right">
          {/* UberDesigner Lens-Switch inspired frosted glass Light/Dark toggle */}
          <button
            type="button"
            className="lens-theme-switch"
            data-mode={theme}
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            title={`Toggle theme (${isDark ? 'Light' : 'Dark'}) [T]`}
          >
            <span className="lens-track-filament" aria-hidden="true" />
            <span className="lens-track-icons" aria-hidden="true">
              <span className={`lens-glyph${!isDark ? ' is-lit' : ''}`}>
                <IconSun size={12} />
              </span>
              <span className={`lens-glyph${isDark ? ' is-lit' : ''}`}>
                <IconMoon size={12} />
              </span>
            </span>
            <span className="lens-knob" aria-hidden="true">
              <span className="lens-knob-sheen" />
              {isDark ? <IconMoon size={13} /> : <IconSun size={13} />}
            </span>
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
