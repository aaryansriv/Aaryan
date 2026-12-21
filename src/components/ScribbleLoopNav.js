'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

export const ADVANCED_DEFAULTS = {
  hover: 50,
  grain: 0,
  vignette: 0,
  rowY: 50,
  loopPadX: 100,
  loopHeight: 230,
  loopOffsetY: 0,
  startAngle: 240,
  sweep: 310,
  spiral: 4,
  leadIn: 90,
  curl: 68,
  topFlatten: 8,
  bottomBulge: 6,
  tilt: -2,
  seed: 7,
  detail: 110,
  connectorSag: 12,
  moveMs: 780,
  skipExtra: 26,
  drawMs: 560,
  demoFirstMs: 1400,
  demoEveryMs: 2400,
  demoHideMs: 900,
  leanPx: 5,
  pressSquash: 6,
  strokeOpacity: 100,
  glow: 0,
  textOpacity: 82,
};

const DEFAULT_ITEMS = ['Home', 'Journey', 'Projects', 'About', 'Contact'];
const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? v : d);

function itemList(v) {
  if (!Array.isArray(v)) return DEFAULT_ITEMS;
  const out = v
    .map((s) => (typeof s === 'string' ? s : String(s ?? '')))
    .filter((s) => s.length > 0);
  return out.length ? out.slice(0, 8) : DEFAULT_ITEMS;
}

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function norm(x, y) {
  const l = Math.hypot(x, y) || 1;
  return { x: x / l, y: y / l };
}

function quad(a, c, b, steps) {
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    out.push({
      x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
      y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
    });
  }
  return out;
}

function cubic(a, b, c, d, steps) {
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    const w0 = u * u * u;
    const w1 = 3 * u * u * t;
    const w2 = 3 * u * t * t;
    const w3 = t * t * t;
    out.push({
      x: w0 * a.x + w1 * b.x + w2 * c.x + w3 * d.x,
      y: w0 * a.y + w1 * b.y + w2 * c.y + w3 * d.y,
    });
  }
  return out;
}

function buildChain(boxes, f, wob, adv) {
  const loops = [];
  const loopPts = [];
  const starts = [];
  const startDirs = [];
  const ends = [];
  const endDirs = [];
  const detail = Math.max(24, Math.round(adv.detail));

  boxes.forEach((b, i) => {
    const rnd = rng(Math.round(adv.seed) * 977 + i * 131 + 1);
    const p1 = rnd() * TAU;
    const p2 = rnd() * TAU;
    const tj = rnd() - 0.5;
    const cx = b.x + b.w / 2;
    const cy = b.y + b.h / 2 + (f * adv.loopOffsetY) / 100;
    const rx = b.w / 2 + (f * adv.loopPadX) / 100;
    const ry = (f * adv.loopHeight) / 200;
    const th0 = adv.startAngle * DEG;
    const th1 = th0 + Math.max(90, adv.sweep) * DEG;
    const tiltR = (adv.tilt + tj * 4 * wob) * DEG;
    const ct = Math.cos(tiltR);
    const st = Math.sin(tiltR);

    const at = (th, t) => {
      const r =
        1 +
        wob *
          (0.035 * Math.sin(2 * th + p1) + 0.022 * Math.sin(3 * th + p2)) +
        (adv.spiral / 100) * (t - 0.5);
      const s = Math.sin(th);
      const c = Math.cos(th);
      const dx = rx * r * c;
      let dy = ry * r * s;
      if (s < 0) dy *= 1 - (adv.topFlatten / 100) * -s;
      if (s > 0 && c > 0) {
        dy += ry * (adv.bottomBulge / 100) * 2.6 * s * c * c;
      }
      return { x: cx + dx * ct - dy * st, y: cy + dx * st + dy * ct };
    };

    const J = at(th0, 0);
    const J2 = at(th0 + 0.01, 0);
    const T0 = norm(J2.x - J.x, J2.y - J.y);
    const li = (f * adv.leadIn) / 100;
    const L0 = { x: J.x - 0.6 * li, y: J.y + 0.8 * li };
    const C0 = { x: J.x - T0.x * li * 0.45, y: J.y - T0.y * li * 0.45 };
    const lead = quad(L0, C0, J, 10);

    const body = [];
    for (let k = 1; k <= detail; k++) {
      const t = k / detail;
      body.push(at(th0 + (th1 - th0) * t, t));
    }

    const E = at(th1, 1);
    const E0 = at(th1 - 0.01, 1);
    const T1 = norm(E.x - E0.x, E.y - E0.y);
    const cl = (f * adv.curl) / 100;
    const C2 = { x: E.x + T1.x * cl * 0.45, y: E.y + T1.y * cl * 0.45 };
    const TE = { x: E.x + cl * 0.95, y: E.y - cl * 0.45 };
    const curlPts = quad(E, C2, TE, 8).slice(1);

    loops.push({ cx, cy, rx, ry });
    loopPts.push([...lead, ...body, ...curlPts]);
    starts.push(L0);
    startDirs.push(norm(C0.x - L0.x, C0.y - L0.y));
    ends.push(TE);
    endDirs.push(norm(TE.x - C2.x, TE.y - C2.y));
  });

  const segs = [];
  const sag = (f * adv.connectorSag) / 100;
  for (let i = 0; i < boxes.length; i++) {
    segs.push(loopPts[i]);
    if (i < boxes.length - 1) {
      const A = ends[i];
      const B = starts[i + 1];
      const D = Math.hypot(B.x - A.x, B.y - A.y);
      const c1 = {
        x: A.x + endDirs[i].x * D * 0.35,
        y: A.y + endDirs[i].y * D * 0.35 + sag,
      };
      const c2 = {
        x: B.x - startDirs[i + 1].x * D * 0.1,
        y: B.y - startDirs[i + 1].y * D * 0.1 + sag,
      };
      segs.push(cubic(A, c1, c2, B, 26));
    }
  }

  const all = [];
  const startIdx = [];
  for (const s of segs) {
    if (all.length === 0) {
      startIdx.push(0);
      all.push(...s);
    } else {
      startIdx.push(all.length - 1);
      for (let k = 1; k < s.length; k++) all.push(s[k]);
    }
  }
  startIdx.push(all.length - 1);

  const xs = new Float32Array(all.length);
  const ys = new Float32Array(all.length);
  const cum = new Float32Array(all.length);
  for (let i = 0; i < all.length; i++) {
    xs[i] = all[i].x;
    ys[i] = all[i].y;
    cum[i] =
      i === 0
        ? 0
        : cum[i - 1] + Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]);
  }
  const bounds = startIdx.map((k) => cum[k]);
  return { xs, ys, cum, bounds, loops };
}

function search(cum, s) {
  let lo = 0;
  let hi = cum.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (cum[mid] <= s) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

function pointAt(ch, s) {
  const n = ch.cum.length;
  const i = search(ch.cum, s);
  if (i >= n - 1) return { x: ch.xs[n - 1], y: ch.ys[n - 1] };
  const span = ch.cum[i + 1] - ch.cum[i] || 1;
  const t = clamp((s - ch.cum[i]) / span, 0, 1);
  return {
    x: ch.xs[i] + (ch.xs[i + 1] - ch.xs[i]) * t,
    y: ch.ys[i] + (ch.ys[i + 1] - ch.ys[i]) * t,
  };
}

function uToS(ch, u) {
  const last = ch.bounds.length - 1;
  const uu = clamp(u, 0, last);
  const m = Math.min(Math.floor(uu), last - 1);
  const fr = uu - m;
  return ch.bounds[m] + fr * (ch.bounds[m + 1] - ch.bounds[m]);
}

function sToU(ch, s) {
  const b = ch.bounds;
  if (s <= b[0]) return 0;
  for (let m = 0; m < b.length - 1; m++) {
    if (s < b[m + 1]) return m + (s - b[m]) / (b[m + 1] - b[m] || 1);
  }
  return b.length - 1;
}

const fix = (v) => v.toFixed(2);

function tracePath(ch, a, b) {
  const total = ch.cum[ch.cum.length - 1];
  const lo = clamp(a, 0, total);
  const hi = clamp(b, 0, total);
  const p0 = pointAt(ch, lo);
  const p1 = pointAt(ch, hi);
  let d = `M${fix(p0.x)} ${fix(p0.y)}`;
  let j = search(ch.cum, lo) + 1;
  while (j < ch.cum.length && ch.cum[j] < hi) {
    const inside = j + 1 < ch.cum.length && ch.cum[j + 1] < hi;
    const nx = inside ? ch.xs[j + 1] : p1.x;
    const ny = inside ? ch.ys[j + 1] : p1.y;
    d += `Q${fix(ch.xs[j])} ${fix(ch.ys[j])} ${fix((ch.xs[j] + nx) / 2)} ${fix((ch.ys[j] + ny) / 2)}`;
    j++;
  }
  return `${d}L${fix(p1.x)} ${fix(p1.y)}`;
}

function makeEnd() {
  return { fromU: 0, toU: 0, t0: 0, dur: 0, v0: 0 };
}

function endS(ch, e, t) {
  const to = uToS(ch, e.toU);
  if (e.dur <= 0 || t >= e.t0 + e.dur) return to;
  const from = uToS(ch, e.fromU);
  if (t <= e.t0) return from;
  const s = (t - e.t0) / e.dur;
  const s2 = s * s;
  const s3 = s2 * s;
  return (
    from * (2 * s3 - 3 * s2 + 1) +
    to * (-2 * s3 + 3 * s2) +
    e.v0 * e.dur * (s3 - 2 * s2 + s)
  );
}

function themed(value, darkDefault, fallback) {
  return !value || value.toUpperCase() === darkDefault ? fallback : value;
}

export default function ScribbleLoopNav(props) {
  const {
    theme = 'dark',
    strokeColor = '#EEC12A',
    font,
    items = DEFAULT_ITEMS,
    hrefs,
    active = 1,
    size = 14,
    gap = 34,
    strokeWidth = 2.6,
    speed = 50,
    stretch = 35,
    wobble = 45,
    leave = 'return',
    demo = false,
    style,
    className = '',
    onSelect,
  } = props;

  const light = theme === 'light';
  const background = themed(
    props.background,
    '#000000',
    light ? '#FFFFFF' : '#000000'
  );
  const textColor = themed(
    props.textColor,
    '#F2F2F2',
    light ? '#141413' : '#F2F2F2'
  );
  const activeTextColor = props.activeTextColor || textColor;

  const adv = useMemo(
    () => ({
      ...ADVANCED_DEFAULTS,
      ...(props.advanced ?? {}),
    }),
    [props.advanced]
  );

  const glow = clamp(num(adv.glow, 0), 0, 100);
  const list = itemList(items);

  const propsRef = useRef(null);
  propsRef.current = {
    ...props,
    advanced: adv,
    background,
    textColor,
    strokeColor,
    items: list,
    active,
    size,
    gap,
    strokeWidth,
    speed,
    stretch,
    wobble,
    leave,
    demo,
    onSelect,
  };

  const rootRef = useRef(null);
  const pathRef = useRef(null);
  const rowRef = useRef(null);
  const hitRef = useRef(null);
  const labelRefs = useRef([]);
  const wakeRef = useRef(null);
  const measureRef = useRef(null);
  const [grainUrl, setGrainUrl] = useState('');
  const [hoveredIdx, setHoveredIdx] = useState(-1);

  labelRefs.current.length = list.length;

  useEffect(() => {
    if (adv.grain <= 0) return;
    try {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const g = c.getContext('2d');
      if (!g) return;
      const img = g.createImageData(128, 128);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = Math.random() * 255;
        d[i] = d[i + 1] = d[i + 2] = v;
        d[i + 3] = 255;
      }
      g.putImageData(img, 0, 0);
      setGrainUrl(c.toDataURL());
    } catch {
      // ignore canvas errors
    }
  }, [adv.grain]);

  useEffect(() => {
    const root = rootRef.current;
    const path = pathRef.current;
    const row = rowRef.current;
    const hit = hitRef.current;
    if (!root || !path || !row || !hit) return;

    const mq =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    const ptr = { x: 0, y: 0, inside: false, down: false };
    let hovered = -1;
    let chosen = -1;

    let chain = null;
    let dirtyMeasure = true;
    let clock = 0;
    let last = -1;
    let raf = 0;
    let visible = true;
    let demoTimer = 0;

    const head = makeEnd();
    const tail = makeEnd();
    let target = -1;
    let hidden = false;
    let wasIn = false;
    let prevAct = -1;
    let demoDir = -1;
    let nextDemo = -1;
    let curMove = 780;
    let curDraw = 560;
    let curSkip = 26;
    let curStretch = 0.35;
    let over = 0;
    let press = 0;
    let leanX = 0;
    let leanY = 0;
    let lastCursor = '';
    let drawnChain = null;
    let drawnLo = -1;
    let drawnHi = -1;
    let drawnPose = '';

    const setEnd = (e, u) => {
      e.fromU = u;
      e.toU = u;
      e.dur = 0;
      e.v0 = 0;
      e.t0 = clock;
    };

    const aim = (e, u, dur, delay) => {
      if (!chain) return;
      const ch = chain;
      const cur = endS(ch, e, clock);
      const v = (cur - endS(ch, e, clock - 8)) / 8;
      e.fromU = sToU(ch, cur);
      e.toU = u;
      e.dur = Math.max(0, dur);
      e.v0 = e.dur > 0 ? v : 0;
      e.t0 = clock + (Math.abs(v) > 0.001 ? 0 : delay);
      if (e.dur <= 0) e.fromU = u;
    };

    const go = (k) => {
      if (!chain) return;
      if (hidden) {
        setEnd(tail, 2 * k);
        setEnd(head, 2 * k);
        aim(head, 2 * k + 1, curDraw, 0);
        hidden = false;
        target = k;
        return;
      }
      if (k === target) return;
      const steps = Math.max(1, Math.abs(k - target));
      const D = curMove * (1 + (curSkip / 100) * (steps - 1));
      const lag = D * curStretch;
      const curU = sToU(chain, endS(chain, tail, clock));
      if (2 * k > curU) {
        aim(head, 2 * k + 1, D, 0);
        aim(tail, 2 * k, D, lag);
      } else {
        aim(tail, 2 * k, D, 0);
        aim(head, 2 * k + 1, D, lag);
      }
      target = k;
    };

    const hide = () => {
      if (hidden) return;
      hidden = true;
      aim(tail, head.toU, curDraw, 0);
    };

    const measure = () => {
      dirtyMeasure = false;
      const p = propsRef.current;
      const a = p.advanced;
      const names = p.items;
      const n = names.length;
      const rootRect = root.getBoundingClientRect();
      const boxes = [];
      for (let i = 0; i < n; i++) {
        const el = labelRefs.current[i];
        if (!el) break;
        const r = el.getBoundingClientRect();
        boxes.push({
          x: r.left - rootRect.left,
          y: r.top - rootRect.top,
          w: r.width,
          h: r.height,
        });
      }
      if (boxes.length !== n || n === 0) return;
      const f = Math.max(4, num(p.size, 14));
      const wob = clamp(num(p.wobble, 45), 0, 100) / 50;
      chain = buildChain(boxes, f, wob, a);
    };

    const scheduleDemo = (ms) => {
      clearTimeout(demoTimer);
      if (ms > 0) {
        demoTimer = window.setTimeout(() => wake(), ms);
      }
    };

    const wake = () => {
      if (!visible || raf) return;
      last = -1;
      raf = requestAnimationFrame(frame);
    };

    wakeRef.current = wake;
    measureRef.current = () => {
      dirtyMeasure = true;
      wake();
    };

    const onMove = (e) => {
      const b = hit.getBoundingClientRect();
      ptr.x = e.clientX - b.left;
      ptr.y = e.clientY - b.top;
      ptr.inside = true;
      wake();
    };

    const onLeave = () => {
      ptr.inside = false;
      ptr.down = false;
      if (hovered !== -1) {
        hovered = -1;
        setHoveredIdx(-1);
      }
      wake();
    };

    const onDown = (e) => {
      onMove(e);
      ptr.down = true;
      if (hovered >= 0) {
        chosen = hovered;
        const names = propsRef.current.items;
        propsRef.current.onSelect?.(hovered, names[hovered] ?? '');
      }
      wake();
    };

    const onUp = () => {
      if (ptr.down) {
        ptr.down = false;
        wake();
      }
    };

    hit.addEventListener('pointermove', onMove);
    hit.addEventListener('pointerenter', onMove);
    hit.addEventListener('pointerleave', onLeave);
    hit.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    const frame = (t) => {
      raf = 0;
      if (!visible) return;

      if (dirtyMeasure || !chain) measure();
      const ch = chain;
      if (!ch) return;

      const p = propsRef.current;
      const a = p.advanced;
      const dt = last < 0 ? 0.016 : Math.min((t - last) / 1000, 1 / 20);
      last = t;
      const spd = clamp(num(p.speed, 50), 0, 100) / 50;
      clock += dt * 1000 * spd;
      const reduce = !!(mq && mq.matches);
      const hk = clamp(num(a.hover, 50), 0, 100) / 50;
      const n = p.items.length;

      curMove = reduce ? 0 : Math.max(0, num(a.moveMs, 780));
      curDraw = reduce ? 0 : Math.max(0, num(a.drawMs, 560));
      curSkip = Math.max(0, num(a.skipExtra, 26));
      curStretch = clamp(num(p.stretch, 35), 0, 100) / 100;
      const demoFirst = Math.max(0, num(a.demoFirstMs, 1400));
      const demoEvery = Math.max(200, num(a.demoEveryMs, 2400));
      const demoHide = Math.max(0, num(a.demoHideMs, 900));

      const act = clamp(Math.round(num(p.active, 1)) - 1, 0, n - 1);
      if (target < 0 || target >= n) {
        target = act;
        hidden = false;
        setEnd(tail, 2 * act);
        setEnd(head, 2 * act + 1);
        demoDir = act > 0 ? -1 : 1;
        nextDemo = clock + demoFirst;
        prevAct = act;
      }
      if (prevAct !== act) {
        prevAct = act;
        chosen = act;
        if (!ptr.inside) {
          go(act);
          demoDir = act > 0 ? -1 : 1;
          nextDemo = clock + demoEvery;
        }
      }

      let nextHovered = -1;
      if (ptr.inside) {
        const gp = Math.max(0, num(p.gap, 34));
        let best = Infinity;
        ch.loops.forEach((L, i) => {
          if (Math.abs(ptr.y - L.cy) > Math.max(L.ry * 1.6, 26)) return;
          const dx = Math.abs(ptr.x - L.cx);
          if (dx <= L.rx + gp / 2 + 6 && dx < best) {
            best = dx;
            nextHovered = i;
          }
        });
      }
      if (nextHovered !== hovered) {
        hovered = nextHovered;
        setHoveredIdx(nextHovered);
      }

      const cursor = hovered >= 0 ? 'pointer' : 'default';
      if (cursor !== lastCursor) {
        hit.style.cursor = cursor;
        lastCursor = cursor;
      }
      if (hovered >= 0 && (hidden || hovered !== target)) go(hovered);

      if (ptr.inside) {
        wasIn = true;
        nextDemo = clock + demoEvery;
      } else if (wasIn) {
        wasIn = false;
        if (p.leave === 'return') go(chosen >= 0 ? clamp(chosen, 0, n - 1) : act);
        else if (p.leave === 'hide') hide();
        nextDemo = clock + demoEvery;
      }

      if (p.demo && !reduce && !ptr.inside && clock >= nextDemo) {
        if (hidden) {
          demoDir = act > 0 ? -1 : 1;
          go(act);
          nextDemo = clock + demoFirst;
        } else {
          const i = target + demoDir;
          if (n > 1 && i >= 0 && i < n) {
            go(i);
            nextDemo = clock + demoEvery;
          } else {
            hide();
            nextDemo = clock + curDraw + demoHide;
          }
        }
      }

      const kk = 1 - Math.exp(-dt * 10);
      over += ((ptr.inside ? 1 : 0) - over) * kk;
      press += ((ptr.down ? 1 : 0) - press) * (1 - Math.exp(-dt * 16));
      const L = ch.loops[clamp(target, 0, n - 1)];
      const lp = Math.max(0, num(a.leanPx, 5)) * hk * over;
      const tx = ptr.inside
        ? clamp((ptr.x - L.cx) / Math.max(1, L.rx * 2), -1, 1) * lp
        : 0;
      const ty = ptr.inside
        ? clamp((ptr.y - L.cy) / Math.max(1, L.ry * 2), -1, 1) * lp * 0.55
        : 0;
      leanX += (tx - leanX) * kk;
      leanY += (ty - leanY) * kk;
      const sq = press * (clamp(num(a.pressSquash, 6), 0, 100) / 100) * hk;

      const sT = endS(ch, tail, clock);
      const sH = endS(ch, head, clock);
      const lo = Math.min(sT, sH);
      const hi = Math.max(sT, sH);
      if (ch !== drawnChain || Math.abs(lo - drawnLo) > 0.05 || Math.abs(hi - drawnHi) > 0.05) {
        path.setAttribute('d', hi - lo > 0.5 ? tracePath(ch, lo, hi) : '');
        drawnChain = ch;
        drawnLo = lo;
        drawnHi = hi;
      }
      const pose =
        sq > 0.0005
          ? `translate(${fix(leanX + L.cx)} ${fix(leanY + L.cy)}) scale(${(1 + sq * 0.5).toFixed(4)} ${(1 - sq).toFixed(4)}) translate(${fix(-L.cx)} ${fix(-L.cy)})`
          : `translate(${fix(leanX)} ${fix(leanY)})`;
      if (pose !== drawnPose) {
        path.setAttribute('transform', pose);
        drawnPose = pose;
      }

      const headMoving = head.dur > 0 && clock < head.t0 + head.dur;
      const tailMoving = tail.dur > 0 && clock < tail.t0 + tail.dur;
      const springMoving =
        Math.abs((ptr.inside ? 1 : 0) - over) > 0.002 ||
        Math.abs((ptr.down ? 1 : 0) - press) > 0.002 ||
        Math.abs(tx - leanX) > 0.02 ||
        Math.abs(ty - leanY) > 0.02;

      if (headMoving || tailMoving || springMoving || ptr.inside) {
        raf = requestAnimationFrame(frame);
      } else if (p.demo && !reduce) {
        scheduleDemo(Math.max(40, (nextDemo - clock) / Math.max(0.1, spd)));
      }
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(root);

    const ro = new ResizeObserver(() => {
      dirtyMeasure = true;
      wake();
    });
    ro.observe(root);
    ro.observe(row);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        dirtyMeasure = true;
        wake();
      });
    }

    wake();

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(demoTimer);
      io.disconnect();
      ro.disconnect();
      hit.removeEventListener('pointermove', onMove);
      hit.removeEventListener('pointerenter', onMove);
      hit.removeEventListener('pointerleave', onLeave);
      hit.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, []);

  useEffect(() => {
    measureRef.current?.();
  }, [list.join('|'), size, gap, wobble, adv]);

  useEffect(() => {
    wakeRef.current?.();
  }, [active, theme, strokeColor, demo, leave]);

  const fontCss = {};
  if (font && typeof font === 'object') {
    if (font.fontFamily) fontCss.fontFamily = font.fontFamily;
    if (font.fontWeight) fontCss.fontWeight = font.fontWeight;
    if (font.fontStyle) fontCss.fontStyle = font.fontStyle;
    if (font.letterSpacing !== undefined) fontCss.letterSpacing = font.letterSpacing;
    if (font.lineHeight !== undefined) fontCss.lineHeight = font.lineHeight;
  }

  const resolvedActive = clamp(Math.round(num(active, 1)) - 1, 0, list.length - 1);
  const highlightedIdx = hoveredIdx >= 0 ? hoveredIdx : resolvedActive;

  return (
    <div
      ref={rootRef}
      className={`scribble-nav-root ${className}`}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        height: '100%',
        background,
        isolation: 'isolate',
        ...style,
      }}
    >
      <div
        ref={rowRef}
        className="scribble-nav-row"
        style={{
          position: 'relative',
          top: `${adv.rowY - 50}%`,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap,
          paddingInline: Math.max(16, Math.round(size * 1.25)),
          whiteSpace: 'nowrap',
          userSelect: 'none',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        {list.map((label, i) => {
          const isLit = i === highlightedIdx;
          const Tag = hrefs?.[i] ? 'a' : 'span';
          return (
            <Tag
              key={i}
              href={hrefs?.[i]}
              tabIndex={hrefs?.[i] ? 0 : undefined}
              aria-current={i === resolvedActive ? 'page' : undefined}
              onClick={(e) => {
                if (hrefs?.[i]) e.preventDefault();
                onSelect?.(i, label);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect?.(i, label);
                }
              }}
              ref={(el) => {
                labelRefs.current[i] = el;
              }}
              className={`scribble-nav-item ${isLit ? 'is-lit' : ''}`}
              style={{
                display: 'block',
                fontFamily: 'var(--sans), Inter, system-ui, -apple-system, sans-serif',
                fontWeight: 500,
                letterSpacing: '-0.015em',
                lineHeight: 1.2,
                textDecoration: 'none',
                pointerEvents: 'none',
                transition: 'color 200ms ease, opacity 200ms ease',
                ...fontCss,
                fontSize: size,
                color: isLit ? activeTextColor : textColor,
                opacity: isLit ? 1 : clamp(adv.textOpacity, 0, 100) / 100,
              }}
            >
              {label}
            </Tag>
          );
        })}
      </div>

      <svg
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          overflow: 'visible',
          display: 'block',
          pointerEvents: 'none',
          zIndex: 1,
          filter:
            glow > 0
              ? `drop-shadow(0 0 ${glow * 0.14}px ${strokeColor})`
              : undefined,
        }}
      >
        <path
          ref={pathRef}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            stroke: strokeColor,
            strokeWidth: Math.max(0.5, num(strokeWidth, 2.6)),
            strokeOpacity: clamp(num(adv.strokeOpacity, 100), 0, 100) / 100,
          }}
        />
      </svg>

      {adv.grain > 0 && grainUrl ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${grainUrl})`,
            backgroundSize: '128px 128px',
            opacity: (clamp(adv.grain, 0, 100) / 100) * 0.35,
            mixBlendMode: 'overlay',
            pointerEvents: 'none',
          }}
        />
      ) : null}

      {adv.vignette > 0 ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,${clamp(adv.vignette, 0, 100) / 100}) 100%)`,
            pointerEvents: 'none',
          }}
        />
      ) : null}

      <div
        ref={hitRef}
        style={{ position: 'absolute', inset: 0, zIndex: 3 }}
      />
    </div>
  );
}
