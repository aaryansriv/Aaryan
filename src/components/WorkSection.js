'use client';

import { workProjects } from '../data/workData';
import StepStack from './StepStack';

export default function WorkSection({ onOpenCaseStudy }) {
  const total = workProjects.length;

  const steps = workProjects.map((proj, idx) => ({
    label: `${proj.title} — ${proj.subtitle}. Click to open case study.`,
    onClick: () => onOpenCaseStudy(idx),
    content: (
      <article className="ss-work-card">
        <div className="ss-wc-top">
          <span className="ss-wc-num">
            0{idx + 1} / 0{total}
          </span>
          <span className="ss-wc-tag">{proj.tag}</span>
        </div>

        <div className="ss-wc-main">
          <h3 className="ss-wc-heading">{proj.title}</h3>
          <p className="ss-wc-role">{proj.subtitle}</p>
          <p className="ss-wc-summary">{proj.summary}</p>
        </div>

        <div className="ss-wc-kpis">
          {proj.kpis.map((kpi, kIdx) => (
            <div key={kIdx} className="ss-wc-kpi">
              <b>{kpi.v}</b>
              <span>{kpi.l}</span>
            </div>
          ))}
        </div>

        <div className="ss-wc-stack">
          {proj.stack.map((tech) => (
            <span key={tech} className="ss-wc-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="ss-wc-foot">
          <div className="ss-wc-progress" aria-hidden="true">
            <span style={{ width: `${((idx + 1) / total) * 100}%` }} />
          </div>
          <span className="ss-wc-cta">{proj.actionText}</span>
        </div>
      </article>
    ),
  }));

  return (
    <section className="work-stack-wrap" id="work">
      <div className="wrap work-intro-head">
        <div className="sec-head">
          <p className="kicker">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
            </svg>
            Selected work
          </p>
          <h2>Things I shipped that moved numbers.</h2>
          <p>
            Scroll to deal the deck. Click any card to inspect the full architecture &amp; case study.
          </p>
        </div>
      </div>

      <StepStack
        steps={steps}
        marquee="Things I shipped that moved numbers"
        length={3.8}
        aspect={1.2}
        radius={24}
        tint="#FBBF24"
        tintInk="#141414"
        curl={105}
        bounce={0.45}
      >
        <div className="ss-quick-pills">
          {workProjects.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              className="ss-qpill"
              onClick={() => onOpenCaseStudy(idx)}
            >
              {proj.tabLabel}
            </button>
          ))}
        </div>
      </StepStack>
    </section>
  );
}
