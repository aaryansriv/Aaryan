'use client';

// Halftone Wordmark Footer — adapted to pure JS + React (zero external deps)
// from @kedhareswer's 21st.dev component.

import * as React from 'react';

const PRESETS = {
  night: { background: '#0c0c0b', ink: '#e9e4da', warm: '#e9762b' },
  paper: { background: '#efebe3', ink: '#17150f', warm: '#c2361c' },
  ember: { background: '#160a06', ink: '#f2c48c', warm: '#ff5a1f' },
  cobalt: { background: '#0d1b4d', ink: '#dfe7ff', warm: '#ffcd3c' },
};

const DEFAULT_COLUMNS = [
  {
    title: 'Work',
    links: [
      { label: 'Mentara', href: 'https://mentara-five.vercel.app/' },
      { label: 'Invu.ai', href: 'https://invu-ai.vercel.app/' },
      { label: '1026Lobby', href: 'https://one026-lobby.onrender.com/' },
      { label: 'FriendFrenzy', href: 'https://friendfrenzy.fun/' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Journey', href: '#journey' },
      { label: 'Projects', href: '#brands' },
      { label: 'Stack', href: '#stack' },
      { label: 'About', href: '#about' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'aaryan.srivas@gmail.com', href: 'mailto:aaryan.srivas@gmail.com' },
      { label: 'GitHub', href: 'https://github.com/aaryansriv' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aaryan-srivas/' },
      { label: 'Instagram', href: 'https://www.instagram.com/aaryan_sriv/' },
    ],
  },
];

const SANS_STACK = '"Bricolage Grotesque", ui-sans-serif, system-ui, -apple-system, sans-serif';
const MONO_STACK = '"JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace';

/** Hex -> [r, g, b] in 0–255, or null for anything that isn't #rgb / #rrggbb. */
export function hwfHex(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || '').trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split('').map((c) => c + c).join('') : m[1];
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

/** Dot radius for a cell coverage in [0, 1]: area-true, so tone stays even. */
export function hwfRadius(coverage, gap) {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage;
  return Math.sqrt(c) * gap * 0.56;
}

/**
 * One step of a dot's spring back to home, plus the push from a pointer at
 * (px, py) within radius r. Returns [x, y, vx, vy].
 */
export function hwfStep(x, y, vx, vy, hx, hy, px, py, r) {
  const dx = x - px;
  const dy = y - py;
  const d2 = dx * dx + dy * dy;
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001;
    const f = (1 - d / r) * 2.6;
    vx += (dx / d) * f;
    vy += (dy / d) * f;
  }
  vx = (vx + (hx - x) * 0.05) * 0.84;
  vy = (vy + (hy - y) * 0.05) * 0.84;
  return [x + vx, y + vy, vx, vy];
}

/** How warm a dot is drawn: 0 at home, 1 once it is `span` px or more away. */
export function hwfWarmth(x, y, hx, hy, span) {
  const d = Math.hypot(x - hx, y - hy);
  return span > 0 ? Math.min(1, d / span) : 0;
}

/** Font size that sets `measured` (width at 100px) to fill `width` exactly. */
export function hwfFitSize(measured, width) {
  return measured > 0 ? (width / measured) * 100 : 0;
}

const HWF_CSS = `
.hwf-root {
  position: relative; width: 100%; overflow: hidden; isolation: isolate;
  background: var(--hwf-bg); color: var(--hwf-ink); -webkit-font-smoothing: antialiased;
  user-select: none;
}
.hwf-root canvas {
  position: absolute; inset: 0; width: 100%; height: 100%; display: block; max-width: none;
}
.hwf-top {
  position: relative; z-index: 1; display: grid;
  grid-template-columns: minmax(0, 1.35fr) repeat(3, minmax(0, 1fr));
  gap: 24px; padding: clamp(28px, 4vw, 48px) clamp(20px, 4vw, 52px) 0;
  font-family: var(--hwf-mono); font-size: 11px; letter-spacing: .16em;
  text-transform: uppercase; line-height: 1.85;
}
.hwf-brand strong { display: block; font-weight: 700; letter-spacing: .14em; }
.hwf-brand span { opacity: .5; }
.hwf-col h3 { margin: 0 0 6px; font: inherit; opacity: .45; font-weight: 600; }
.hwf-col ul { list-style: none; margin: 0; padding: 0; }
.hwf-col a, .hwf-up {
  color: inherit; text-decoration: none; opacity: .82; background: none; border: 0; padding: 0;
  font: inherit; letter-spacing: inherit; text-transform: inherit; cursor: pointer;
  background-image: linear-gradient(currentColor, currentColor); background-size: 0% 1px;
  background-repeat: no-repeat; background-position: 0 100%;
  transition: opacity .25s ease, background-size .35s cubic-bezier(.2,.7,.1,1);
}
.hwf-col a:hover, .hwf-up:hover { opacity: 1; background-size: 100% 1px; }
.hwf-col a:focus-visible, .hwf-up:focus-visible { outline: 1px solid currentColor; outline-offset: 3px; opacity: 1; }
.hwf-rule {
  position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: center; gap: 16px;
  margin: clamp(18px, 2.6vw, 30px) clamp(20px, 4vw, 52px) 0; padding-top: 14px;
  border-top: 0.5px solid color-mix(in srgb, var(--hwf-ink) 16%, transparent);
  font-family: var(--hwf-mono); font-size: 10.5px; letter-spacing: .16em; text-transform: uppercase;
}
.hwf-hint { opacity: .42; }
.hwf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width: 720px) {
  .hwf-top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); row-gap: 20px; }
  .hwf-brand { grid-column: 1 / -1; }
  .hwf-hint { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .hwf-col a, .hwf-up { transition: none; }
}
`;

export default function HalftoneWordmarkFooter({
  wordmark = 'Thankyou',
  label = 'Aaryan Srivastava',
  meta = '©2026 · Lucknow / Jaipur / Hyderabad',
  columns = DEFAULT_COLUMNS,
  backToTop = true,
  preset = 'night',
  palette,
  dotGap = 6,
  radius = 88,
  crop = 0.16,
  grain = 0.45,
  interactive = true,
  fontFamily = SANS_STACK,
  fontWeight = 800,
  monoFamily = MONO_STACK,
  height = 'clamp(440px, 60svh, 580px)',
  className = '',
}) {
  const colors = { ...(PRESETS[preset] || PRESETS.night), ...(palette || {}) };
  const rootRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const opts = React.useRef({
    colors,
    dotGap,
    radius,
    crop,
    grain,
    interactive,
    fontFamily,
    fontWeight,
    wordmark,
  });
  opts.current = {
    colors,
    dotGap,
    radius,
    crop,
    grain,
    interactive,
    fontFamily,
    fontWeight,
    wordmark,
  };

  const key = [
    wordmark,
    dotGap,
    crop,
    grain,
    fontFamily,
    fontWeight,
    colors.background,
    colors.ink,
    colors.warm,
  ].join('|');

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let px = -1e5;
    let py = -1e5;
    let raf = 0;
    let visible = true;
    let ring = { x: 0, y: 0, t: -1 };
    // Flat Float32Array: [x, y, vx, vy, hx, hy, r] per dot
    let dots = new Float32Array(0);
    let count = 0;
    let grainTile = null;
    const ink = hwfHex(opts.current.colors.ink) || [233, 228, 218];
    const warm = hwfHex(opts.current.colors.warm) || [255, 210, 63];

    const layout = () => {
      const o = opts.current;
      const rect = root.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const mask = document.createElement('canvas');
      mask.width = w;
      mask.height = h;
      const m = mask.getContext('2d', { willReadFrequently: true });
      if (!m) return;

      const word = o.wordmark || ' ';
      m.font = `${o.fontWeight} 100px ${o.fontFamily}`;
      const fit = hwfFitSize(m.measureText(word).width, w * 0.98);
      m.font = `${o.fontWeight} ${fit}px ${o.fontFamily}`;
      const box = m.measureText(word);
      const cap = box.actualBoundingBoxAscent || fit * 0.72;
      const c = Math.max(0, Math.min(0.6, o.crop));

      m.fillStyle = '#000';
      m.textBaseline = 'alphabetic';
      m.fillText(word, (w - box.width) / 2, h + cap * c);
      const img = m.getImageData(0, 0, w, h).data;

      const gap = Math.max(3, o.dotGap);
      const cols = Math.ceil(w / gap);
      const rows = Math.ceil(h / gap);
      const tmp = [];

      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          let sum = 0;
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3));
              const y = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3));
              sum += img[(y * w + x) * 4 + 3];
            }
          }
          const cov = sum / (9 * 255);
          if (cov < 0.06) continue;
          const hx = gx * gap + gap / 2;
          const hy = gy * gap + gap / 2;
          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap));
        }
      }

      dots = new Float32Array(tmp);
      count = tmp.length / 7;

      grainTile = document.createElement('canvas');
      grainTile.width = 256;
      grainTile.height = 256;
      const g = grainTile.getContext('2d');
      if (g) {
        const id = g.createImageData(256, 256);
        const d = id.data;
        for (let i = 0; i < d.length; i += 4) {
          const v = Math.random() * 255;
          d[i] = v;
          d[i + 1] = v;
          d[i + 2] = v;
          d[i + 3] = 255;
        }
        g.putImageData(id, 0, 0);
      }
    };

    const draw = () => {
      const o = opts.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = o.colors.background;
      ctx.fillRect(0, 0, w, h);

      let moving = false;
      const ringActive = ring.t >= 0;
      const ringR = ringActive ? ring.t * 22 : -1;
      const ringBand = 46;
      if (ringActive) {
        ring.t += 1;
        if (ringR > Math.hypot(w, h) + ringBand) ring.t = -1;
        else moving = true;
      }

      const activeRadius = o.interactive && !reduced ? o.radius : 0;
      const span = Math.max(14, o.dotGap * 3.2);

      for (let i = 0; i < count; i++) {
        const k = i * 7;
        let x = dots[k];
        let y = dots[k + 1];
        let vx = dots[k + 2];
        let vy = dots[k + 3];
        const hx = dots[k + 4];
        const hy = dots[k + 5];
        const r = dots[k + 6];

        if (!reduced) {
          if (ringActive) {
            const dx = x - ring.x;
            const dy = y - ring.y;
            const d = Math.hypot(dx, dy) + 0.001;
            const diff = Math.abs(d - ringR);
            if (diff < ringBand) {
              const push = (1 - diff / ringBand) * 3.6;
              vx += (dx / d) * push;
              vy += (dy / d) * push;
            }
          }
          const next = hwfStep(x, y, vx, vy, hx, hy, px, py, activeRadius);
          x = next[0];
          y = next[1];
          vx = next[2];
          vy = next[3];
          dots[k] = x;
          dots[k + 1] = y;
          dots[k + 2] = vx;
          dots[k + 3] = vy;

          if (
            Math.abs(x - hx) > 0.08 ||
            Math.abs(y - hy) > 0.08 ||
            Math.abs(vx) > 0.04 ||
            Math.abs(vy) > 0.04
          ) {
            moving = true;
          }
        }

        const t = reduced ? 0 : hwfWarmth(x, y, hx, hy, span);
        if (t > 0.01) {
          const cr = Math.round(ink[0] + (warm[0] - ink[0]) * t);
          const cg = Math.round(ink[1] + (warm[1] - ink[1]) * t);
          const cb = Math.round(ink[2] + (warm[2] - ink[2]) * t);
          ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
        } else {
          ctx.fillStyle = o.colors.ink;
        }

        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (grainTile && o.grain > 0) {
        const pat = ctx.createPattern(grainTile, 'repeat');
        if (pat) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, o.grain)) * 0.09;
          ctx.fillStyle = pat;
          ctx.fillRect(0, 0, w, h);
          ctx.restore();
        }
      }

      if (visible && (moving || px > -1000)) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(draw);
    };

    const onPointerMove = (e) => {
      if (!opts.current.interactive || reduced) return;
      const rect = root.getBoundingClientRect();
      px = e.clientX - rect.left;
      py = e.clientY - rect.top;
      wake();
    };

    const onPointerLeave = () => {
      px = -1e5;
      py = -1e5;
      wake();
    };

    const onClick = (e) => {
      if (!opts.current.interactive || reduced) return;
      if (e.target.closest('a, button')) return;
      const rect = root.getBoundingClientRect();
      ring = { x: e.clientX - rect.left, y: e.clientY - rect.top, t: 0 };
      wake();
    };

    layout();
    draw();

    const ro = new ResizeObserver(() => {
      layout();
      draw();
      wake();
    });
    ro.observe(root);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) wake();
      },
      { rootMargin: '120px' }
    );
    io.observe(root);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        layout();
        draw();
      });
    }

    root.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerleave', onPointerLeave, { passive: true });
    root.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerleave', onPointerLeave);
      root.removeEventListener('click', onClick);
    };
  }, [key]);

  const toTop = () => {
    if (typeof window === 'undefined') return;
    if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
      window.__lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={rootRef}
      className={`hwf-root ${className}`.trim()}
      style={{
        height,
        '--hwf-bg': colors.background,
        '--hwf-ink': colors.ink,
        '--hwf-mono': monoFamily,
      }}
      aria-label="Site footer"
    >
      <style>{HWF_CSS}</style>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="hwf-sr">{wordmark}</span>

      <div className="hwf-top">
        <div className="hwf-brand">
          <strong>{label}</strong>
          <span>{meta}</span>
        </div>
        {columns.map((col) => (
          <nav className="hwf-col" key={col.title} aria-label={col.title}>
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((link) => {
                const isExternal = link.href?.startsWith('http');
                return (
                  <li key={link.label}>
                    {link.href ? (
                      <a
                        href={link.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <span>{link.label}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>

      <div className="hwf-rule">
        <span className="hwf-hint">Move across the dots · click for a ripple</span>
        {backToTop && (
          <button type="button" className="hwf-up" onClick={toTop}>
            Back to top ↑
          </button>
        )}
      </div>
    </footer>
  );
}
