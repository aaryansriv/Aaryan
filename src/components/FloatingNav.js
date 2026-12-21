'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import ScribbleLoopNav from './ScribbleLoopNav';
import FlowButton from './FlowButton';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'journey', label: 'Journey' },
  { id: 'brands', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const LABELS = NAV_ITEMS.map((item) => item.label);
const HREFS = NAV_ITEMS.map((item) => `#${item.id}`);

export default function FloatingNav() {
  const [activeIdx, setActiveIdx] = useState(1);
  const [isDark, setIsDark] = useState(true);
  const [viewportWidth, setViewportWidth] = useState(1280);
  const scrollLockUntilRef = useRef(0);

  // Sync with Day/Night toggle on <html>
  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark-mode'));
    };
    syncTheme();

    const mo = new MutationObserver(syncTheme);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => mo.disconnect();
  }, []);

  // Track responsive sizing without layout thrashing
  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Deterministic scrollspy that handles tall sticky sections (Hero, Journey, Brands CardDeal)
  useEffect(() => {
    let raf = 0;

    const updateActiveFromScroll = () => {
      raf = 0;
      if (performance.now() < scrollLockUntilRef.current) return;

      const docEl = document.documentElement;
      const nearBottom =
        window.scrollY + window.innerHeight >= docEl.scrollHeight - 48;
      if (nearBottom) {
        setActiveIdx(NAV_ITEMS.length);
        return;
      }

      const threshold = window.innerHeight * 0.42;
      let next = 1;
      for (let i = 0; i < NAV_ITEMS.length; i++) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          next = i + 1;
        }
      }
      setActiveIdx(next);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateActiveFromScroll);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToSection = (idx) => {
    const item = NAV_ITEMS[idx];
    if (!item) return;

    scrollLockUntilRef.current = performance.now() + 1000;
    setActiveIdx(idx + 1);

    const target = document.getElementById(item.id);
    if (!target) return;

    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: 0, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isNarrow = viewportWidth < 520;
  const isMobile = viewportWidth < 680;
  const fontSize = isNarrow ? 11.5 : isMobile ? 12.5 : 14;
  const itemGap = isNarrow ? 13 : isMobile ? 20 : 32;
  const strokeW = isNarrow ? 2.1 : 2.5;

  const advancedConfig = useMemo(
    () => ({
      hover: 55,
      rowY: 50,
      loopPadX: isNarrow ? 85 : 98,
      loopHeight: 226,
      loopOffsetY: 0,
      leadIn: isNarrow ? 68 : 84,
      curl: isNarrow ? 50 : 62,
      connectorSag: 10,
      moveMs: 740,
      drawMs: 520,
      skipExtra: 24,
      leanPx: 4,
      pressSquash: 6,
      glow: isDark ? 16 : 8,
      strokeOpacity: 100,
      textOpacity: 78,
    }),
    [isDark, isNarrow]
  );

  return (
    <nav className="nav scribble-dock" id="mainNav" aria-label="Main Navigation">
      <a
        href="#home"
        className="nav-brand-pill"
        aria-label="Scroll to top"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection(0);
        }}
      >
        <span className="nav-av" aria-hidden="true">
          AS
        </span>
      </a>

      <ScribbleLoopNav
        className="scribble-dock-track"
        theme={isDark ? 'dark' : 'light'}
        background="transparent"
        textColor={isDark ? 'rgba(245, 245, 245, 0.78)' : '#475569'}
        activeTextColor={isDark ? '#FFFFFF' : '#0F172A'}
        strokeColor={isDark ? '#5C85FF' : '#0a43ff'}
        items={LABELS}
        hrefs={HREFS}
        active={activeIdx}
        size={fontSize}
        gap={itemGap}
        strokeWidth={strokeW}
        speed={54}
        stretch={36}
        wobble={44}
        leave="return"
        demo={false}
        style={{ minHeight: 0, height: '100%' }}
        onSelect={(idx) => scrollToSection(idx)}
        advanced={advancedConfig}
      />

      <div className="sep" aria-hidden="true" />

      <FlowButton
        href="/Aaryan_Srivastava_Schineder.pdf"
        target="_blank"
        rel="noopener noreferrer"
        text="Resume"
        size="sm"
        variant="accent"
        className="nav-flow-cta"
      />
    </nav>
  );
}
