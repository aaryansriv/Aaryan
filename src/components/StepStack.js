'use client';

import { useEffect, useRef } from 'react';

const SEG = 16; // horizontal strips per card so it curls smoothly like a sheet
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);

function Face({ step }) {
  const mask =
    'radial-gradient(circle at 50% 0%, #000 calc(var(--fill) * 130% - 22%), transparent calc(var(--fill) * 130% - 4%))';

  return (
    <>
      <div className="ss-face-layer">{step.content}</div>
      <div
        className="ss-face-layer ss-face-tinted"
        style={{
          '--step-bg': 'var(--tint)',
          '--step-ink': 'var(--tint-ink)',
          '--step-mute': 'color-mix(in srgb, var(--tint-ink) 74%, transparent)',
          '--step-accent': 'var(--tint-ink)',
          '--step-track': 'color-mix(in srgb, var(--tint-ink) 24%, transparent)',
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      >
        {step.content}
      </div>
      {/* Curled top falls into shade as one continuous surface */}
      <span className="ss-shade" aria-hidden="true" />
      {/* Cards further down the pile dim slightly */}
      <span className="ss-dim" aria-hidden="true" />
    </>
  );
}

function Strip({ step, k }) {
  const top = 1 - (k + 1) / SEG;
  const bottom = k / SEG;
  const pct = (v) => `calc(${(v * 100).toFixed(3)}% - 1px)`;

  return (
    <div
      className="ss-strip"
      style={{
        bottom: k === 0 ? 0 : '100%',
        height: k === 0 ? `${100 / SEG}%` : '100%',
        transformOrigin: '50% 100%',
        transform: k === 0 ? undefined : 'rotateX(calc(var(--c) * 1deg))',
      }}
    >
      <div
        className="ss-strip-slice"
        style={{
          top: `${-(SEG - 1 - k) * 100}%`,
          height: `${SEG * 100}%`,
          borderRadius: 'var(--radius)',
          clipPath: `inset(${pct(top)} 0 ${pct(bottom)} 0)`,
        }}
      >
        <Face step={step} />
      </div>
      {k + 1 < SEG && <Strip step={step} k={k + 1} />}
    </div>
  );
}

/**
 * Scroll-driven curling 3D card deck with spring physics and sliding background marquee.
 */
export default function StepStack({
  steps,
  marquee = 'Things I shipped that moved numbers',
  length = 3.8,
  aspect = 1.16,
  radius = 24,
  tint = '#FBBF24',
  tintInk = '#141414',
  curl = 105,
  bounce = 0.45,
  children,
  className = '',
}) {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const settingsRef = useRef({ aspect, curl, bounce });

  useEffect(() => {
    settingsRef.current = { aspect, curl, bounce };
  }, [aspect, curl, bounce]);

  useEffect(() => {
    const sec = sectionRef.current;
    const pane = panelRef.current;
    if (!sec || !pane) return;

    const els = [...pane.querySelectorAll('[data-step]')];
    const band = pane.querySelector('[data-band]');
    const unit = pane.querySelector('[data-unit]');
    const deck = pane.querySelector('[data-deck]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = els.length;

    const spring = els.map(() => ({ x: reduced ? 1 : 0, v: 0 }));
    const lean = { x: 0, v: 0 };

    let raf = 0;
    let then = performance.now();
    let clock = 0;
    let P = -1;
    let lastP = 0;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let unitW = 1;

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      const { aspect: curAspect } = settingsRef.current;
      const w =
        W < 640
          ? Math.min(W * 0.78, 330)
          : Math.min(W * 0.27, 360, (H * 0.56) / curAspect);
      size = { w, h: w * curAspect };
      els.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });
      unitW = unit?.offsetWidth || 1;
      if (deck) deck.style.perspective = `${Math.max(800, W * 0.9)}px`;
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      clock += dt;
      const { curl: curCurl, bounce: curBounce } = settingsRef.current;

      const rect = sec.getBoundingClientRect();
      const target = reduced
        ? 0.86
        : clamp(-rect.top / Math.max(1, rect.height - H));
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 6));
      pane.style.setProperty('--p', P.toFixed(4));

      const speed = (P - lastP) / Math.max(dt, 1e-3);
      lastP = P;

      const FIRST = 0.06;
      const LAST = 0.88;
      const GAP = n > 1 ? (LAST - FIRST) / n : LAST - FIRST;
      const RISE = Math.min(0.11, GAP * 0.72);

      const k = 110;
      const c = 2 * Math.sqrt(k) * (1 - curBounce * 0.55);
      const sub = Math.ceil(dt / 0.008);

      els.forEach((_, i) => {
        const goal = reduced ? 1 : clamp((P - FIRST - i * GAP) / RISE);
        const s = spring[i];
        for (let q = 0; q < sub; q++) {
          const h = dt / sub;
          s.v += (k * (goal - s.x) - c * s.v) * h;
          s.x += s.v * h;
        }
      });

      const leanGoal = reduced ? 0 : clamp(speed * 26, -1, 1);
      for (let q = 0; q < sub; q++) {
        const h = dt / sub;
        lean.v +=
          (40 * (leanGoal - lean.x) - 2 * Math.sqrt(40) * 0.7 * lean.v) * h;
        lean.x += lean.v * h;
      }

      els.forEach((el, i) => {
        const x = clamp(spring[i].x, -0.1, 1.15);
        const up = clamp(x);
        if (x <= 0.001 && !reduced) {
          el.style.visibility = 'hidden';
          el.style.pointerEvents = 'none';
          return;
        }
        el.style.visibility = 'visible';
        el.style.pointerEvents = 'auto';

        let over = 0;
        for (let j = i + 1; j < n; j++) over += clamp(spring[j].x);
        const back = over;
        const rest = up * (1 - Math.min(1, back));

        const sway = Math.sin(clock * 0.8 + i * 1.7);
        const y =
          (1 - x) * (H / 2 + size.h * 0.95) -
          back * size.h * 0.075 +
          sway * 3 * rest;
        const z = Math.sin(Math.PI * up) * 60;
        const rx = 12 * (1 - up) + lean.x * 8 * up;
        const rz =
          (i % 2 ? 1 : -1) * 7 * (1 - up) ** 1.5 +
          Math.sin(clock * 0.6 + i * 1.3) * 0.8 * rest;
        const scale = 1 - back * 0.05;

        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(
          1
        )}px) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(
          2
        )}deg) scale(${scale.toFixed(4)})`;

        const bend = reduced ? 0 : curCurl * (1 - up) ** 1.4;
        el.style.setProperty('--c', (bend / (SEG - 1)).toFixed(3));

        const flat = bend < 0.3;
        if (el.children[0]) {
          el.children[0].style.visibility = flat ? 'hidden' : '';
        }
        if (el.children[1]) {
          el.children[1].style.visibility = flat ? '' : 'hidden';
        }
        el.style.setProperty('--sh', Math.min(0.55, bend / 160).toFixed(3));
        el.style.setProperty('--dim', Math.min(0.45, back * 0.12).toFixed(3));
        el.style.setProperty(
          '--fill',
          (reduced ? 0 : 1 - smooth(clamp((x - 0.45) / 0.5))).toFixed(3)
        );
      });

      if (band) {
        const bx = -(((P * W * 2.2 + clock * 24) % unitW) + unitW);
        band.style.transform = `translate3d(${bx.toFixed(1)}px, 0, 0)`;
      }

      if (visible && !reduced) {
        raf = requestAnimationFrame(frame);
      } else {
        running = false;
      }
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

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        layout();
        wake();
      });
    }
    wake();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [steps.length]);

  return (
    <section
      ref={sectionRef}
      className={`ss-section ${className}`}
      style={{ height: `calc(${length} * 100svh)` }}
    >
      <div
        ref={panelRef}
        className="ss-panel"
        style={{
          '--tint': tint,
          '--tint-ink': tintInk,
          '--radius': `${radius}px`,
          '--p': 0,
        }}
      >
        {children}

        {/* Sliding Giant Marquee Behind the Deck */}
        <div className="ss-marquee-wrap" aria-hidden="true">
          <div data-band className="ss-marquee-band">
            {[0, 1, 2, 3, 4].map((u) => (
              <span
                key={u}
                data-unit={u === 0 ? '' : undefined}
                className="ss-marquee-unit"
              >
                {marquee}
                <span className="ss-marquee-dot" />
              </span>
            ))}
          </div>
        </div>

        {/* Curling 3D Card Deck */}
        <div data-deck className="ss-deck">
          {steps.map((step, i) => (
            <div
              key={i}
              data-step
              className="ss-card"
              role="button"
              tabIndex={0}
              aria-label={step.label}
              onClick={() => step.onClick?.()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  step.onClick?.();
                }
              }}
            >
              <div className="ss-card-strips">
                <Strip step={step} k={0} />
              </div>
              <div className="ss-card-flat">
                <Face step={step} />
              </div>
            </div>
          ))}
        </div>

        <ol className="sr-only">
          {steps.map((s, i) => (
            <li key={i}>{s.label}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
