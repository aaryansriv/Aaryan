'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sceneHotspots } from '../data/hotspotsData';
import SceneHotspot from './SceneHotspot';
import DetailPanel from './DetailPanel';

export default function HeroScene() {
  const sectionRef = useRef(null);
  const focusZoomRef = useRef(null);
  const canvasRef = useRef(null);
  const skyRef = useRef(null);
  const cityRef = useRef(null);
  const buildingsRef = useRef(null);
  const rooftopRef = useRef(null);
  const foregroundRef = useRef(null);
  const copyRef = useRef(null);
  const scrollCueRef = useRef(null);
  const hotspotRefs = useRef({});
  const lastTriggerRef = useRef(null);

  const [activeSpot, setActiveSpot] = useState(null);
  const [hotspotsHidden, setHotspotsHidden] = useState(false);

  const buildingHotspots = sceneHotspots.filter((s) => s.layer === 'buildings');
  const foregroundHotspots = sceneHotspots.filter((s) => s.layer === 'foreground');

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const copy = copyRef.current;
    const scrollCue = scrollCueRef.current;
    const hotspotGroups = section ? section.querySelectorAll('.hero-hotspots') : [];
    if (!section || !canvas) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          onUpdate: (self) => {
            const shouldHide = self.progress >= 0.28;
            setHotspotsHidden((prev) => (prev === shouldHide ? prev : shouldHide));
          },
        },
      });

      // Common parent zoom (1 -> 1.12 at 55% 48%) with overscan-safe yPercent (0 -> -2)
      tl.fromTo(
        canvas,
        { scale: 1, yPercent: 0, transformOrigin: '55% 48%' },
        { scale: 1.12, yPercent: -2, ease: 'none', duration: 1 },
        0
      );

      // Phase 2 true multilayer parallax translations (within 1.04 layer overscan)
      // sky 0–3px, city 0–8px, buildings 0–14px, rooftop 0–22px, foreground 0–32px
      if (skyRef.current) {
        tl.fromTo(skyRef.current, { x: 0, y: 0, scale: 1.04 }, { x: 2, y: -3, scale: 1.04, ease: 'none', duration: 1 }, 0);
      }
      if (cityRef.current) {
        tl.fromTo(cityRef.current, { x: 0, y: 0, scale: 1.04 }, { x: 4, y: -7, scale: 1.04, ease: 'none', duration: 1 }, 0);
      }
      if (buildingsRef.current) {
        tl.fromTo(buildingsRef.current, { x: 0, y: 0, scale: 1.04 }, { x: -6, y: -12, scale: 1.04, ease: 'none', duration: 1 }, 0);
      }
      if (rooftopRef.current) {
        tl.fromTo(rooftopRef.current, { x: 0, y: 0, scale: 1.04 }, { x: -10, y: -18, scale: 1.04, ease: 'none', duration: 1 }, 0);
      }
      if (foregroundRef.current) {
        tl.fromTo(foregroundRef.current, { x: 0, y: 0, scale: 1.04 }, { x: -14, y: -26, scale: 1.04, ease: 'none', duration: 1 }, 0);
      }

      // Fade headline & hotspots while moving headline upward over the first 35% of scroll progress
      if (copy) {
        tl.fromTo(
          copy,
          { opacity: 1, y: 0 },
          { opacity: 0, y: -56, ease: 'none', duration: 0.35 },
          0
        );
      }

      if (hotspotGroups.length > 0) {
        tl.fromTo(
          hotspotGroups,
          { opacity: 1 },
          { opacity: 0, ease: 'none', duration: 0.35 },
          0
        );
      }

      if (scrollCue) {
        tl.fromTo(
          scrollCue,
          { opacity: 1 },
          { opacity: 0, ease: 'none', duration: 0.2 },
          0
        );
      }

      return () => {
        tl.kill();
      };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      setHotspotsHidden(false);
      gsap.set(canvas, { clearProps: 'transform' });
      [skyRef, cityRef, buildingsRef, rooftopRef, foregroundRef].forEach((r) => {
        if (r.current) gsap.set(r.current, { x: 0, y: 0, scale: 1 });
      });
      if (copy) gsap.set(copy, { opacity: 1, y: 0 });
      if (hotspotGroups.length > 0) gsap.set(hotspotGroups, { opacity: 1 });
      if (scrollCue) gsap.set(scrollCue, { opacity: 1 });
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleSelectSpot = (spot) => {
    lastTriggerRef.current = hotspotRefs.current[spot.id] || null;
    setActiveSpot((prev) => (prev?.id === spot.id ? null : spot));
  };

  // Zoom camera smoothly toward active hotspot and fade out other floaters
  useEffect(() => {
    const zoomEl = focusZoomRef.current;
    const copy = copyRef.current;
    const scrollCue = scrollCueRef.current;
    if (!zoomEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (activeSpot) {
      if (!reduced) {
        const centerNudge = activeSpot.x >= 42 && activeSpot.x <= 58 ? -9 : 0;
        gsap.to(zoomEl, {
          scale: 1.42,
          xPercent: centerNudge,
          transformOrigin: `${activeSpot.x}% ${activeSpot.y}%`,
          duration: 0.85,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
      if (copy) gsap.to(copy, { opacity: 0, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
      if (scrollCue) gsap.to(scrollCue, { opacity: 0, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
    } else {
      if (!reduced) {
        gsap.to(zoomEl, {
          scale: 1,
          xPercent: 0,
          duration: 0.75,
          ease: 'power3.inOut',
          overwrite: 'auto',
        });
      }
      if (copy) gsap.to(copy, { opacity: 1, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
      if (scrollCue) gsap.to(scrollCue, { opacity: 1, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
    }
  }, [activeSpot]);

  const dockSide = activeSpot && activeSpot.x > 58 ? 'left' : 'right';

  const handleMobileJump = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: 0, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-scroll" id="home" ref={sectionRef}>
      <div
        className={`hero-viewport ${activeSpot ? 'has-active-spot' : ''}`}
        onClick={() => {
          if (activeSpot) setActiveSpot(null);
        }}
      >
        {/* Shared image-coordinate wrapper sized to max(vw, vh * 1839/855) */}
        <div className="hero-frame">
          <div className="hero-focus-zoom" ref={focusZoomRef}>
            <div className="hero-canvas" ref={canvasRef}>
            {/* Layer 0: Twilight Sky (0–3px) */}
            <div className="parallax-layer layer-sky" ref={skyRef}>
              <img
                className="hero-art"
                src="/portfolio/layers/sky.webp"
                alt=""
                width={1839}
                height={855}
                fetchPriority="high"
                decoding="sync"
              />
            </div>

            {/* Layer 1: Distant City & Hills (0–8px) */}
            <div className="parallax-layer layer-city" ref={cityRef}>
              <img
                className="hero-art"
                src="/portfolio/layers/city.webp"
                alt=""
                width={1839}
                height={855}
                fetchPriority="high"
                decoding="sync"
              />
            </div>

            {/* Layer 2: Deepija & Manipal Buildings (0–14px) + Building Hotspots */}
            <div className="parallax-layer layer-buildings" ref={buildingsRef}>
              <img
                className="hero-art"
                src="/portfolio/layers/buildings.webp"
                alt=""
                width={1839}
                height={855}
                fetchPriority="high"
                decoding="sync"
              />
              <div
                className="hero-hotspots"
                aria-hidden={hotspotsHidden ? 'true' : undefined}
              >
                {buildingHotspots.map((spot) => (
                  <SceneHotspot
                    key={spot.id}
                    ref={(el) => {
                      hotspotRefs.current[spot.id] = el;
                    }}
                    spot={spot}
                    isActive={activeSpot?.id === spot.id}
                    isHidden={hotspotsHidden}
                    isDimmed={Boolean(activeSpot && activeSpot.id !== spot.id)}
                    onSelect={handleSelectSpot}
                  />
                ))}
              </div>
            </div>

            {/* Layer 3: Rooftop Architecture & Ambient Fireplace/Fairy Lights (0–22px) */}
            <div className="parallax-layer layer-rooftop" ref={rooftopRef}>
              <img
                className="hero-art"
                src="/portfolio/layers/rooftop.webp"
                alt=""
                width={1839}
                height={855}
                fetchPriority="high"
                decoding="sync"
              />
              <div className="ambient-layer" aria-hidden="true">
                <span className="ambient-fire-glow" />
                <span className="ambient-fairy f1" />
                <span className="ambient-fairy f2" />
                <span className="ambient-fairy f3" />
              </div>
            </div>

            {/* Layer 4: Foreground Person, Furniture, Objects & Coffee Steam (0–32px) + Foreground Hotspots */}
            <div className="parallax-layer layer-foreground" ref={foregroundRef}>
              <img
                className="hero-art"
                src="/portfolio/layers/foreground.webp"
                alt="Aaryan on a cozy dusk rooftop overlooking Deepija Telecom, the illuminated city skyline, and Manipal University Jaipur"
                width={1839}
                height={855}
                fetchPriority="high"
                decoding="sync"
              />
              <div className="ambient-layer" aria-hidden="true">
                <span className="ambient-steam">
                  <span className="steam-wisp w1" />
                  <span className="steam-wisp w2" />
                </span>
              </div>
              <div
                className="hero-hotspots"
                aria-hidden={hotspotsHidden ? 'true' : undefined}
              >
                {foregroundHotspots.map((spot) => (
                  <SceneHotspot
                    key={spot.id}
                    ref={(el) => {
                      hotspotRefs.current[spot.id] = el;
                    }}
                    spot={spot}
                    isActive={activeSpot?.id === spot.id}
                    isHidden={hotspotsHidden}
                    isDimmed={Boolean(activeSpot && activeSpot.id !== spot.id)}
                    onSelect={handleSelectSpot}
                  />
                ))}
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Contrast gradient scrim for upper-middle sky typography */}
        <div className="hero-scrim" aria-hidden="true" />

        {/* Headline & subtitle cleanly framed in the upper twilight sky */}
        <div className="hero-copy-centered" ref={copyRef}>
          <p className="hero-eyebrow">👋 Hey, I'm Aaryan</p>
          <h1 className="hero-title">
            <span className="hero-ln">Software by foundation.</span>
            <span className="hero-ln">AI by curiosity.</span>
            <span className="hero-ln">Builder by nature.</span>
          </h1>
          <p className="hero-sub">
            GenAI &nbsp;|&nbsp; Data Systems &nbsp;|&nbsp; Cloud
          </p>

          {/* Mobile fallback quick links when wide buildings sit off-crop */}
          <div className="hero-mobile-actions">
            <a href="#journey" onClick={(e) => handleMobileJump(e, 'journey')}>
              Journey →
            </a>
            <a href="#brands" onClick={(e) => handleMobileJump(e, 'brands')}>
              Projects →
            </a>
          </div>
        </div>

        {/* Minimalist mouse scroll cue in the open center skyline gap */}
        <div className="scroll-cue-min" ref={scrollCueRef} aria-hidden="true">
          <span className="mouse-pill">
            <span className="mouse-wheel" />
          </span>
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
            <path d="M2 1.5L7 6.5L12 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Bottom dusk gradient fade into Story section */}
        <div className="hero-bottom-fade" aria-hidden="true" />
      </div>

      {/* Accessible detail panel (Escape closes and restores focus) */}
      <DetailPanel
        spot={activeSpot}
        dockSide={dockSide}
        onClose={() => setActiveSpot(null)}
        returnFocusRef={lastTriggerRef}
      />
    </section>
  );
}
