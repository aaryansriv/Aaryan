'use client';

import { useEffect, useRef, useState } from 'react';
import { brandsData } from '../data/brandsData';
import CardDeal from './CardDeal';

// Map brandsData IDs to caseStudyData indices
const CASE_STUDY_INDEX = {
  mentara: 0,
  invu: 1,
  deepija: 2,
  enersight: 3,
  friendfrenzy: 5,
  lobby1026: 6,
};

const PREVIEW_PROJECTS = brandsData.filter((item) => Boolean(item.previewImage));

export default function BrandsSection({ onOpenCaseStudy }) {
  const [hoveredPreviewId, setHoveredPreviewId] = useState(null);
  const sectionRef = useRef(null);
  const previewRef = useRef(null);
  const stateRef = useRef({
    activeId: null,
    side: 'left',
    tx: 0,
    ty: 0,
    x: 0,
    y: 0,
    alpha: 0,
    rot: 0,
    snapNext: true,
    raf: 0,
    then: 0,
  });

  useEffect(() => {
    const sec = sectionRef.current;
    const prevEl = previewRef.current;
    if (!sec || !prevEl) return;

    const coarse =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: none)').matches;
    if (coarse) return;

    const s = stateRef.current;

    const frame = (now) => {
      s.raf = 0;
      const dt = s.then ? Math.min(0.05, (now - s.then) / 1000) : 0.016;
      s.then = now;

      const panel = prevEl.parentElement;
      const panelW = panel?.clientWidth || window.innerWidth;
      const panelH = panel?.clientHeight || window.innerHeight;
      const w = prevEl.offsetWidth || 320;
      const h = prevEl.offsetHeight || 200;

      const offset = 26;
      const rawX = s.side === 'right' ? s.tx + offset : s.tx - w - offset;
      const goalX = Math.max(16, Math.min(panelW - w - 16, rawX));
      const goalY = Math.max(
        16,
        Math.min(panelH - h - 16, s.ty - h * 0.5)
      );

      if (s.snapNext && s.activeId) {
        s.x = goalX;
        s.y = goalY;
        s.rot = 0;
        s.snapNext = false;
      }

      const kPos = 1 - Math.exp(-dt * 12);
      const kAlpha = 1 - Math.exp(-dt * 14);
      const nextX = s.x + (goalX - s.x) * kPos;
      const nextY = s.y + (goalY - s.y) * kPos;
      const targetRot = Math.max(-6, Math.min(6, (goalX - s.x) * 0.04));
      s.rot += (targetRot - s.rot) * kPos;
      s.x = nextX;
      s.y = nextY;

      const goalAlpha = s.activeId ? 1 : 0;
      s.alpha += (goalAlpha - s.alpha) * kAlpha;
      const scale = 0.9 + 0.1 * s.alpha;

      prevEl.style.opacity = s.alpha.toFixed(3);
      prevEl.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(
        1
      )}px, 0) scale(${scale.toFixed(3)}) rotate(${s.rot.toFixed(2)}deg)`;

      const moving =
        Math.abs(goalAlpha - s.alpha) > 0.005 ||
        Math.abs(goalX - s.x) > 0.35 ||
        Math.abs(goalY - s.y) > 0.35 ||
        Math.abs(s.rot) > 0.05;

      if (moving) {
        s.raf = requestAnimationFrame(frame);
      } else if (!s.activeId) {
        s.snapNext = true;
      }
    };

    const wake = () => {
      if (!s.raf) {
        s.then = performance.now();
        s.raf = requestAnimationFrame(frame);
      }
    };
    stateRef.current.wake = wake;

    const updateTargetFromEvent = (e) => {
      const panel = prevEl.parentElement;
      if (!panel) return;
      const rect = panel.getBoundingClientRect();
      s.tx = e.clientX - rect.left;
      s.ty = e.clientY - rect.top;
    };

    const onPointerMove = (e) => {
      if (!s.activeId) return;
      updateTargetFromEvent(e);
      wake();
    };

    sec.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(s.raf);
      sec.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  const handleCardHover = (item, isEntering, e) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(hover: none)').matches
    ) {
      return;
    }

    const s = stateRef.current;
    if (isEntering && item.previewImage) {
      if (e && previewRef.current?.parentElement) {
        const rect = previewRef.current.parentElement.getBoundingClientRect();
        s.tx = e.clientX - rect.left;
        s.ty = e.clientY - rect.top;
      }
      if (!s.activeId && s.alpha < 0.08) s.snapNext = true;
      s.activeId = item.id;
      s.side = item.id === 'invu' || item.id === 'lobby1026' ? 'right' : 'left';
      if (previewRef.current) {
        previewRef.current.style.transformOrigin =
          s.side === 'right' ? 'left center' : 'right center';
      }
      setHoveredPreviewId(item.id);
      s.wake?.();
    } else if (!isEntering && s.activeId === item.id) {
      s.activeId = null;
      setHoveredPreviewId(null);
      s.wake?.();
    }
  };

  const cards = brandsData.map((item) => {
    const csIdx = CASE_STUDY_INDEX[item.id];
    return {
      label: `${item.title} (${item.tagText}) — ${item.desc}`,
      onHover: item.previewImage
        ? (entering, e) => handleCardHover(item, entering, e)
        : undefined,
      onClick:
        onOpenCaseStudy && csIdx !== undefined
          ? () => {
            handleCardHover(item, false);
            onOpenCaseStudy(csIdx);
          }
          : undefined,
      content: (
        <article className="cd-brand-card">
          <div className="cd-bc-top">
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cd-bc-url cd-bc-url-link"
                onClick={(e) => e.stopPropagation()}
              >
                {item.urlLabel}
              </a>
            ) : (
              <span className="cd-bc-url">{item.urlLabel}</span>
            )}
            <span className="cd-bc-tag">{item.tagText}</span>
          </div>

          <div className="cd-bc-main">
            <h3 className="cd-bc-title">{item.title}</h3>
            <p className="cd-bc-desc">{item.desc}</p>
          </div>

          <div className="cd-bc-preview">
            {item.type === 'specs' && (
              <div className="cd-bc-specs">
                {item.specs.map((spec, sIdx) => (
                  <div key={sIdx} className="cd-spec-row">
                    <span className="cd-spec-label">{spec.label}</span>
                    <span className="cd-spec-val">{spec.value}</span>
                  </div>
                ))}
              </div>
            )}

            {item.type === 'waveform' && (
              <div className="cd-bc-wave-wrap">
                <div className="cd-bc-wave" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                {item.stackLine && (
                  <span className="cd-bc-stackline">{item.stackLine}</span>
                )}
              </div>
            )}

            {item.type === 'chart' && (
              <div className="cd-bc-chart-wrap">
                <div className="cd-bc-bars" aria-hidden="true">
                  {item.bars.map((h, bIdx) => (
                    <div key={bIdx} style={{ height: h }} />
                  ))}
                </div>
                {item.stackLine && (
                  <span className="cd-bc-stackline">{item.stackLine}</span>
                )}
              </div>
            )}

            {item.type === 'pipeline' && (
              <div className="cd-bc-pipe">
                {item.steps.map((step, sIdx) => (
                  <span key={sIdx}>
                    {sIdx > 0 && ' → '}
                    {step}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="cd-bc-foot">
            <span className="cd-bc-badge">{item.badgeText}</span>
            <span className="cd-bc-cta">{item.ctaText}</span>
          </div>
        </article>
      ),
    };
  });

  return (
    <section className="brands-deal-wrap" id="brands" ref={sectionRef}>
      <CardDeal
        cards={cards}
        columns={3}
        aspect={0.66}
        radius={20}
        length={3.0}
        tint="#0a43ff"
        tintInk="#ffffff"
        curl={100}
        headroom={0.265}
        footroom={0.08}
      >
        <div className="cd-head-overlay">
          <div className="wrap">
            <div className="sec-head" style={{ textAlign: 'center', justifyItems: 'center' }}>
              <p className="kicker">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                Shipped Interfaces
              </p>
              <h2>Brands, web apps &amp; autonomous agents.</h2>
              <p className="cd-head-sub">Hover over a project to preview it, or click to read the case study.</p>
            </div>
          </div>
        </div>

        <div
          ref={previewRef}
          className="cd-hover-preview"
          aria-hidden="true"
        >
          {PREVIEW_PROJECTS.map((item) => (
            <img
              key={item.id}
              src={item.previewImage}
              alt={`${item.title} preview`}
              loading="eager"
              decoding="async"
              className={`cd-hover-preview-img ${hoveredPreviewId === item.id ? 'is-active' : ''
                }`}
            />
          ))}
        </div>
      </CardDeal>
    </section>
  );
}
