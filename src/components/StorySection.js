'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { makeDraggable } from '../utils/useDraggable';
import TornDivider from './TornDivider';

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

    // Timeline for word scrubbing — complete full paragraph reveal cleanly across scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.story',
        start: 'top 25%',
        end: 'bottom 85%',
        scrub: 0.35,
      },
    });

    words.forEach((w, i) => {
      tl.to(
        w,
        {
          opacity: 1,
          duration: 1,
          ease: 'none',
          onStart: () => {
            w.classList.add('lit');
            if (w.classList.contains('hl') || w.classList.contains('annot-oval')) {
              w.classList.add('on');
            }
          },
          onReverseComplete: () => {
            w.classList.remove('lit');
            w.classList.remove('on');
          },
        },
        i * 0.5
      );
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

    // Make sticky notes draggable
    const unbinders = stickies.map(makeDraggable);

    return () => {
      tl.kill();
      triggers.forEach(t => t.kill());
      unbinders.forEach(fn => fn());
    };
  }, []);

  return (
    <section className="story" id="story" ref={storyRef}>
      {/* Authentic Deckle Torn Paper Bridge from Hero into Story */}
      <TornDivider direction="up" fill="var(--paper)" className="story-torn-edge" />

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
                <span className="w hl b-sun">shipping real AI</span>{' '}
                <span className="w">that</span> <span className="w">people</span> <span className="w">love.</span>{' '}
                <span className="w">So</span> <span className="w">I</span>{' '}
                <span className="w">bridged</span>{' '}
                <span className="w hl b-lilac annot-asterisk">GenAI &amp; code<span className="asterisk-icon">✱</span></span>
                <span className="w">,</span>{' '}
                <span className="w">and</span> <span className="w">I've</span> <span className="w">been</span>{' '}
                <span className="w">fixing</span>{' '}
                <span className="w hl b-coral">slow, brittle AI</span>{' '}
                <span className="w">ever</span> <span className="w">since.</span>
              </p>
            </div>

            {/* Right Column: Interactive Sticky Notes Column */}
            <div className="story-right">
              <div className="notes-board" id="notesBoard">
                <span className="move-hint-pill">
                  these notes move :)
                  <svg viewBox="0 0 36 24" width="24" height="16" aria-hidden="true"><path d="M4 12 Q20 4 30 16 M24 16 L30 16 L30 10" fill="none" stroke="#FF6B4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <div className="sticky" id="sticky1" ref={sticky1Ref} style={{ '--r': '-3deg', '--sc': '#FFE98A' }}>
                  MUJ Data Science &apos;26.<br />Oracle GenAI Certified.
                  <small>CLASS OF 2026</small>
                </div>
                <div className="sticky" id="sticky2" ref={sticky2Ref} style={{ '--r': '3deg', '--sc': '#FFD2CE' }}>
                  Deepija SDE Intern.<br />Every pipeline shipped.
                  <small>GENAI AUTOMATION</small>
                </div>
                <div className="sticky" id="sticky3" ref={sticky3Ref} style={{ '--r': '-2deg', '--sc': '#D6E8FF' }}>
                  Systems I&apos;ve shipped:
                  <div className="st-lg">
                    <span className="pill-chip" style={{ background: '#2F7FD8', color: '#fff' }}>Mentara</span>
                    <span className="pill-chip" style={{ background: '#9333EA', color: '#fff' }}>Invu.ai</span>
                    <span className="pill-chip" style={{ background: '#FF6B4A', color: '#fff' }}>EnerSight</span>
                  </div>
                  <small>RAG &amp; LLM ENGINES</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
