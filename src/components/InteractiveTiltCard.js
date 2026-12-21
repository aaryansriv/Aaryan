'use client';

import { forwardRef, useEffect, useRef } from 'react';
import gsap from 'gsap';
import FlowButton from './FlowButton';

/**
 * 3D tilt glass card with Framer-Motion-style spring physics (stiffness: 150, damping: 15),
 * continuous subtle 3D float at rest, and pointer-reactive specular sheen.
 */
const InteractiveTiltCard = forwardRef(function InteractiveTiltCard(
  {
    title,
    subtitle,
    kicker,
    description,
    highlights,
    accentColor = '#FBBF24',
    actionText,
    href,
    onActionClick,
    onClose,
    closeBtnRef,
    titleId,
    descId,
    className = '',
  },
  forwardedRef
) {
  const localRef = useRef(null);
  const sheenRef = useRef(null);

  const setRefs = (node) => {
    localRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  useEffect(() => {
    const el = localRef.current;
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      el.style.transform = 'none';
      return;
    }

    // Animate entrance on parent wrapper so card's own 3D spring transform is never overwritten
    const dialogWrap = el.parentElement;
    if (dialogWrap) {
      gsap.fromTo(
        dialogWrap,
        { opacity: 0, scale: 0.92, y: 18 },
        { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power3.out' }
      );
    }

    // Spring state (stiffness: 150, damping: 15)
    let curX = 3;
    let curY = -3.5;
    let velX = 0;
    let velY = 0;
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;
    let pointerActive = false;
    let lastTime = performance.now();
    let rafId = 0;

    const stiffness = 150;
    const damping = 15;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Subtle continuous 3D float when pointer is idle so the card never feels dead-flat
      const t = now * 0.001;
      const idleX = Math.sin(t * 1.1) * 1.2;
      const idleY = Math.cos(t * 0.85) * 1.5;

      const targetX = pointerActive ? pointerOffsetX : idleX;
      const targetY = pointerActive ? pointerOffsetY : idleY;

      const forceX = (targetX - curX) * stiffness;
      const forceY = (targetY - curY) * stiffness;

      velX = (velX + forceX * dt) * Math.max(0, 1 - damping * dt);
      velY = (velY + forceY * dt) * Math.max(0, 1 - damping * dt);

      curX += velX * dt;
      curY += velY * dt;

      el.style.transform = `perspective(1000px) rotateX(${curX.toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handlePointerMove = (e) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const rawX = (e.clientX - rect.left) / rect.width - 0.5;
      const rawY = (e.clientY - rect.top) / rect.height - 0.5;

      // Clamp smoothly so moving across the backdrop still tilts comfortably up to ±13deg
      const clampedX = Math.max(-0.65, Math.min(0.65, rawX));
      const clampedY = Math.max(-0.65, Math.min(0.65, rawY));

      pointerOffsetX = -clampedY * 10.5;
      pointerOffsetY = clampedX * 10.5;
      pointerActive = true;

      if (sheenRef.current) {
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        sheenRef.current.style.setProperty('--mx', `${px}%`);
        sheenRef.current.style.setProperty('--my', `${py}%`);
        sheenRef.current.style.opacity = '1';
      }
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      if (sheenRef.current) {
        sheenRef.current.style.opacity = '0';
      }
    };

    const backdrop = el.closest('.detail-backdrop') || window;
    backdrop.addEventListener('pointermove', handlePointerMove);
    backdrop.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      backdrop.removeEventListener('pointermove', handlePointerMove);
      backdrop.removeEventListener('pointerleave', handlePointerLeave);
      if (dialogWrap) gsap.killTweensOf(dialogWrap);
    };
  }, []);

  return (
    <div
      ref={setRefs}
      className={`tilt-card-outer ${className}`}
      style={{ '--spot-color': accentColor }}
    >
      <div className="tilt-card-inner">
        {/* Pointer-reactive glass sheen */}
        <div className="tilt-card-sheen" ref={sheenRef} aria-hidden="true" />

        {/* Header: Kicker pill + Top-right circular glass controls */}
        <div className="tilt-card-top">
          {kicker && (
            <span className="tilt-card-kicker">
              <span className="tilt-kicker-dot" aria-hidden="true" />
              {kicker}
            </span>
          )}

          <div className="tilt-card-top-actions">
            {href && (
              <a
                href={href}
                onClick={onActionClick}
                className="tilt-icon-btn"
                aria-label={`Jump to ${title}`}
                title={`Go to ${actionText || title}`}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            )}
            {onClose && (
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="tilt-icon-btn"
                aria-label="Close detail panel"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Title & Subtitle */}
        <div className="tilt-card-headings">
          <h3 id={titleId} className="tilt-card-title">
            {title}
          </h3>
          {subtitle && <p className="tilt-card-subtitle">{subtitle}</p>}
        </div>

        <div className="tilt-card-divider" aria-hidden="true" />

        {/* Clean description & spacious highlights */}
        <div className="tilt-card-body">
          {description && (
            <p id={descId} className="tilt-card-desc">
              {description}
            </p>
          )}
          {highlights?.length > 0 && (
            <ul className="tilt-card-list">
              {highlights.map((item, idx) => (
                <li key={idx}>
                  <span className="tilt-bullet" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* FlowButton Footer Action */}
        <FlowButton
          text={actionText || 'Back to Rooftop'}
          onClick={onActionClick || onClose}
          variant="accent"
          className="tilt-flow-btn"
        />
      </div>
    </div>
  );
});

InteractiveTiltCard.displayName = 'InteractiveTiltCard';

export default InteractiveTiltCard;
