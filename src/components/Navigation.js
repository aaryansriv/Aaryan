'use client';

import { useEffect, useState, useRef } from 'react';

const SECTIONS = [
  { id: 'home', label: 'Home', hasAvatar: true },
  { id: 'journey', label: 'Journey' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home');
  const navRef = useRef(null);
  const indRef = useRef(null);
  const linksRef = useRef({});

  // Update floating indicator position
  const updateIndicator = (id) => {
    const linkEl = linksRef.current[id];
    const navEl = navRef.current;
    const indEl = indRef.current;
    if (!linkEl || !navEl || !indEl) return;

    const linkRect = linkEl.getBoundingClientRect();
    const navRect = navEl.getBoundingClientRect();

    indEl.style.width = `${linkRect.width}px`;
    indEl.style.transform = `translateX(${linkRect.left - navRect.left}px)`;
    indEl.classList.add('on');
  };

  useEffect(() => {
    updateIndicator(activeSection);
  }, [activeSection]);

  useEffect(() => {
    // Observe sections using IntersectionObserver for optimal performance
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
          setActiveSection(entry.target.id);
        }
      });
    }, {
      rootMargin: '-20% 0px -40% 0px',
      threshold: [0.3]
    });

    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    const handleResize = () => updateIndicator(activeSection);
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [activeSection]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setActiveSection(id);
    const target = document.getElementById(id);
    if (!target) return;

    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: 0, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="nav" id="mainNav" ref={navRef} aria-label="Main Navigation">
      <div className="ind" ref={indRef}></div>
      {SECTIONS.map(s => {
        const isActive = activeSection === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            ref={el => (linksRef.current[s.id] = el)}
            className={isActive ? 'on' : ''}
            data-section={s.id}
            onClick={(e) => handleLinkClick(e, s.id)}
          >
            {s.hasAvatar && <span className="nav-av" aria-hidden="true">AS</span>}
            <span>{s.label}</span>
          </a>
        );
      })}
      <div className="sep"></div>
      <a
        href="/Aaryan_Srivastava_Schineder.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="cta"
      >
        Resume ↗
      </a>
    </nav>
  );
}
