'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { workProjects } from '../data/workData';

export default function WorkSection({ onOpenCaseStudy }) {
  const trackRef = useRef(null);
  const cardsRef = useRef(null);
  const infoRef = useRef(null);
  const stageRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const boxTrack = trackRef.current;
    const workCards = cardsRef.current;
    const boxInfo = infoRef.current;
    const boxStage = stageRef.current;
    if (!boxTrack || !workCards) return;

    const cards = workCards.querySelectorAll('.wk');

    // Scroll-driven card fan out
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: boxTrack,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onEnter: () => boxStage && boxStage.classList.add('open'),
        onLeaveBack: () => boxStage && boxStage.classList.remove('open'),
      },
    });

    tl.fromTo(workCards, {
      rotateX: 35,
      rotateZ: -8,
      scale: 0.8,
      y: 120,
    }, {
      rotateX: 0,
      rotateZ: 0,
      scale: 1,
      y: 0,
      duration: 1,
      ease: 'none',
    });

    if (boxInfo) {
      tl.call(() => boxInfo.classList.add('in'), null, 0.4);
    }

    cards.forEach((card, i) => {
      tl.fromTo(card, {
        y: 60 + i * 20,
        opacity: 0.5,
        rotateZ: -5 + i * 3,
      }, {
        y: 0,
        opacity: 1,
        rotateZ: 0,
        duration: 0.6,
        ease: 'power2.out',
      }, 0.15 + i * 0.12);
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="sec-head">
          <p className="kicker">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/></svg>
            Selected work
          </p>
          <h2>Things I shipped that moved numbers.</h2>
          <p>Production AI engines, full-stack platforms, and data pipelines with measurable impact. Click any card to open the case study.</p>
        </div>
      </div>

      <div className="box-track" ref={trackRef}>
        <div className="box-stage" ref={stageRef}>
          {/* 3D Box Container */}
          <div className="box-fit" id="boxFit">
            {/* 3D Box Lid (lifts & disappears on scroll) */}
            <div className="box-lid" id="boxLid"></div>

            <div className="work-cards" id="workCards" ref={cardsRef}>
              {workProjects.map((proj, idx) => {
                const isFocused = activeTab === idx;
                const cardClass = `wk ${proj.theme === 'dark' ? 'dark' : proj.theme === 'light' ? 'light' : ''} ${isFocused ? 'focused' : ''}`;

                return (
                  <div
                    key={proj.id}
                    className={cardClass}
                    style={{ '--bg': proj.bg, '--glow': proj.glow, cursor: 'pointer' }}
                    data-idx={idx}
                    onClick={() => onOpenCaseStudy(idx)}
                    title={`View ${proj.title} case study`}
                  >
                    <div className="wk-top">
                      <span className="wk-tag">{proj.tag}</span>
                    </div>

                    <div>
                      {proj.statBig && <div className="wk-big">{proj.statBig}</div>}
                      {proj.midTitle && <div className="wk-mid">{proj.midTitle}</div>}
                      {proj.handTitle && <div className="wk-hand">{proj.handTitle}</div>}
                      <div className="wk-sub">{proj.statSub}</div>
                    </div>

                    <div className="wk-bk">
                      <p className="wb-k">{proj.title}</p>
                      {proj.metrics && (
                        <ul className="wb-n">
                          {proj.metrics.map((m, mIdx) => (
                            <li key={mIdx}><b>{m.v}</b><span>{m.l}</span></li>
                          ))}
                        </ul>
                      )}
                      {proj.features && (
                        <ul className="wb-l">
                          {proj.features.map((f, fIdx) => (
                            <li key={fIdx}>
                              <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                              {f}
                            </li>
                          ))}
                        </ul>
                      )}
                      <p className="wb-go">{proj.actionText}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Numbered Tab Switcher (01 - 05) */}
          <div className="wk-tabs" id="wkTabs">
            {workProjects.map((proj, idx) => (
              <button
                key={proj.id}
                className={`tab-btn ${activeTab === idx ? 'on' : ''}`}
                data-idx={idx}
                onClick={() => setActiveTab(idx)}
                onMouseEnter={() => setActiveTab(idx)}
              >
                {proj.tabLabel}
              </button>
            ))}
          </div>

          {/* Work section info overlay */}
          <div className="box-info" id="boxInfo" ref={infoRef}>
            <p className="bi-k" style={{ '--c': 'var(--coral)' }}>THE WORK</p>
            <h3>5 systems. Real impact.</h3>
            <p className="bi-p">From sub-500ms voice RAG engines to enterprise CRM automation — every project here shipped with production reliability and measurable business impact.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
