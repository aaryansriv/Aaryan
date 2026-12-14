'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { contactTiles } from '../data/contactKeys';

export default function ContactSection({ isModalOpen }) {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const contactTitle = titleRef.current;
    let st;
    if (contactTitle) {
      const lines = contactTitle.querySelectorAll('.ln > span');
      lines.forEach((ln, i) => {
        gsap.fromTo(ln, {
          y: '110%',
        }, {
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact',
            start: 'top 70%',
            once: true,
          },
          delay: i * 0.12,
        });
      });
    }

    // Keyboard Shortcuts (1-5 and M, G, L, P, R)
    const handleKeyDown = (e) => {
      // Don't trigger if modal is open or typing in an input
      if (isModalOpen) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;

      const code = e.code;
      const keyMap = {
        Digit1: 1, Numpad1: 1, KeyM: 1,
        Digit2: 2, Numpad2: 2, KeyG: 2,
        Digit3: 3, Numpad3: 3, KeyL: 3,
        Digit4: 4, Numpad4: 4, KeyP: 4,
        Digit5: 5, Numpad5: 5, KeyR: 5,
      };

      const matchedNum = keyMap[code];
      if (!matchedNum) return;

      const tile = contactTiles.find(t => t.num === matchedNum);
      if (!tile) return;

      e.preventDefault();

      // Animate KBD hint
      const kbdEl = document.querySelector(`.keys kbd:nth-child(${matchedNum})`);
      if (kbdEl) {
        kbdEl.style.transform = 'translateY(-3px) scale(1.15)';
        kbdEl.style.background = 'rgba(19, 35, 58, 0.25)';
        setTimeout(() => {
          kbdEl.style.transform = '';
          kbdEl.style.background = '';
        }, 300);
      }

      // Animate tile button press
      const tileEl = document.querySelector(`.${tile.className}`);
      if (tileEl) {
        tileEl.classList.add('pressed');
        setTimeout(() => tileEl.classList.remove('pressed'), 250);
      }

      // Action
      if (tile.target === '_blank') {
        window.open(tile.href, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = tile.href;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="sky-bg">
        <img src="/images/night-sky.jpg" alt="Snowy Winter Night Skyline" className="sky-img" />
      </div>

      <div className="contact-content">
        <h2 className="contact-title" ref={titleRef}>
          <span className="ln"><span>Let's build</span></span>
          <span className="ln"><span>something</span></span>
          <span className="ln"><span>nobody</span></span>
          <span className="ln"><span className="rq2">rage quits.</span></span>
        </h2>
        <p className="contact-sub">
          Open to Software Developer, AI Engineer, and GenAI roles.<br />
          Full-time, internships, or high-impact projects. I reply fast.
        </p>

        {/* Tactile Icon Dock Container Card */}
        <div className="dock-card">
          <div className="contact-hint">
            <span>psst, press 1, 2, 3, 4, 5 (or M, G, L, P, R) on your keyboard:</span>
            <div className="keys">
              <kbd>1 · M</kbd>
              <kbd>2 · G</kbd>
              <kbd>3 · L</kbd>
              <kbd>4 · P</kbd>
              <kbd>5 · R</kbd>
            </div>
          </div>

          {/* Annotations and 3D Keycaps */}
          <div className="dock-row">
            {contactTiles.map(tile => (
              <div key={tile.num} className="dock-item">
                <span className="dock-note">{tile.note}</span>
                <a
                  href={tile.href}
                  target={tile.target}
                  rel={tile.target === '_blank' ? 'noopener noreferrer' : undefined}
                  className={`key-tile ${tile.className}`}
                  title={`Press ${tile.label} to activate`}
                >
                  <span className="key-lbl">{tile.label}</span>
                  {tile.iconType === 'mail' && (
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="white"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                  )}
                  {tile.iconType === 'github' && (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                  )}
                  {tile.iconType === 'linkedin' && (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                  )}
                  {tile.iconType === 'phone' && (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.41 11.41 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.41 11.41 0 0 0 .57 3.58 1 1 0 0 1-.25 1.02l-2.2 2.19z"/></svg>
                  )}
                  {tile.iconType === 'resume' && (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="#13233A"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                  )}
                </a>
                <span className="dock-sub">{tile.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="wrap footer-wrap">
          <div className="footer-col">
            <p className="footer-label">Direct email:</p>
            <p className="footer-email">
              <a href="mailto:aaryan.srivas@gmail.com" style={{ color: '#fff', textDecoration: 'none' }}>
                aaryan.srivas@gmail.com
              </a>
            </p>
          </div>
          <div className="footer-col">
            <p className="footer-label">Education & Location:</p>
            <p style={{ margin: 0, fontWeight: 600, color: '#fff' }}>Manipal University Jaipur · Lucknow · Hyderabad</p>
          </div>
          <div className="footer-col">
            <p className="footer-label">Resume download:</p>
            <p style={{ margin: 0 }}>
              <a href="/Aaryan_Srivastava_Schineder.pdf" target="_blank" rel="noopener noreferrer" style={{ color: '#FFD23F', fontWeight: 700, textDecoration: 'none' }}>
                Aaryan_Srivastava.pdf ↗
              </a>
            </p>
          </div>
        </div>
        <div className="wrap">
          <p className="footer-copy">© 2026 Aaryan Srivastava. Built with modern Next.js & React.</p>
        </div>
      </footer>
    </section>
  );
}
