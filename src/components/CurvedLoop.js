'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';

export default function CurvedLoop({
  marqueeText = 'PYTHON · NEXT.JS · LANGCHAIN · PYTORCH · FASTAPI · APACHE KAFKA · ',
  speed = 1.6,
  className = '',
  curveAmount = 165,
  direction = 'left',
  interactive = true,
}) {
  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (hasTrailing ? marqueeText.replace(/\s+$/, '') : marqueeText) + '\u00A0';
  }, [marqueeText]);

  const rootRef = useRef(null);
  const measureRef = useRef(null);
  const textPathRef = useRef(null);
  const [spacing, setSpacing] = useState(0);

  const rawId = useId();
  const pathId = `curve-${rawId.replace(/:/g, '')}`;
  const startY = 38;
  const pathD = `M-120,${startY} Q720,${startY + curveAmount} 1560,${startY}`;

  const dragRef = useRef(false);
  const lastXRef = useRef(0);
  const dirRef = useRef(direction);
  const velRef = useRef(0);
  const offsetRef = useRef(0);
  const scaleRef = useRef(1);

  useEffect(() => {
    dirRef.current = direction;
  }, [direction]);

  const totalText = useMemo(() => {
    if (!spacing) return text;
    const count = Math.ceil(2400 / spacing) + 2;
    return Array.from({ length: count }, () => text).join('');
  }, [spacing, text]);

  const ready = spacing > 0;

  // Measure SVG text unit width once and on font load
  useEffect(() => {
    const updateMeasure = () => {
      if (!measureRef.current) return;
      const len = measureRef.current.getComputedTextLength();
      if (len > 0) setSpacing(len);
    };

    updateMeasure();
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateMeasure);
    }
  }, [text, className]);

  // Cache SVG-unit-to-CSS-px ratio on resize
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const updateScale = () => {
      const w = root.clientWidth || 1440;
      scaleRef.current = 1440 / w;
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  // Initialize startOffset cleanly once spacing is known
  useEffect(() => {
    if (!spacing || !textPathRef.current) return;
    const initial = -spacing;
    offsetRef.current = initial;
    textPathRef.current.setAttribute('startOffset', `${initial.toFixed(2)}px`);
  }, [spacing]);

  // Visibility-gated animation loop (zero React re-renders per frame)
  useEffect(() => {
    if (!spacing || !ready || !rootRef.current) return;

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let raf = 0;
    let visible = true;
    let lastTime = performance.now();

    const step = (now) => {
      raf = 0;
      if (!visible) return;
      const dtScale = Math.min(2.5, Math.max(0.2, (now - lastTime) / 16.667));
      lastTime = now;

      if (!dragRef.current && textPathRef.current) {
        const delta = (dirRef.current === 'right' ? speed : -speed) * dtScale;
        let next = offsetRef.current + delta;
        if (next <= -spacing) next += spacing;
        if (next > 0) next -= spacing;
        offsetRef.current = next;
        textPathRef.current.setAttribute('startOffset', `${next.toFixed(2)}px`);
      }
      raf = requestAnimationFrame(step);
    };

    const wake = () => {
      if (!raf && visible) {
        lastTime = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) wake();
        else {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: '80px' }
    );
    io.observe(rootRef.current);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [spacing, speed, ready]);

  const onPointerDown = (e) => {
    if (!interactive) return;
    dragRef.current = true;
    lastXRef.current = e.clientX;
    velRef.current = 0;
    if (rootRef.current) rootRef.current.style.cursor = 'grabbing';
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unavailable
    }
  };

  const onPointerMove = (e) => {
    if (!interactive || !dragRef.current || !textPathRef.current || !spacing) return;
    const dx = (e.clientX - lastXRef.current) * scaleRef.current;
    lastXRef.current = e.clientX;
    velRef.current = dx;
    let next = offsetRef.current + dx;
    if (next <= -spacing) next += spacing;
    if (next > 0) next -= spacing;
    offsetRef.current = next;
    textPathRef.current.setAttribute('startOffset', `${next.toFixed(2)}px`);
  };

  const endDrag = () => {
    if (!interactive || !dragRef.current) return;
    dragRef.current = false;
    if (Math.abs(velRef.current) > 0.5) {
      dirRef.current = velRef.current > 0 ? 'right' : 'left';
    }
    if (rootRef.current) rootRef.current.style.cursor = 'grab';
  };

  return (
    <div
      ref={rootRef}
      className={`curved-loop-wrap ${className}`}
      style={{
        visibility: ready ? 'visible' : 'hidden',
        cursor: interactive ? 'grab' : 'default',
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
    >
      <svg
        className="curved-loop-svg"
        viewBox="0 0 1440 205"
        aria-hidden="true"
      >
        <text
          ref={measureRef}
          xmlSpace="preserve"
          className="curved-loop-text curved-loop-measure"
        >
          {text}
        </text>
        <defs>
          <path id={pathId} d={pathD} fill="none" stroke="transparent" />
        </defs>
        {ready && (
          <text xmlSpace="preserve" className="curved-loop-text">
            <textPath
              ref={textPathRef}
              href={`#${pathId}`}
              startOffset="0px"
              xmlSpace="preserve"
            >
              {totalText}
            </textPath>
          </text>
        )}
      </svg>
    </div>
  );
}
