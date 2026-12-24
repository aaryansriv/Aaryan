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
                <span className="w">Lucknow</span> <span className="w">raised</span> <span className="w">me,</span>{' '}
                <span className="w hl b-sky">the internet educated me</span>
                <span className="w">,</span>{' '}
                <span className="w">and</span> <span className="w">the</span> <span className="w">thought</span>{' '}
                <span className="w">of</span>{' '}
                <span className="w hl b-sun">&ldquo;what if I built that?&rdquo;</span>{' '}
                <span className="w">keeps</span> <span className="w">me</span>{' '}
                <span className="w">unnecessarily</span> <span className="w">busy.</span>{' '}
                <span className="w">I</span> <span className="w">enjoy</span>{' '}
                <span className="w">building</span> <span className="w">software,</span>{' '}
                <span className="w hl b-lilac">experimenting with AI</span>{' '}
                <span className="w">and</span> <span className="w">defending</span>{' '}
                <span className="w hl b-coral">Lucknow&apos;s biryani supremacy.</span>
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
                  <strong className="sticky-title">Professionally curious.</strong>
                  <span className="sticky-body">CSE graduate, former SDE intern and habitual tinkerer.</span>
                  <small>MUJ &apos;26</small>
                </div>
                <div className="sticky" id="sticky2" ref={sticky2Ref} style={{ '--r': '3deg', '--sc': '#FFD2CE' }}>
                  <strong className="sticky-title">Deepija Telecom</strong>
                  <span className="sticky-body">My first encounter with code that someone actually paid me to write.</span>
                  <small>SOFTWARE DEV INTERN</small>
                </div>
                <div className="sticky" id="sticky3" ref={sticky3Ref} style={{ '--r': '-2deg', '--sc': '#D6E8FF' }}>
                  <strong className="sticky-title">My side projects</strong>
                  <span className="sticky-body">Apparently, hobbies need databases now.</span>
                  <div className="st-lg">
                    <span className="pill-chip" style={{ background: '#2F7FD8', color: '#fff' }}>Mentara</span>
                    <span className="pill-chip" style={{ background: '#9333EA', color: '#fff' }}>Invu.ai</span>
                    <span className="pill-chip" style={{ background: '#0F172A', color: '#fff' }}>1026 Lobby</span>
                    <span className="pill-chip" style={{ background: '#FF6B4A', color: '#fff' }}>FriendFrenzy</span>
                  </div>
                  <small>PROJECTS I&apos;VE BUILT</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
