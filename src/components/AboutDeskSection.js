'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { makeDraggable } from '../utils/useDraggable';

export default function AboutDeskSection() {
  const deskRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const desk = deskRef.current;
    if (!desk) return;

    const items = desk.querySelectorAll('.item');
    const unbinders = Array.from(items).map(makeDraggable);

    items.forEach((item, i) => {
      gsap.fromTo(
        item,
        {
          opacity: 0,
          y: 26 + (i % 3) * 8,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          delay: i * 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: desk,
            start: 'top 82%',
            once: true,
          },
        }
      );
    });

    return () => {
      unbinders.forEach((fn) => fn());
    };
  }, []);

  return (
    <section className="life" id="about">
      <div className="wrap">
        <div className="sec-head" style={{ textAlign: 'center', justifyItems: 'center' }}>
          <p className="kicker">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" />
            </svg>
            About
          </p>
          <h2>Calculated chaos.</h2>
          <p>
            B.Tech Data Science &apos;26. Based between Lucknow, Jaipur, and Hyderabad. When I&apos;m not training models, I&apos;m usually making noise.
          </p>
        </div>

        <div className="desk" id="desk" ref={deskRef}>
          {/* Top-Left Polaroid: Late-night dev setup */}
          <div
            className="item polaroid polaroid--lg pinned"
            style={{ left: '3%', top: '4%', '--r': '-3deg', '--pc': '#E4402A', zIndex: 4 }}
          >
            <div className="pol-img pol-photo">
              <img
                src="/images/journeyboard/debugging.jpg"
                alt="Me debugging late at night"
                draggable={false}
              />
            </div>
            <span className="pol-cap">me, probably mid-debug</span>
          </div>

          {/* Top-Center: Lined Notebook Paper */}
          <div
            className="item about pinned"
            style={{ left: '25%', top: '3.5%', '--r': '-1deg', '--pc': '#2F7FD8', zIndex: 5 }}
          >
            <p className="ab-k">OFF THE CLOCK</p>
            <h4>Hi, I&apos;m Aaryan. Not the terminal version.</h4>
            <b>Things I can&apos;t stop doing</b>
            <ul>
              <li>Building AI agents &amp; RAG systems</li>
              <li>Lifting heavy things at the gym</li>
              <li>Late-night gaming &amp; pizza runs</li>
              <li>Hopping Lucknow → Jaipur → Hyderabad</li>
            </ul>
            <b>When I&apos;m not in VS Code</b>
            <ul>
              <li>Spotify is on. Always.</li>
              <li>Asking &ldquo;can an AI agent do this faster?&rdquo;</li>
            </ul>
          </div>

          {/* Top-Right 1: Jaipur Rooftop Twilight */}
          <div
            className="item polaroid pinned"
            style={{ left: '58.5%', top: '4.5%', '--r': '2.5deg', '--pc': '#E4402A', zIndex: 4 }}
          >
            <div className="pol-img pol-photo">
              <img
                src="/images/journeyboard/jaipur_night.jpg"
                alt="Jaipur night lights"
                draggable={false}
              />
            </div>
            <span className="pol-cap">Jaipur twilight nights</span>
          </div>

          {/* Top-Right 2: IDEA2IPR Top 20 */}
          <div
            className="item polaroid pinned"
            style={{ left: '78.5%', top: '5.5%', '--r': '-2.5deg', '--pc': '#7C3AED', zIndex: 4 }}
          >
            <div className="pol-img pol-scene">
              <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
                <rect width="180" height="180" fill="url(#trophyBg)" />
                <ellipse cx="90" cy="142" rx="46" ry="10" fill="#000" opacity="0.28" />
                <path d="M62 46h56v34c0 17-12 30-28 30s-28-13-28-30V46Z" fill="url(#goldGrad)" />
                <path d="M62 56H44c0 18 8 28 18 28M118 56h18c0 18-8 28-18 28" stroke="#FCD34D" strokeWidth="5" strokeLinecap="round" />
                <rect x="83" y="108" width="14" height="22" fill="#F59E0B" />
                <rect x="66" y="130" width="48" height="10" rx="3" fill="#B45309" />
                <defs>
                  <linearGradient id="trophyBg" x1="0" y1="0" x2="180" y2="180" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#3B0764" />
                    <stop offset="1" stopColor="#1E1B4B" />
                  </linearGradient>
                  <linearGradient id="goldGrad" x1="62" y1="46" x2="118" y2="110" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FDE68A" />
                    <stop offset="1" stopColor="#D97706" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="pol-cap">IDEA2IPR Top 20 Finalist</span>
          </div>

          {/* Middle-Left Polaroid: Night Skyline */}
          <div
            className="item polaroid pinned"
            style={{ left: '3.5%', top: '42%', '--r': '-3.5deg', '--pc': '#F59E0B', zIndex: 4 }}
          >
            <div className="pol-img pol-photo">
              <img
                src="/images/night-sky.jpg"
                alt="Winter night skyline"
                draggable={false}
              />
            </div>
            <span className="pol-cap">late drives &amp; winter air</span>
          </div>

          {/* Center: Music Player + Vinyl Record (uncovered!) */}
          <div
            className="item desk-music-wrap"
            style={{ left: '35.5%', top: '53%', '--r': '-2deg', zIndex: 6 }}
          >
            <div className="desk-music-unit">
              <div className="vinyl-disc desk-vinyl" aria-hidden="true">
                <div className="desk-vinyl-center" />
              </div>
              <div className="desk-music-sleeve">
                <img
                  src="/images/weeknd-cover.jpg"
                  alt="The Weeknd After Hours style album cover"
                  className="desk-music-art"
                  draggable={false}
                />
                <div className="desk-music-scrim" aria-hidden="true" />
                <div className="desk-music-top">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#1DB954" aria-hidden="true">
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.5 14.5a.75.75 0 0 1-1.05.25c-2.88-1.76-6.5-2.16-10.77-1.19a.75.75 0 1 1-.33-1.46c4.68-1.07 8.68-.62 11.9 1.35a.75.75 0 0 1 .25 1.05zm1.5-3.34a.94.94 0 0 1-1.3.31c-3.3-2-8.32-2.58-12.22-1.4a.94.94 0 1 1-.55-1.8c4.46-1.35 10-.7 13.76 1.59a.94.94 0 0 1 .31 1.3zm.13-3.48c-3.95-2.35-10.47-2.56-14.25-1.41a1.13 1.13 0 0 1-.66-2.16c4.34-1.32 11.53-1.07 16.08 1.63a1.13 1.13 0 0 1-1.17 1.94z" />
                  </svg>
                  <span className="desk-music-bars" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="desk-music-info">
                  <div className="desk-music-title">On repeat</div>
                  <div className="desk-music-sub">The Weeknd · Spotify</div>
                  <a
                    href="https://open.spotify.com/playlist/37i9dQZF1DX6bnzK9KPvrz?si=adbade562df44b50"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="desk-music-link"
                    onPointerDown={(e) => e.stopPropagation()}
                  >
                    Listen now ↗
                  </a>
                </div>
              </div>
            </div>
            <span className="desk-music-note">music is life</span>
          </div>

          {/* Middle-Right 1: Gym / Reset Button */}
          <div
            className="item polaroid pinned"
            style={{ left: '58.5%', top: '41%', '--r': '2.5deg', '--pc': '#2F7FD8', zIndex: 4 }}
          >
            <div className="pol-img pol-photo">
              <img
                src="/images/journeyboard/gym.jpg"
                alt="Gym reset button"
                draggable={false}
              />
            </div>
            <span className="pol-cap">gym, my reset button</span>
          </div>

          {/* Middle-Right 2: Gaming & Pizza */}
          <div
            className="item polaroid pinned"
            style={{ left: '78.5%', top: '42.5%', '--r': '-2deg', '--pc': '#10B981', zIndex: 4 }}
          >
            <div className="pol-img pol-photo">
              <img
                src="/images/journeyboard/pizza.jpg"
                alt="Pizza nights"
                draggable={false}
              />
            </div>
            <span className="pol-cap">co-op &amp; pizza nights</span>
          </div>

          {/* Bottom-Left: IndiGo Boarding Pass */}
          <div
            className="item ticket pinned"
            style={{ left: '4%', top: '73%', '--r': '2deg', '--pc': '#E4402A', zIndex: 5 }}
          >
            <div className="tk-main">
              <div className="tk-top">
                <span className="tk-air">IndiGo</span>
                <small>BOARDING PASS</small>
              </div>
              <div className="tk-route">
                <div>
                  <b>DEL</b>
                  <span>New Delhi / LKO</span>
                </div>
                <i>
                  <svg viewBox="0 0 24 24" fill="#001B94">
                    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                  </svg>
                </i>
                <div style={{ textAlign: 'right' }}>
                  <b>HYD</b>
                  <span>Hyderabad (Internship)</span>
                </div>
              </div>
              <div className="tk-meta">
                <div>
                  <small>PASSENGER</small>Aaryan Srivastava
                </div>
                <div>
                  <small>SEAT</small>14A
                </div>
                <div>
                  <small>GATE</small>B04
                </div>
              </div>
            </div>
            <div className="tk-stub">
              <small>BOARDING PASS</small>
              <b>DEL ✈ HYD</b>
              <div className="tk-bar" />
            </div>
          </div>

          {/* Bottom-Right: Sticky Note */}
          <div
            className="item sticky-note taped"
            style={{ left: '74%', top: '76%', '--r': '-2.5deg', zIndex: 5 }}
          >
            <p className="sn-main">My brain has 40 tabs open.</p>
            <p className="sn-sub">OVERTHINKER. MOSTLY CURIOSITY.</p>
          </div>

          <span className="desk-hint">it&apos;s my board, but go ahead, move things around ;)</span>
        </div>
      </div>
    </section>
  );
}
