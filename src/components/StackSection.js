'use client';

import { useState, useRef } from 'react';
import gsap from 'gsap';
import { stackChips } from '../data/stackData';

export default function StackSection() {
  const [isUnwrapped, setIsUnwrapped] = useState(false);
  const [isAnticipating, setIsAnticipating] = useState(false);
  const arenaRef = useRef(null);

  const handleUnwrap = () => {
    if (isUnwrapped || isAnticipating) return;
    setIsAnticipating(true);

    setTimeout(() => {
      setIsAnticipating(false);
      setIsUnwrapped(true);

      if (arenaRef.current) {
        const chips = arenaRef.current.querySelectorAll('.tech-chip');
        gsap.fromTo(chips, {
          scale: 0.1,
          y: 40,
          opacity: 0,
        }, {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.04,
          ease: 'back.out(1.8)',
        });
      }
    }, 550);
  };

  return (
    <section className="stack-section" id="stack">
      <div className="wrap">
        <div className="sec-head" style={{ textAlign: 'center', justifyItems: 'center' }}>
          <p className="kicker">
            <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            My stack
          </p>
          <h2>Tools, models & production engines.</h2>
          <p>The tech I use to engineer reliable systems. Tap the gift box to unpack.</p>
        </div>

        <div className={`gift-arena ${isUnwrapped ? 'unwrapped' : ''}`} id="giftArena" ref={arenaRef}>
          {/* Exploded Icons Container */}
          <div className="burst-grid" id="burstGrid">
            {stackChips.map(chip => (
              <div
                key={chip.name}
                className="tech-chip"
                style={{
                  '--c': chip.color,
                  '--dx': chip.dx,
                  '--dy': chip.dy,
                }}
              >
                <span className="t-ic">{chip.icon}</span>
                <b>{chip.name}</b>
              </div>
            ))}
          </div>

          {/* 3D Gift Box */}
          <div
            className={`gift-box ${isAnticipating ? 'anticipate' : ''}`}
            id="giftBox"
            onClick={handleUnwrap}
            style={{ cursor: isUnwrapped ? 'default' : 'pointer' }}
            title={isUnwrapped ? 'Unwrapped!' : 'Click to unwrap my stack!'}
          >
            <div className="gift-glow" id="giftGlow"></div>
            <div className="gift-lid" id="giftLid">
              <div className="ribbon-bow">
                <span className="bow-l"></span>
                <span className="bow-r"></span>
                <span className="bow-knot"></span>
              </div>
              <div className="lid-ribbon-v"></div>
              <div className="lid-ribbon-h"></div>
            </div>
            <div className="gift-body">
              <div className="body-ribbon-v"></div>
              <div className="body-ribbon-h"></div>
            </div>
          </div>

          <button
            className="unwrap-btn"
            id="unwrapBtn"
            onClick={handleUnwrap}
            disabled={isUnwrapped}
            style={{ pointerEvents: isUnwrapped ? 'none' : 'auto' }}
          >
            {isUnwrapped ? (
              <><span>✨</span> Unwrapped!</>
            ) : (
              <><span>🎁</span> Tap to unwrap</>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
