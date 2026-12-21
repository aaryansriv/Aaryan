'use client';

import { useEffect, useRef } from 'react';

const SEG = 12;
const HALF = SEG / 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);

function Face({ card, useMask = true }) {
  const mask = useMask
    ? 'radial-gradient(circle at 100% 0%, #000 calc(var(--fill) * 150% - 40%), transparent calc(var(--fill) * 150%))'
    : undefined;

  return (
    <>
      <div className="cd-face-layer">{card.content}</div>
      <div
        className="cd-face-layer cd-face-tint"
        style={{
          '--deal-bg': 'var(--tint)',
          '--deal-ink': 'var(--tint-ink)',
          '--deal-mute': 'color-mix(in srgb, var(--tint-ink) 74%, transparent)',
          '--deal-accent': 'var(--tint-ink)',
          '--deal-track': 'color-mix(in srgb, var(--tint-ink) 22%, transparent)',
          ...(useMask
            ? { maskImage: mask, WebkitMaskImage: mask }
            : { opacity: 'var(--fill, 0)' }),
        }}
      >
        {card.content}
      </div>
      <span
        className="cd-shade-overlay"
        style={{ background: 'var(--shade)', opacity: 'var(--sh, 0)' }}
        aria-hidden="true"
      />
      <span
        className="cd-shade-overlay"
        style={{
          background: 'linear-gradient(270deg, var(--shade), transparent 45%)',
          opacity: 'var(--edge-r, 0)',
        }}
        aria-hidden="true"
      />
      <span
        className="cd-shade-overlay"
        style={{
          background: 'linear-gradient(90deg, var(--shade), transparent 45%)',
          opacity: 'var(--edge-l, 0)',
        }}
        aria-hidden="true"
      />
    </>
  );
}

function Strip({ card, side, k }) {
  const a = side > 0 ? 0.5 + k / SEG : 0.5 - (k + 1) / SEG;
  const b = 1 - a - 1 / SEG;
  const pct = (v) => `calc(${(v * 100).toFixed(3)}% - 1px)`;
  const turn =
    side > 0
      ? `rotateY(calc(var(--r) * ${k === 0 ? 0.5 : 1}deg))`
      : `rotateY(calc(var(--l) * ${k === 0 ? -0.5 : -1}deg))`;

  return (
    <div
      className="cd-strip"
      style={{
        width: k === 0 ? `${100 / SEG}%` : '100%',
        ...(side > 0
          ? { left: k === 0 ? '50%' : '100%', transformOrigin: '0 50%' }
          : { right: k === 0 ? '50%' : '100%', transformOrigin: '100% 50%' }),
        transform: turn,
      }}
    >
      <div
        className="cd-strip-slice"
        style={{
          left: `${(-a * SEG * 100).toFixed(3)}%`,
          width: `${SEG * 100}%`,
          borderRadius: 'var(--radius)',
          clipPath: `inset(0 ${pct(b)} 0 ${pct(a)})`,
        }}
      >
        <Face card={card} useMask={false} />
      </div>
      {k + 1 < HALF && (
        <div className="cd-strip-nest">
          <Strip card={card} side={side} k={k + 1} />
        </div>
      )}
    </div>
  );
}

/**
 * Scroll-driven 3D card deal into a responsive grid with pointer-following gap glow.
 */
export default function CardDeal({
  cards,
  columns = 2,
  aspect = 0.64,
  radius = 22,
  length = 2.6,
  tint = '#0a43ff',
  tintInk = '#ffffff',
  curl = 100,
  headroom = 0.24,
  footroom = 0.1,
  children,
  className = '',
}) {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const cardsRef = useRef(cards);
  cardsRef.current = cards;

  const settingsRef = useRef({
    columns,
    aspect,
    length,
    curl,
    headroom,
    footroom,
  });

  useEffect(() => {
    settingsRef.current = { columns, aspect, length, curl, headroom, footroom };
  }, [columns, aspect, length, curl, headroom, footroom]);

  useEffect(() => {
    const sec = sectionRef.current;
    const pane = panelRef.current;
    if (!sec || !pane) return;

    const els = [...pane.querySelectorAll('[data-card]')];
    const light = pane.querySelector('[data-light]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = els.length;

    let raf = 0;
    let then = performance.now();
    let P = -1;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let grid = [];
    let overflow = 0;
    let side = [];
    let box = { x: 0, y: 0, w: 0, h: 0 };
    const glow = { x: 0, y: 0, tx: 0, ty: 0 };
    const cardState = els.map(() => ({
      vis: null,
      pe: null,
      flat: null,
      settled: false,
      pan: -999,
      fill: -1,
    }));

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      const {
        columns: maxCols,
        aspect: cardAspect,
        length: len,
        headroom: hd,
        footroom: ft,
      } = settingsRef.current;

      const phone = W < 640;
      const tablet = W >= 640 && W < 1024;
      const effAspect = phone ? Math.max(cardAspect, 0.72) : cardAspect;
      const effHeadroom = phone ? Math.max(hd, 0.26) : hd;
      const cols = phone ? 1 : tablet ? Math.min(2, maxCols, n) : Math.min(maxCols, n);
      const rows = Math.ceil(n / cols);
      const gap = phone ? 14 : Math.min(20, Math.max(12, W * 0.013));
      const availW = Math.min(W * 0.93, maxCols >= 3 ? 1240 : 1080);
      const availH = H * (1 - effHeadroom - ft);

      const w = phone
        ? Math.min(availW, 480)
        : Math.min(
            (availW - gap * (cols - 1)) / cols,
            (availH - gap * (rows - 1)) / rows / effAspect
          );
      size = { w, h: w * effAspect };

      const totalW = cols * w + (cols - 1) * gap;
      const totalH = rows * size.h + (rows - 1) * gap;
      overflow = Math.max(0, totalH - availH);
      const top = H * effHeadroom + Math.max(0, (availH - totalH) / 2) - H / 2;

      side = els.map((_, i) =>
        cols === 1 ? (i % 2 ? 1 : -1) : i % cols < cols / 2 ? -1 : 1
      );
      grid = els.map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return {
          x: -totalW / 2 + c * (w + gap) + w / 2,
          y: top + r * (size.h + gap) + size.h / 2,
        };
      });
      box = { x: -totalW / 2, y: top, w: totalW, h: totalH };

      els.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });

      pane.style.perspective = `${Math.max(900, W * 1.1)}px`;
      sec.style.height = `calc(${len} * 100svh + ${Math.round(overflow * 1.6)}px)`;
      cardState.forEach((st) => {
        st.settled = false;
        st.pan = -999;
      });
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      const { curl: curCurl } = settingsRef.current;

      const rect = sec.getBoundingClientRect();
      const target = reduced
        ? 1
        : clamp(-rect.top / Math.max(1, rect.height - H));
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 8));

      const START = 0.04;
      const FLIGHT = n > 1 ? (0.8 - START) / (1 + (n - 1) * 0.32) : 0.76;
      const STEP = FLIGHT * 0.32;
      const pt = clamp(
        (P - (START + FLIGHT * 0.8)) / (0.95 - (START + FLIGHT * 0.8))
      );
      const pan = overflow * smooth(pt);

      let landed = 0;
      els.forEach((el, i) => {
        const st = cardState[i];
        const s = side[i];
        const run = reduced ? 9 : (P - START - i * STEP) / FLIGHT;
        const t = clamp(run);

        if (t <= 0) {
          if (st.vis !== false) {
            el.style.visibility = 'hidden';
            el.style.pointerEvents = 'none';
            if (st.pe) cardsRef.current[i]?.onHover?.(false);
            st.vis = false;
            st.pe = false;
            st.settled = false;
          }
          return;
        }

        const fill = reduced
          ? 0
          : smooth(clamp(t / 0.55)) * (1 - smooth(clamp((run - 0.95) / 0.4)));
        const bend = reduced ? 0 : curCurl * (1 - t) ** 1.2;
        const flat = bend < 0.25;
        const isSettled = t >= 1 && flat && fill <= 0.002;

        if (!(isSettled && st.settled && Math.abs(st.pan - pan) < 0.1)) {
          const g = { x: grid[i].x, y: grid[i].y - pan };
          const e = 1 - (1 - t) ** 1.45;
          const u = 1 - e;
          const from = {
            x: g.x + s * W * 0.2,
            y: H / 2 + size.h * 0.75 + H * 0.08,
          };
          const via = { x: g.x + s * W * 0.03, y: g.y + H * 0.3 };
          const x = u * u * from.x + 2 * u * e * via.x + e * e * g.x;
          const y = u * u * from.y + 2 * u * e * via.y + e * e * g.y;
          const z = Math.sin(Math.PI * t) * 140;

          const v = (1 - t) ** 1.5;
          const rx = 28 * v;
          const ry = -s * 62 * v ** 1.3;
          const rz = -s * 58 * v ** 1.2;

          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
            1
          )}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(
            2
          )}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;

          if (!st.vis) {
            el.style.visibility = 'visible';
            st.vis = true;
          }
          const wantPe = t > 0.6;
          if (wantPe !== st.pe) {
            el.style.pointerEvents = wantPe ? 'auto' : 'none';
            if (!wantPe) cardsRef.current[i]?.onHover?.(false);
            st.pe = wantPe;
          }

          if (flat !== st.flat) {
            if (el.children[0]) {
              el.children[0].style.visibility = flat ? 'hidden' : '';
            }
            if (el.children[1]) {
              el.children[1].style.visibility = flat ? '' : 'hidden';
            }
            st.flat = flat;
          }

          if (!flat) {
            const inner = bend / HALF;
            const outer = (bend * 0.08) / HALF;
            el.style.setProperty('--r', (s < 0 ? inner : outer).toFixed(3));
            el.style.setProperty('--l', (s < 0 ? outer : inner).toFixed(3));

            const face =
              Math.cos((ry * Math.PI) / 180) * Math.cos((rx * Math.PI) / 180);
            el.style.setProperty('--sh', (0.35 * (1 - face * face)).toFixed(3));
            const edge = Math.min(0.32, bend / 320).toFixed(3);
            el.style.setProperty('--edge-r', s < 0 ? edge : '0');
            el.style.setProperty('--edge-l', s < 0 ? '0' : edge);
          } else if (st.flat === true) {
            el.style.setProperty('--sh', '0');
            el.style.setProperty('--edge-r', '0');
            el.style.setProperty('--edge-l', '0');
          }

          const nextFill = fill <= 0.002 ? 0 : fill;
          if (
            Math.abs(nextFill - st.fill) > 0.002 ||
            (nextFill === 0 && st.fill !== 0)
          ) {
            el.style.setProperty('--fill', nextFill.toFixed(3));
            st.fill = nextFill;
          }

          st.pan = pan;
          st.settled = isSettled;
        }

        landed += smooth(clamp((t - 0.6) / 0.4)) / n;
      });

      if (light) {
        const k = 1 - Math.exp(-dt * 7);
        glow.x += (glow.tx - glow.x) * k;
        glow.y += (glow.ty - glow.y) * k;
        light.style.opacity = landed.toFixed(3);
        light.style.transform = `translate3d(${(W / 2 + glow.x).toFixed(
          1
        )}px, ${(H / 2 + glow.y).toFixed(1)}px, 0) translate(-50%, -50%)`;
      }

      const moving =
        Math.abs(target - P) > 1e-4 ||
        Math.abs(glow.tx - glow.x) + Math.abs(glow.ty - glow.y) > 0.5;
      if (visible && moving) raf = requestAnimationFrame(frame);
      else running = false;
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        wake();
      },
      { rootMargin: '120px' }
    );
    io.observe(sec);
    window.addEventListener('scroll', wake, { passive: true });

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);
    wake();

    const onMove = (e) => {
      const b = pane.getBoundingClientRect();
      glow.tx = e.clientX - b.left - b.width / 2;
      glow.ty = e.clientY - b.top - b.height / 2;
      wake();
    };
    const onLeave = () => {
      glow.tx = 0;
      glow.ty = box.y + box.h / 2;
      wake();
    };
    onLeave();
    pane.addEventListener('pointermove', onMove);
    pane.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('scroll', wake);
      ro.disconnect();
      pane.removeEventListener('pointermove', onMove);
      pane.removeEventListener('pointerleave', onLeave);
    };
  }, [cards.length]);

  return (
    <section
      ref={sectionRef}
      className={`cd-section ${className}`}
      style={{ height: `calc(${length} * 100svh)` }}
    >
      <div
        ref={panelRef}
        className="cd-panel"
        style={{
          '--tint': tint,
          '--tint-ink': tintInk,
          '--shade': '#0A0A0A',
          '--radius': `${radius}px`,
          '--p': 0,
          '--form': 0,
          '--pan': 0,
        }}
      >
        {children}
        <div data-light aria-hidden="true" className="cd-light" />
        <div className="cd-deck">
          {cards.map((card, i) => (
            <div
              key={i}
              data-card
              className="cd-card"
              style={{
                visibility: 'hidden',
                '--sh': 0,
                '--edge-r': 0,
                '--edge-l': 0,
                '--fill': 0,
              }}
              role="button"
              tabIndex={0}
              aria-label={card.label}
              onClick={() => card.onClick?.()}
              onPointerEnter={(e) => card.onHover?.(true, e)}
              onPointerLeave={(e) => card.onHover?.(false, e)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  card.onClick?.();
                }
              }}
            >
              <div data-strips className="cd-strips">
                <Strip card={card} side={1} k={0} />
                <Strip card={card} side={-1} k={0} />
              </div>
              <div
                data-flat
                className="cd-flat"
                style={{ borderRadius: 'var(--radius)', visibility: 'hidden' }}
              >
                <Face card={card} useMask={true} />
              </div>
            </div>
          ))}
        </div>
        <ul className="sr-only">
          {cards.map((c, i) => (
            <li key={i}>{c.label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
