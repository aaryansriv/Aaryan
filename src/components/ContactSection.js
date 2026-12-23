'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { contactTiles } from '../data/contactKeys';

function ArrowSvg({ direction = 'down' }) {
  return (
    <svg
      className={`dock-arrow dock-arrow--${direction}`}
      width="16"
      height="22"
      viewBox="0 0 16 22"
      fill="none"
      aria-hidden="true"
    >
      {direction === 'down' ? (
        <path
          d="M6 2c2 5 3 11 3 17M5 15l4 4 4-4"
          stroke="#FF6B4A"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M9 20c-1-5-1-11-1-17M4 7l4-4 4 4"
          stroke="#FF6B4A"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function ContactSection({ isModalOpen }) {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const contactTitle = titleRef.current;
    if (contactTitle) {
      const lines = contactTitle.querySelectorAll('.ln > span');
      lines.forEach((ln, i) => {
        gsap.fromTo(
          ln,
          { y: '110%' },
          {
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.contact',
              start: 'top 70%',
              once: true,
            },
            delay: i * 0.12,
          }
        );
      });
    }

    const handleKeyDown = (e) => {
      if (isModalOpen) return;
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.target.isContentEditable
      ) {
        return;
      }

      const keyMap = {
        Digit1: 1, Numpad1: 1, KeyM: 1,
        Digit2: 2, Numpad2: 2, KeyI: 2,
        Digit3: 3, Numpad3: 3, KeyL: 3,
        Digit4: 4, Numpad4: 4, KeyG: 4,
        Digit5: 5, Numpad5: 5, KeyR: 5,
      };

      const matchedNum = keyMap[e.code];
      if (!matchedNum) return;

      const tile = contactTiles.find((t) => t.num === matchedNum);
      if (!tile) return;

      e.preventDefault();

      const kbdEl = document.querySelector(`.dock-card-v2 .keys kbd:nth-child(${matchedNum})`);
      if (kbdEl) {
        kbdEl.classList.add('is-hit');
        setTimeout(() => kbdEl.classList.remove('is-hit'), 260);
      }

      const tileEl = document.querySelector(`.dock-card-v2 .${tile.className}`);
      if (tileEl) {
        tileEl.classList.add('pressed');
        setTimeout(() => tileEl.classList.remove('pressed'), 240);
      }

      if (tile.target === '_blank') {
        window.open(tile.href, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = tile.href;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText('aaryan.srivas@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="sky-bg">
        <img src="/images/night-sky.jpg" alt="Snowy Winter Night Skyline" className="sky-img" />
      </div>

      <div className="contact-content">
        <h2 className="contact-title" ref={titleRef}>
          <span className="ln"><span>Let&apos;s build</span></span>
          <span className="ln"><span>something</span></span>
          <span className="ln"><span className="rq2">worth shipping.</span></span>
        </h2>
        <p className="contact-sub">
          Open to opportunities in Software Development, AI Engineering and Generative AI.<br />
          Always excited to solve real problems and build meaningful products.
        </p>

        {/* Upgraded Tactile Keyboard Dock */}
        <div className="dock-card dock-card-v2">
          <div className="contact-hint">
            <span>psst, these work on your keyboard too:</span>
            <div className="keys">
              {contactTiles.map((t) => (
                <kbd key={t.letter}>{t.letter}</kbd>
              ))}
            </div>
          </div>

          <div className="dock-row-v2">
            {contactTiles.map((tile) => {
              const isTop = tile.notePos === 'top';
              return (
                <div key={tile.num} className={`dock-item-v2 ${isTop ? 'is-top' : 'is-bottom'}`}>
                  <div className="dock-note-slot dock-note-slot--top">
                    {isTop && (
                      <>
                        <span className="dock-note-v2">
                          {tile.note}
                          {tile.sub && <span className="dock-sub-inline">{tile.sub}</span>}
                        </span>
                        <ArrowSvg direction="down" />
                      </>
                    )}
                  </div>

                  <div className="dock-key-bezel">
                    <a
                      href={tile.href}
                      target={tile.target}
                      rel={tile.target === '_blank' ? 'noopener noreferrer' : undefined}
                      className={`key-tile key-tile-v2 ${tile.className}`}
                      title={`Press ${tile.letter} to open`}
                      aria-label={`${tile.iconType} (${tile.letter})`}
                    >
                      <span className="key-lbl-v2">{tile.letter}</span>
                      {tile.iconType === 'mail' && (
                        <svg width="38" height="38" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                          <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                        </svg>
                      )}
                      {tile.iconType === 'instagram' && (
                        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                          <circle cx="12" cy="12" r="4.2" />
                          <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none" />
                        </svg>
                      )}
                      {tile.iconType === 'linkedin' && (
                        <svg width="38" height="38" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      )}
                      {tile.iconType === 'github' && (
                        <svg width="38" height="38" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                      )}
                      {tile.iconType === 'resume' && (
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#18181B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 4v14" />
                          <path d="m6 13 6 6 6-6" />
                        </svg>
                      )}
                    </a>
                  </div>

                  <div className="dock-note-slot dock-note-slot--bottom">
                    {!isTop && (
                      <>
                        <ArrowSvg direction="up" />
                        <span className="dock-note-v2">
                          {tile.note}
                          {tile.copyable && (
                            <button
                              type="button"
                              className="dock-copy-btn"
                              onClick={handleCopyEmail}
                              title="Copy email"
                            >
                              {copied ? 'Copied!' : tile.sub}
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <rect x="9" y="9" width="13" height="13" rx="2" />
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                              </svg>
                            </button>
                          )}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
