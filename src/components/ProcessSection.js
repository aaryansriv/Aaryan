'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const PROCESS_STEPS = [
  { isUp: false, left: '5%', top: '74%', dotColor: '#FFD23F', title: 'Understand the data', desc: 'SQL profiling, missing-value handling & outliers.' },
  { isUp: true, left: '22%', top: '18%', dotColor: '#2F7FD8', title: 'Architect the RAG', desc: 'Hybrid search & live Brave API augmentation.' },
  { isUp: false, left: '38%', top: '74%', dotColor: '#FF6B4A', title: 'Model & prompt chaining', desc: 'OpenRouter, LangGraph & few-shot workflows.' },
  { isUp: true, left: '53%', top: '18%', dotColor: '#9333EA', title: 'Sub-second latency', desc: 'Streaming tokens & Fluent Voice with Vapi.ai.' },
  { isUp: false, left: '68%', top: '74%', dotColor: '#4F9E4A', title: 'Validate & explain', desc: 'Isolation Forest & SHAP explainability.' },
  { isUp: true, left: '82%', top: '18%', dotColor: '#2F7FD8', title: 'CI/CD deployment', desc: 'Inngest async workers, Docker & Git pipelines.' },
  { isUp: false, left: '96%', top: '74%', dotColor: '#FF6B4A', title: 'Measure real impact', desc: '<500ms latency, +45% query resolution.' },
];

export default function ProcessSection() {
  const fillRef = useRef(null);
  const nodesRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const procFill = fillRef.current;
    if (!procFill) return;

    const pathLen = procFill.getTotalLength();
    procFill.style.strokeDasharray = `${pathLen}`;
    procFill.style.strokeDashoffset = `${pathLen}`;

    const st1 = gsap.to(procFill, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '.process',
        start: 'top 60%',
        end: 'bottom 70%',
        scrub: 0.3,
      },
    });

    const nodeTriggers = nodesRef.current.map((node, i) => {
      if (!node) return null;
      return ScrollTrigger.create({
        trigger: '.process',
        start: `${25 + i * 10}% 70%`,
        onEnter: () => node.classList.add('in'),
        onLeaveBack: () => node.classList.remove('in'),
      });
    }).filter(Boolean);

    return () => {
      st1.kill();
      nodeTriggers.forEach(t => t.kill());
    };
  }, []);

  return (
    <section className="process" id="process">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/></svg>
            How I work
          </p>
          <h2>I start with the data, then engineer the intelligence.</h2>
          <p>The architecture behind Mentara and Invu.ai, step by step. How I build fast, production-grade AI systems.</p>
        </div>

        <div className="proc-line" id="procLine">
          <svg viewBox="0 0 1100 400" preserveAspectRatio="none">
            <path className="ln-bg" d="M 40 320 C 140 320, 160 90, 240 90 S 320 320, 400 320 S 480 90, 560 90 S 640 320, 720 320 S 800 90, 880 90 S 960 320, 1040 320" strokeWidth="5" fill="none" strokeLinecap="round"/>
            <path className="ln-fill" id="procFill" ref={fillRef} d="M 40 320 C 140 320, 160 90, 240 90 S 320 320, 400 320 S 480 90, 560 90 S 640 320, 720 320 S 800 90, 880 90 S 960 320, 1040 320" stroke="var(--ink)" strokeWidth="5" fill="none" strokeLinecap="round"/>
          </svg>

          {PROCESS_STEPS.map((step, idx) => {
            const nodeClass = `pnode ${step.isUp ? 'up' : ''}`;
            return (
              <div
                key={idx}
                ref={el => (nodesRef.current[idx] = el)}
                className={nodeClass}
                style={{ left: step.left, top: step.top }}
                data-delay={idx}
              >
                {!step.isUp && <div className="dot" style={{ '--c': step.dotColor }}></div>}
                <b>{step.title}</b>
                <span>{step.desc}</span>
                {step.isUp && <div className="dot" style={{ '--c': step.dotColor }}></div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
