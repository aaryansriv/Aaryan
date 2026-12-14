'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { journeyStops } from '../data/journeyData';

export default function JourneySection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const pathRef = useRef(null);
  const compassRef = useRef(null);
  const markersRef = useRef([]);
  const dotBtnsRef = useRef([]);

  const [activeStop, setActiveStop] = useState(journeyStops[0]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isCompassVisible, setIsCompassVisible] = useState(true);
  const currentScrollIdxRef = useRef(0);
  const hoverTimerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const jtrack = trackRef.current;
    const path = pathRef.current;
    if (!jtrack) return;

    let pathLength = 0;
    if (path) {
      pathLength = path.getTotalLength();
      path.style.strokeDasharray = `${pathLength}`;
      path.style.strokeDashoffset = `${pathLength}`;
    }

    let lastIdx = -1;

    // ScrollTrigger with cached references — progressive path draw and milestone tracking
    const trigger = ScrollTrigger.create({
      trigger: jtrack,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.4,
      onUpdate: (self) => {
        const p = self.progress;
        const count = journeyStops.length;
        const currentIdx = Math.min(count - 1, Math.floor(p * count));

        // SVG Path progressive draw along heart
        if (path) {
          path.style.strokeDashoffset = `${pathLength * (1 - p)}`;
        }

        // Compass visibility
        setIsCompassVisible(p > 0.05);

        // Update active milestone when index changes
        if (currentIdx !== lastIdx) {
          lastIdx = currentIdx;
          currentScrollIdxRef.current = currentIdx;
          setActiveIdx(currentIdx);
          setActiveStop(journeyStops[currentIdx]);

          // Update cached marker classes
          markersRef.current.forEach((mk, i) => {
            if (!mk) return;
            mk.classList.toggle('on', i === currentIdx);
          });
        }
      },
    });

    return () => {
      trigger.kill();
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const handleDotClick = (idx) => {
    const jtrack = trackRef.current;
    if (!jtrack) return;
    const progress = idx / (journeyStops.length - 1);
    const scrollTo = jtrack.offsetTop + (jtrack.offsetHeight * progress);

    if (window.__lenis) {
      window.__lenis.scrollTo(scrollTo, { duration: 1.2 });
    } else {
      window.scrollTo({ top: scrollTo, behavior: 'smooth' });
    }
  };

  // Hover handlers: update static card and map highlight immediately
  const handlePinEnter = (stop, i) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setActiveStop(stop);
    setActiveIdx(i);
    markersRef.current.forEach((mk, idx) => {
      if (!mk) return;
      mk.classList.toggle('on', idx === i);
    });
  };

  const handlePinLeave = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      const scrollIdx = currentScrollIdxRef.current;
      setActiveIdx(scrollIdx);
      setActiveStop(journeyStops[scrollIdx]);
      markersRef.current.forEach((mk, idx) => {
        if (!mk) return;
        mk.classList.toggle('on', idx === scrollIdx);
      });
    }, 250);
  };

  const handlePinClick = (stop, i) => {
    currentScrollIdxRef.current = i;
    setActiveStop(stop);
    setActiveIdx(i);
    handleDotClick(i);
  };

  return (
    <section className="journey" id="journey" ref={sectionRef}>
      <div className="j-track" ref={trackRef} style={{ height: '420vh' }}>
        <div className="j-pin">
          <div className="j-fade"></div>
          <div className="j-head">
            <div className="sec-head">
              <p className="kicker">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/></svg>
                The journey
              </p>
              <h2>Data science by degree, AI engineer by obsession.</h2>
              <p>Eight milestones between Lucknow, Jaipur, and Hyderabad. Scroll to walk the path.</p>
            </div>
          </div>

          {/* Heart Map Area */}
          {/* Heart Map Area */}
          <div className="mapview" id="mapView">
            <div className="world3" id="world3">
              <svg className="map-bg" viewBox="0 0 680 560" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
                <defs>
                  <pattern id="heartGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(19,35,58,0.04)" strokeWidth="0.8"/>
                  </pattern>
                  <pattern id="heartGrid2" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(19,35,58,0.07)" strokeWidth="1"/>
                  </pattern>

                  {/* Perfectly Symmetric Heart Silhouette Clip Path */}
                  <clipPath id="heartMapClip">
                    <path d="M 340 510 C 280 460, 110 390, 100 230 C 90 120, 190 70, 260 90 C 305 105, 330 145, 340 175 C 350 145, 375 105, 420 90 C 490 70, 590 120, 580 230 C 570 390, 400 460, 340 510 Z" />
                  </clipPath>

                  <linearGradient id="riverGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A8D0F5" stopOpacity="0.5"/>
                    <stop offset="50%" stopColor="#7CB4E8" stopOpacity="0.85"/>
                    <stop offset="100%" stopColor="#A8D0F5" stopOpacity="0.55"/>
                  </linearGradient>

                  <filter id="heartDropShadow" x="-15%" y="-15%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="14" stdDeviation="18" floodColor="rgba(19, 35, 58, 0.08)"/>
                    <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="rgba(19, 35, 58, 0.04)"/>
                  </filter>
                </defs>

                {/* Outer Heart Silhouette Canvas with Soft Drop Shadow */}
                <path
                  className="heart-canvas"
                  d="M 340 510 C 280 460, 110 390, 100 230 C 90 120, 190 70, 260 90 C 305 105, 330 145, 340 175 C 350 145, 375 105, 420 90 C 490 70, 590 120, 580 230 C 570 390, 400 460, 340 510 Z"
                  fill="var(--heart-fill, #F8F3E8)"
                  stroke="var(--heart-stroke, rgba(215, 198, 172, 0.45))"
                  strokeWidth="1.2"
                  filter="url(#heartDropShadow)"
                />

                {/* Clipped Internal City Map Content */}
                <g clipPath="url(#heartMapClip)">
                  {/* Street Grids */}
                  <rect x="0" y="0" width="680" height="560" fill="url(#heartGrid)"/>
                  <rect x="0" y="0" width="680" height="560" fill="url(#heartGrid2)"/>

                  {/* Central River running vertically down the heart cleavage */}
                  <path
                    d="M 340 140 Q 338 230 341 320 T 339 420 T 340 515"
                    fill="none"
                    stroke="url(#riverGrad)"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 340 140 Q 338 230 341 320 T 339 420 T 340 515"
                    fill="none"
                    stroke="#5A99DA"
                    strokeWidth="2"
                    strokeDasharray="5 7"
                    opacity="0.45"
                  />

                  {/* East-West Highway */}
                  <path d="M 110 365 Q 230 360 340 365 T 570 370" fill="none" stroke="var(--heart-hwy, #F0CE7A)" strokeWidth="5.5" opacity="0.8"/>
                  {/* Highway Bridge over River */}
                  <rect x="332" y="359" width="16" height="12" rx="2" fill="var(--heart-bridge, #fff)" stroke="#D1B082" strokeWidth="1.5"/>

                  {/* Secondary Boulevard across Upper Lobes */}
                  <path d="M 170 210 Q 260 195 340 205 T 510 210" fill="none" stroke="var(--heart-blvd, #E8DAC2)" strokeWidth="3.5" opacity="0.65"/>

                  {/* Soft Parks in Heart Lobes */}
                  <ellipse cx="230" cy="245" rx="46" ry="28" fill="var(--heart-park, #CFE4C2)" opacity="0.65"/>
                  <ellipse cx="450" cy="245" rx="46" ry="28" fill="var(--heart-park, #CFE4C2)" opacity="0.65"/>
                  <ellipse cx="285" cy="405" rx="34" ry="22" fill="var(--heart-park, #CFE4C2)" opacity="0.55"/>
                  <ellipse cx="395" cy="405" rx="34" ry="22" fill="var(--heart-park, #CFE4C2)" opacity="0.55"/>
                  <ellipse cx="205" cy="155" rx="28" ry="18" fill="var(--heart-park, #CFE4C2)" opacity="0.6"/>
                  <ellipse cx="475" cy="155" rx="28" ry="18" fill="var(--heart-park, #CFE4C2)" opacity="0.6"/>

                  {/* City Building Blocks */}
                  <g opacity="0.22" fill="var(--heart-bldg, #8C7D70)">
                    <rect x="180" y="280" width="24" height="20"/>
                    <rect x="210" y="290" width="22" height="24"/>
                    <rect x="250" y="300" width="28" height="22"/>
                    <rect x="275" y="195" width="22" height="22"/>
                    <rect x="385" y="195" width="24" height="20"/>
                    <rect x="410" y="300" width="26" height="24"/>
                    <rect x="445" y="315" width="22" height="22"/>
                    <rect x="480" y="280" width="24" height="20"/>
                    <rect x="295" y="340" width="20" height="18"/>
                    <rect x="365" y="340" width="20" height="18"/>
                  </g>
                </g>

                {/* Base Heart Route Dashed Path (Always Visible to define the heart) */}
                <path
                  d="M 300 460 C 240 430, 155 365, 130 250 C 115 175, 160 115, 230 125 C 290 135, 330 170, 340 185 C 350 170, 390 135, 450 125 C 520 115, 565 175, 550 250 C 525 365, 440 430, 380 460"
                  fill="none"
                  stroke="#2F7FD8"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  opacity="0.45"
                />

                {/* Bottom Tip Connector Dashed Loop */}
                <path
                  d="M 300 460 C 320 485, 340 500, 340 500 C 340 500, 360 485, 380 460"
                  fill="none"
                  stroke="#2F7FD8"
                  strokeWidth="2.5"
                  strokeDasharray="4 5"
                  opacity="0.3"
                />

                {/* Progressive Animated Heart Route Path */}
                <path
                  id="journeyPath"
                  ref={pathRef}
                  d="M 300 460 C 240 430, 155 365, 130 250 C 115 175, 160 115, 230 125 C 290 135, 330 170, 340 185 C 350 170, 390 135, 450 125 C 520 115, 565 175, 550 250 C 525 365, 440 430, 380 460"
                  fill="none"
                  stroke="#2F7FD8"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="8 6"
                  opacity="0.92"
                />
              </svg>

              {/* All Map pins along the heart perimeter (Always Visible) */}
              {journeyStops.map((stop, i) => (
                <div
                  key={stop.id}
                  ref={el => (markersRef.current[i] = el)}
                  className={`mk ${i === activeIdx ? 'on' : ''}`}
                  style={{ left: `${stop.pos.x}px`, top: `${stop.pos.y}px`, '--c': stop.color, cursor: 'pointer' }}
                  data-idx={i}
                  onMouseEnter={() => handlePinEnter(stop, i)}
                  onMouseOver={() => handlePinEnter(stop, i)}
                  onPointerEnter={() => handlePinEnter(stop, i)}
                  onMouseLeave={handlePinLeave}
                  onPointerLeave={handlePinLeave}
                  onClick={() => handlePinClick(stop, i)}
                  title={`${stop.name} (${stop.date})`}
                >
                  <div className="pinhead">
                    <svg viewBox="0 0 52 64">
                      <path d="M26 62C26 62 48 38 48 22A22 22 0 0 0 4 22c0 16 22 40 22 40z" fill="var(--c)"/>
                    </svg>
                    <span className="lg" style={{ background: stop.badgeColor, color: stop.badgeText, display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: '10.5px' }}>
                      {stop.badge}
                    </span>
                  </div>
                  <span className="nm">{stop.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Static Non-Overlapping Journey Info Card */}
          <div className="jcard" id="jcard">
            <div className="jc-in" key={activeStop.id}>
              <div className="jc-top" style={{ '--c': activeStop.color }}>
                <div className="tile"><span style={{ fontSize: '18px' }}>🎓</span></div>
                <p><b>{activeStop.name}</b><span>{activeStop.date}</span></p>
                <em>{activeStop.idx}</em>
              </div>
              <div className="jc-bd">
                <h3>{activeStop.title}</h3>
                <p className="txt">{activeStop.txt}</p>
                <ul className="jc-stats">
                  {activeStop.stats.map((s, idx) => (
                    <li key={idx}>
                      <b style={{ color: activeStop.color }}>{s.v}</b>
                      <span>{s.l}</span>
                    </li>
                  ))}
                </ul>
                <div className="jc-act">
                  <a href="#work" className="cbtn" style={{ '--c': activeStop.color || '#2F7FD8', textDecoration: 'none', display: 'inline-block' }}>
                    View shipped work →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Compass */}
          <div className={`compass ${isCompassVisible ? 'in' : ''}`} id="compass" ref={compassRef}>
            <svg viewBox="0 0 108 108">
              <circle cx="54" cy="54" r="50" fill="none" stroke="rgba(19,35,58,0.1)" strokeWidth="1"/>
              <text x="54" y="14" textAnchor="middle" fill="var(--ink)" fontSize="12" fontWeight="700" fontFamily="var(--sans)">N</text>
              <text x="98" y="58" textAnchor="middle" fill="rgba(19,35,58,0.4)" fontSize="11" fontFamily="var(--sans)">E</text>
              <text x="54" y="102" textAnchor="middle" fill="rgba(19,35,58,0.4)" fontSize="11" fontFamily="var(--sans)">S</text>
              <text x="10" y="58" textAnchor="middle" fill="rgba(19,35,58,0.4)" fontSize="11" fontFamily="var(--sans)">W</text>
              <g className="needle">
                <polygon points="54,20 50,54 58,54" fill="#FF6B4A"/>
                <polygon points="54,88 50,54 58,54" fill="#2F7FD8"/>
                <circle cx="54" cy="54" r="5" fill="#fff" stroke="rgba(19,35,58,0.15)" strokeWidth="1"/>
              </g>
            </svg>
          </div>

          {/* Timeline dots (Matching Reference Image 2) */}
          <div className="jtl" id="jtl">
            <ol>
              {journeyStops.map((stop, i) => (
                <li key={stop.id}>
                  <button
                    ref={el => (dotBtnsRef.current[i] = el)}
                    className={`dot-btn ${i === activeIdx ? 'on' : i < activeIdx ? 'done' : ''}`}
                    data-idx={i}
                    style={{ '--c': stop.color }}
                    onClick={() => handlePinClick(stop, i)}
                    onMouseEnter={() => handlePinEnter(stop, i)}
                    onMouseOver={() => handlePinEnter(stop, i)}
                    onPointerEnter={() => handlePinEnter(stop, i)}
                    onMouseLeave={handlePinLeave}
                    onPointerLeave={handlePinLeave}
                    aria-label={`Jump to ${stop.name}`}
                  />
                </li>
              ))}
            </ol>
            <span className="yr">2021 → now</span>
          </div>
        </div>
      </div>
    </section>
  );
}
