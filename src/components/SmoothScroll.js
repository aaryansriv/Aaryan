'use client';

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScroll({ children }) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis with smooth easing
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    window.__lenis = lenis;

    // Connect Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    // lagSmoothing(500, 33) prevents stuttering frame drops while maintaining smooth physics
    gsap.ticker.lagSmoothing(500, 33);

    setIsLoaded(true);

    // Fade veil out
    const veil = document.getElementById('veil');
    if (veil) {
      gsap.to(veil, {
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        onComplete: () => {
          veil.style.display = 'none';
        }
      });
    }

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      window.__lenis = null;
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      <div className="veil" id="veil"></div>
      {children}
    </>
  );
}
