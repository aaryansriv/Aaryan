'use client';

import { useEffect, useRef } from 'react';
import InteractiveTiltCard from './InteractiveTiltCard';

export default function DetailPanel({ spot, dockSide = 'right', onClose, returnFocusRef }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!spot) return;

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        requestAnimationFrame(() => {
          returnFocusRef?.current?.focus();
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [spot, onClose, returnFocusRef]);

  if (!spot) return null;

  const handleCloseClick = () => {
    onClose();
    requestAnimationFrame(() => {
      returnFocusRef?.current?.focus();
    });
  };

  const handleActionClick = (e) => {
    if (!spot.ctaHref) {
      handleCloseClick();
      return;
    }
    if (spot.ctaHref.startsWith('#')) {
      e?.preventDefault?.();
      const targetId = spot.ctaHref.slice(1);
      onClose();
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        if (window.__lenis) {
          window.__lenis.scrollTo(targetEl, { offset: 0, duration: 1.1 });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <div
      className={`detail-backdrop dock-${dockSide}`}
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleCloseClick();
        }
      }}
    >
      <div
        id={`detail-panel-${spot.id}`}
        className="detail-dialog-wrap"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`detail-title-${spot.id}`}
        aria-describedby={`detail-desc-${spot.id}`}
      >
        <InteractiveTiltCard
          title={spot.title}
          subtitle={spot.subtitle}
          kicker={spot.shortTag}
          description={spot.description}
          highlights={spot.highlights}
          accentColor={spot.color}
          actionText={spot.ctaLabel || 'Back to Rooftop'}
          href={spot.ctaHref}
          onActionClick={handleActionClick}
          onClose={handleCloseClick}
          closeBtnRef={closeBtnRef}
          titleId={`detail-title-${spot.id}`}
          descId={`detail-desc-${spot.id}`}
        />
      </div>
    </div>
  );
}
