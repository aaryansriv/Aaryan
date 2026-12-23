'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

function hexToRgba(color, alpha) {
  if (!color) return `rgba(92,133,255,${alpha})`;
  if (color.startsWith('rgba')) {
    return color.replace(
      /rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*[^)]+\)/,
      (_, r, g, b) => `rgba(${r},${g},${b},${alpha})`
    );
  }
  if (color.startsWith('rgb(')) {
    const body = color.slice(4, -1);
    return `rgba(${body},${alpha})`;
  }
  if (color.startsWith('#')) {
    let r = 0;
    let g = 0;
    let b = 0;
    if (color.length === 4) {
      r = parseInt(color[1] + color[1], 16);
      g = parseInt(color[2] + color[2], 16);
      b = parseInt(color[3] + color[3], 16);
    } else if (color.length === 7) {
      r = parseInt(color.slice(1, 3), 16);
      g = parseInt(color.slice(3, 5), 16);
      b = parseInt(color.slice(5, 7), 16);
    }
    return `rgba(${r},${g},${b},${alpha})`;
  }
  return `rgba(92,133,255,${alpha})`;
}

const lerp = (from, to, amt) => from + (to - from) * amt;

export default function CursorDotTrail({
  color = '#FFD23F',
  colorInverted = '#FFFFFF',
  size = 16,
  hoverSize = 44,
  borderWidth = 2.5,
  spring = 0.2,
  friction = 0.55,
  trailDuration = 220,
  transitionSpeed = 0.18,
}) {
  const [enabled, setEnabled] = useState(false);
  const canvasRef = useRef(null);
  const pointsRef = useRef([]);
  const ballRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const hasMovedRef = useRef(false);
  const animRef = useRef(0);
  const lastTimeRef = useRef(0);
  const radiusRef = useRef(size / 2);
  const fillOpacityRef = useRef(1);
  const strokeOpacityRef = useRef(0);

  useEffect(() => {
    const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!coarse && !reduced) {
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-custom-cursor');
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.max(1, window.devicePixelRatio || 1);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMouseMove = (e) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        ballRef.current.x = e.clientX;
        ballRef.current.y = e.clientY;
      }
    };

    const onMouseLeave = () => {
      hasMovedRef.current = false;
      pointsRef.current = [];
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', resize, { passive: true });

    const animate = () => {
      const now = performance.now();
      const dt = Math.min(now - lastTimeRef.current, 33);
      lastTimeRef.current = now;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (!hasMovedRef.current) {
        animRef.current = requestAnimationFrame(animate);
        return;
      }

      // Spring physics
      const dx = targetRef.current.x - ballRef.current.x;
      const dy = targetRef.current.y - ballRef.current.y;
      velocityRef.current.x += dx * spring;
      velocityRef.current.y += dy * spring;
      velocityRef.current.x *= friction;
      velocityRef.current.y *= friction;
      ballRef.current.x += velocityRef.current.x;
      ballRef.current.y += velocityRef.current.y;

      // Trail points
      const pts = pointsRef.current;
      pts.push({ x: ballRef.current.x, y: ballRef.current.y, age: 0 });
      for (let i = pts.length - 1; i >= 0; i--) {
        pts[i].age += dt;
        if (pts[i].age >= trailDuration) {
          pts.splice(i, 1);
        }
      }

      // Element under cursor
      const el = document.elementFromPoint(targetRef.current.x, targetRef.current.y);
      if (el?.closest('[data-trail="hide"]')) {
        animRef.current = requestAnimationFrame(animate);
        return;
      }

      const isInvert = Boolean(el?.closest('[data-trail="invert"], .flow-btn:hover, .desk'));
      const currentColor = isInvert ? colorInverted : color;

      // Draw tapering gradient trail
      if (pts.length > 1) {
        const oldest = pts[0];
        const newest = pts[pts.length - 1];
        const oldestOpacity = Math.max(0, 1 - oldest.age / trailDuration);
        const gradient = ctx.createLinearGradient(oldest.x, oldest.y, newest.x, newest.y);
        gradient.addColorStop(0, hexToRgba(currentColor, oldestOpacity * 0.25));
        gradient.addColorStop(1, hexToRgba(currentColor, 0.92));

        ctx.beginPath();
        ctx.moveTo(oldest.x, oldest.y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.strokeStyle = gradient;
        ctx.lineWidth = Math.max(2, size / 3.4);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      }

      // Morph dot → hollow ring over interactive targets
      const isRing = Boolean(el?.closest('a, button, [role="button"], input, textarea'));
      const targetRadius = isRing ? hoverSize / 2 : size / 2;
      radiusRef.current = lerp(radiusRef.current, targetRadius, transitionSpeed);
      fillOpacityRef.current = lerp(fillOpacityRef.current, isRing ? 0 : 1, transitionSpeed);
      strokeOpacityRef.current = lerp(strokeOpacityRef.current, isRing ? 0.95 : 0, transitionSpeed);

      ctx.beginPath();
      ctx.arc(ballRef.current.x, ballRef.current.y, radiusRef.current, 0, Math.PI * 2);
      if (strokeOpacityRef.current > 0.01) {
        ctx.strokeStyle = hexToRgba(currentColor, strokeOpacityRef.current);
        ctx.lineWidth = borderWidth;
        ctx.stroke();
      }
      if (fillOpacityRef.current > 0.01) {
        ctx.fillStyle = hexToRgba(currentColor, fillOpacityRef.current);
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(animate);
    };

    lastTimeRef.current = performance.now();
    animRef.current = requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [enabled, color, colorInverted, size, hoverSize, borderWidth, spring, friction, trailDuration, transitionSpeed]);

  if (!enabled || typeof document === 'undefined') return null;

  return createPortal(
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        display: 'block',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />,
    document.body
  );
}
