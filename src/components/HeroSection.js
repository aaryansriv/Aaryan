'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { valleyHotspots } from '../data/hotspotsData';

export default function HeroSection() {
  const stageRef = useRef(null);
  const heroCopyRef = useRef(null);
  const [activeHotspot, setActiveHotspot] = useState(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const stage = stageRef.current;
    const heroCopy = heroCopyRef.current;
    if (!stage) return;

    const bgp = stage.querySelector('.bgp');
    const shade = stage.querySelector('.shade');

    // Load reveal fade
    if (bgp) {
      gsap.fromTo(bgp, { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'power2.out' });
    }

    // Hero typography staggered reveal
    if (heroCopy) {
      const lines = heroCopy.querySelectorAll('.ln');
      gsap.fromTo(lines, {
        opacity: 0,
        y: 28,
      }, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        delay: 0.2,
        ease: 'power3.out',
      });

      // Hero copy fade out on scroll
      gsap.to(heroCopy, {
        opacity: 0,
        y: -60,
        ease: 'power2.in',
        scrollTrigger: {
          trigger: '.valley',
          start: '50vh top',
          end: '160vh top',
          scrub: 0.5,
        },
      });
    }

    // Fade shade in during scroll
    if (shade) {
      gsap.to(shade, {
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.valley',
          start: '80vh top',
          end: '200vh top',
          scrub: 0.6,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger && (t.trigger === stage || t.trigger.closest && t.trigger.closest('.valley'))) {
          t.kill();
        }
      });
    };
  }, []);

  const handlePinClick = (spot) => {
    setActiveHotspot(prev => (prev?.id === spot.id ? null : spot));
  };

  return (
    <section className="valley" id="home">
      <div className="stage" id="stage" ref={stageRef}>
        <div className="scene" id="heroScene">
          <img className="bgp" src="/images/Rooftop Twilight Over Jaipur Lights.png" alt="Rooftop Twilight Over Jaipur Lights" />

          {/* Pure CSS Multi-Layer Snowfall */}
          <div className="snowfall" aria-hidden="true"></div>

          {/* Architectural Landmark Pins */}
          {valleyHotspots.map(spot => (
            <div
              key={spot.id}
              className={`pin ${activeHotspot?.id === spot.id ? 'active' : ''}`}
              style={{ left: spot.left, top: spot.top, '--c': spot.color, cursor: 'pointer' }}
              onClick={() => handlePinClick(spot)}
              title={`Click to explore ${spot.name}`}
            >
              <b>
                <span className="pin-badge" style={{ background: spot.color }}>
                  {spot.badge}
                </span>
                <span>{spot.name}</span>
                {spot.years && <small>{spot.years}</small>}
              </b>
              <span className="pin-dot" aria-hidden="true"></span>
            </div>
          ))}

          {/* Hand-drawn Hint Arrow */}
          <div className="hint" style={{ left: '39%', top: '67%' }}>
            <span>click a place</span>
            <svg width="26" height="16" viewBox="0 0 28 18" fill="none" aria-hidden="true">
              <path d="M2 12 C10 4, 18 4, 25 10 M20 11 L26 11 L24 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Hotspot Interactive Popover */}
          {activeHotspot && (
            <div
              className="hotspot-popover"
              style={{
                position: 'absolute',
                left: activeHotspot.left,
                top: `calc(${activeHotspot.top} - 160px)`,
                transform: 'translateX(-50%)',
                background: 'var(--card)',
                backdropFilter: 'blur(14px)',
                padding: '16px 20px',
                borderRadius: '16px',
                boxShadow: '0 20px 44px rgba(2, 6, 23, 0.55)',
                border: `2px solid ${activeHotspot.color}`,
                width: 'min(300px, 85vw)',
                zIndex: 40,
                color: 'var(--ink)',
                animation: 'fadeInUp 0.3s ease-out forwards'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <b style={{ color: activeHotspot.color, fontSize: '15px' }}>{activeHotspot.title}</b>
                <button
                  onClick={(e) => { e.stopPropagation(); setActiveHotspot(null); }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', color: 'var(--ink-2)' }}
                >
                  ✕
                </button>
              </div>
              <p style={{ margin: '0 0 6px', fontSize: '13px', fontWeight: 600, color: 'var(--ink-2)' }}>{activeHotspot.subtitle}</p>
              <p style={{ margin: 0, fontSize: '12.5px', lineHeight: 1.45 }}>{activeHotspot.description}</p>
            </div>
          )}

          <div className="shade"></div>
        </div>

        {/* Hero copy */}
        <div className="hero-copy" id="heroCopy" ref={heroCopyRef}>
          <p className="hey">👋 hey, I'm Aaryan</p>
          <h1>
            <span className="ln"><span style={{ '--dl': '1.7s' }}>Engineering AI so you</span></span>
            <span className="ln">
              <span style={{ '--dl': '1.9s' }}>
                don't{' '}
                <span
                  className="rq"
                  style={{
                    '--b': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 60' preserveAspectRatio='none'%3E%3Cpath d='M7 33C18 12 58 8 108 9c42 1 78-2 87 14 5 11-4 24-35 27-40 4-100 5-137 1C6 49 1 43 7 33z' fill='%23FFD23F'/%3E%3C/svg%3E\")"
                  }}
                >
                  rage quit.
                  <svg viewBox="0 0 200 30" className="rage-svg">
                    <path d="M10 18C40 8 80 6 120 10s60 8 80 4" />
                  </svg>
                </span>
              </span>
            </span>
          </h1>
          <p className="sub">
            GenAI & Full-Stack Developer. B.Tech Data Science @ Manipal University Jaipur.<br />
            Building low-latency RAG engines, conversational platforms, and production ML pipelines.
          </p>
        </div>

        {/* Bottom centered scroll cue */}
        <div className="scroll-cue">
          <i></i>
          <span>scroll to fly in</span>
        </div>
      </div>
    </section>
  );
}
