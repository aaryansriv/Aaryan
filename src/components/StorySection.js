'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { makeDraggable } from '../utils/useDraggable';

export default function StorySection() {
  const storyRef = useRef(null);
  const tellRef = useRef(null);
  const sticky1Ref = useRef(null);
  const sticky2Ref = useRef(null);
  const sticky3Ref = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tell = tellRef.current;
    if (!tell) return;

    const words = tell.querySelectorAll('.w');
    if (!words.length) return;

    // Timeline for word scrubbing
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.story',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
      },
    });

    words.forEach((w, i) => {
      tl.to(w, {
        opacity: 1,
        duration: 1,
        ease: 'none',
        onStart: () => w.classList.add('lit'),
        onReverseComplete: () => w.classList.remove('lit'),
      }, i * 0.6);

      if (w.classList.contains('hl')) {
        tl.call(() => w.classList.add('on'), null, i * 0.6 + 0.4);
      }

      if (w.classList.contains('annot-oval')) {
        tl.call(() => w.classList.add('on'), null, i * 0.6 + 0.3);
      }
    });

    // Sticky notes entrance
    const stickies = [sticky1Ref.current, sticky2Ref.current, sticky3Ref.current].filter(Boolean);
    const triggers = [];

    stickies.forEach((s, i) => {
      const st = ScrollTrigger.create({
        trigger: '.story',
        start: `${15 + i * 12}% top`,
        onEnter: () => s.classList.add('in'),
        onLeaveBack: () => s.classList.remove('in'),
      });
      triggers.push(st);
    });

    // Move hint reveal
    const moveHint = document.querySelector('.move-hint');
    if (moveHint) {
      const st = ScrollTrigger.create({
        trigger: '.story',
        start: '50% top',
        onEnter: () => moveHint.classList.add('in'),
        onLeaveBack: () => moveHint.classList.remove('in'),
      });
      triggers.push(st);
    }

    // Make sticky notes draggable
    const unbinders = stickies.map(makeDraggable);

    return () => {
      tl.kill();
      triggers.forEach(t => t.kill());
      unbinders.forEach(fn => fn());
    };
  }, []);

  const handleShake = () => {
    const stickies = [sticky1Ref.current, sticky2Ref.current, sticky3Ref.current].filter(Boolean);
    stickies.forEach(s => s.classList.add('shaking'));
    setTimeout(() => {
      stickies.forEach(s => s.classList.remove('shaking'));
    }, 1200);
  };

  return (
    <section className="story" id="story" ref={storyRef}>
      {/* Authentic Deckle Torn Paper Bridge from Valley Hero into Story Paper */}
      <div className="story-torn-edge" aria-hidden="true">
        <svg viewBox="0 0 1440 32" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,32 L0,14 L18,17 L36,12 L54,16 L72,11 L90,15 L108,18 L126,13 L144,16 L162,11 L180,15 L198,12 L216,17 L234,14 L252,18 L270,12 L288,16 L306,11 L324,15 L342,13 L360,18 L378,14 L396,11 L414,16 L432,13 L450,17 L468,12 L486,15 L504,18 L522,13 L540,16 L558,11 L576,15 L594,13 L612,17 L630,12 L648,16 L666,14 L684,18 L702,12 L720,15 L738,11 L756,16 L774,13 L792,17 L810,12 L828,16 L846,14 L864,18 L882,12 L900,16 L918,11 L936,15 L954,13 L972,17 L990,12 L1008,16 L1026,14 L1044,18 L1062,12 L1080,16 L1098,11 L1116,15 L1134,13 L1152,17 L1170,12 L1188,16 L1206,14 L1224,18 L1242,12 L1260,16 L1278,11 L1296,15 L1314,13 L1332,17 L1350,12 L1368,16 L1386,14 L1404,18 L1422,12 L1440,15 L1440,32 Z" fill="var(--paper)"/>
        </svg>
      </div>

      <div className="story-pin">
        <div className="wrap">
          <div className="story-layout">
            {/* Left Column: Story Editorial Copy */}
            <div className="story-left">
              <p className="kicker">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 14.93V17a1 1 0 0 1-2 0v-.07A7.003 7.003 0 0 1 5.07 11H5a1 1 0 0 1 0-2h.07A7.003 7.003 0 0 1 11 3.07V3a1 1 0 0 1 2 0v.07A7.003 7.003 0 0 1 18.93 9H19a1 1 0 0 1 0 2h-.07A7.003 7.003 0 0 1 13 16.93z"/></svg>
                How I got here
              </p>
              <p className="tell" id="storyTell" ref={tellRef}>
                <span className="w">I</span> <span className="w">started</span> <span className="w">in</span>{' '}
                <span className="w hl b-sky annot-gear">data science<span className="gear-icon">⚙️</span></span>
                <span className="w">,</span>{' '}
                <span className="w">learning</span>{' '}
                <span className="w annot-oval">
                  <svg className="oval-svg" viewBox="0 0 160 50"><ellipse cx="80" cy="25" rx="76" ry="20" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="350" strokeDashoffset="350"/></svg>
                  how models think.
                </span>{' '}
                <span className="w">Then</span> <span className="w">I</span> <span className="w">got</span>{' '}
                <span className="w">obsessed</span> <span className="w">with</span>{' '}
                <span className="w hl b-sun">shipping real AI products</span>{' '}
                <span className="w">that</span> <span className="w">people</span> <span className="w">love.</span>{' '}
                <span className="w">So</span> <span className="w">I</span>{' '}
                <span className="w">bridged</span> <span className="w">the</span> <span className="w">gap</span>{' '}
                <span className="w">between</span>{' '}
                <span className="w hl b-lilac annot-asterisk">GenAI & full-stack<span className="asterisk-icon">✱</span></span>
                <span className="w">,</span>{' '}
                <span className="w">and</span> <span className="w">I've</span> <span className="w">been</span>{' '}
                <span className="w">eliminating</span>{' '}
                <span className="w hl b-coral">latency & hallucinations</span>{' '}
                <span className="w">ever</span> <span className="w">since.</span>
              </p>
            </div>

            {/* Right Column: Interactive Sticky Notes Column */}
            <div className="story-right">
              <div className="notes-meta">
                <span className="move-hint">
                  these notes move :)
                  <svg viewBox="0 0 36 24" width="28" height="18"><path d="M4 12 Q20 4 30 16 M24 16 L30 16 L30 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <button className="shake-btn" id="shakeNotesBtn" onClick={handleShake} title="Shake sticky notes">
                  shake notes ✨
                </button>
              </div>

              <div className="notes-board" id="notesBoard">
                <div className="sticky" id="sticky1" ref={sticky1Ref} style={{ '--r': '-3.5deg', '--sc': '#FFE98A' }}>
                  MUJ Data Science '26.<br />Oracle GenAI Certified.<br />7.25 CGPA.
                  <small>CLASS OF 2026</small>
                </div>
                <div className="sticky" id="sticky2" ref={sticky2Ref} style={{ '--r': '2.5deg', '--sc': '#FFB8B8' }}>
                  Deepija Telecom SDE Intern.<br />Automated CRM & 45% faster reports.
                  <small>GENAI AUTOMATION</small>
                </div>
                <div className="sticky" id="sticky3" ref={sticky3Ref} style={{ '--r': '-2deg', '--sc': '#B8D4FF' }}>
                  Shipped AI systems:
                  <div className="st-lg">
                    <span className="pill-chip" style={{ background: '#2F7FD8', color: '#fff' }}>Mentara</span>
                    <span className="pill-chip" style={{ background: '#9333EA', color: '#fff' }}>Invu.ai</span>
                    <span className="pill-chip" style={{ background: '#FF6B4A', color: '#fff' }}>EnerSight</span>
                  </div>
                  <small>RAG & LLM ENGINES</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
