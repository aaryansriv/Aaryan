'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { makeDraggable } from '../utils/useDraggable';

export default function AboutDeskSection() {
  const deskRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const desk = deskRef.current;
    if (!desk) return;

    const items = desk.querySelectorAll('.item');
    const unbinders = Array.from(items).map(makeDraggable);

    items.forEach((item, i) => {
      gsap.fromTo(item, {
        opacity: 0,
        y: 30 + (i % 3) * 10,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: i * 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: desk,
          start: 'top 80%',
          once: true,
        },
      });
    });

    return () => {
      unbinders.forEach(fn => fn());
    };
  }, []);

  return (
    <section className="life" id="about">
      <div className="wrap">
        <div className="sec-head" style={{ textAlign: 'center', justifyItems: 'center' }}>
          <p className="kicker">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/></svg>
            About
          </p>
          <h2>Calculated chaos.</h2>
          <p>B.Tech Data Science '26. Based between Lucknow, Jaipur, and Hyderabad. When I'm not training models, I'm usually making noise.</p>
        </div>

        <div className="desk" id="desk" ref={deskRef}>
          {/* About card (Lined notebook paper) */}
          <div className="item about pinned" style={{ left: '26%', top: '8%', '--r': '-2deg', '--pc': '#2F7FD8' }}>
            <p className="ab-k">OFF THE CLOCK</p>
            <h4>Hi, I'm Aaryan. Not the terminal version.</h4>
            <b>Things I can't stop doing</b>
            <ul>
              <li>Prompting LLMs at 3 AM</li>
              <li>Diving into new AI papers & LangGraph tools</li>
              <li>Late-night coding playlists on repeat</li>
              <li>Travelling between Lucknow, Jaipur & Hyderabad</li>
            </ul>
            <b>When I'm not in VS Code</b>
            <ul>
              <li>Spotify Lo-Fi / Phonk is on. Always.</li>
              <li>Asking "can an AI agent do this faster?"</li>
            </ul>
          </div>

          {/* Polaroid 1: Aaryan avatar */}
          <div className="item polaroid pinned" style={{ left: '5%', top: '8%', '--r': '-5deg', '--pc': '#E4402A' }}>
            <div className="pol-img" style={{ aspectRatio: '1', background: 'linear-gradient(135deg, #2F7FD8, #60A5FA)', borderRadius: '2px', display: 'grid', placeItems: 'center', color: '#fff', fontSize: '62px' }}>
              👨‍💻
            </div>
            <span className="pol-cap">me, probably mid-debug</span>
          </div>

          {/* Polaroid 2: MUJ Campus */}
          <div className="item polaroid taped" style={{ left: '56%', top: '5%', '--r': '3deg' }}>
            <div className="pol-img" style={{ aspectRatio: '1', background: 'linear-gradient(135deg, #FFD23F, #F59E0B)', borderRadius: '2px', display: 'grid', placeItems: 'center', fontSize: '52px' }}>
              🏛️
            </div>
            <span className="pol-cap">MUJ Jaipur campus</span>
          </div>

          {/* Polaroid 3: Hackathon / IDEA2IPR Top 20 */}
          <div className="item polaroid taped" style={{ left: '74%', top: '9%', '--r': '-3deg' }}>
            <div className="pol-img" style={{ aspectRatio: '1', background: 'linear-gradient(135deg, #B7A2FF, #9333EA)', borderRadius: '2px', display: 'grid', placeItems: 'center', fontSize: '52px' }}>
              🏆
            </div>
            <span className="pol-cap">IDEA2IPR Top 20 Finalist</span>
          </div>

          {/* Music player scrap */}
          <div className="item" style={{ left: '52%', top: '35%', '--r': '5deg', zIndex: 5 }}>
            <div style={{ width: '165px', height: '165px', borderRadius: '20px', background: 'linear-gradient(135deg, #1DB954, #1ED760)', padding: '20px', boxSizing: 'border-box', color: '#fff', boxShadow: '0 20px 30px -16px rgba(29, 185, 84, 0.5)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.5 14.5a.75.75 0 0 1-1.05.25c-2.88-1.76-6.5-2.16-10.77-1.19a.75.75 0 1 1-.33-1.46c4.68-1.07 8.68-.62 11.9 1.35a.75.75 0 0 1 .25 1.05zm1.5-3.34a.94.94 0 0 1-1.3.31c-3.3-2-8.32-2.58-12.22-1.4a.94.94 0 1 1-.55-1.8c4.46-1.35 10-.7 13.76 1.59a.94.94 0 0 1 .31 1.3zm.13-3.48c-3.95-2.35-10.47-2.56-14.25-1.41a1.13 1.13 0 0 1-.66-2.16c4.34-1.32 11.53-1.07 16.08 1.63a1.13 1.13 0 0 1-1.17 1.94z"/></svg>
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '16px' }}>Coding Flow</div>
                <div style={{ fontSize: '12px', opacity: 0.9 }}>Spotify · Lo-Fi Beats</div>
              </div>
            </div>
          </div>

          {/* Vinyl record peeking out */}
          <div className="item" style={{ left: '60%', top: '40%', '--r': '0deg', zIndex: 4 }}>
            <div className="vinyl-disc" style={{ width: '105px', height: '105px', borderRadius: '50%', background: 'radial-gradient(circle, #333 15%, #111 16%, #333 17%, #111 40%, #333 41%, #111 42%, #222 100%)', boxShadow: '0 8px 16px -8px rgba(0,0,0,0.5)' }}></div>
          </div>

          {/* Polaroid: Deepija / Hyderabad */}
          <div className="item polaroid pinned" style={{ left: '4%', top: '50%', '--r': '4deg', '--pc': '#4F9E4A' }}>
            <div className="pol-img" style={{ aspectRatio: '1', background: 'linear-gradient(135deg, #34D399, #059669)', borderRadius: '2px', display: 'grid', placeItems: 'center', fontSize: '52px' }}>
              🏢
            </div>
            <span className="pol-cap">Deepija Telecom, Hyderabad</span>
          </div>

          {/* Scrap note */}
          <div className="item scrap pinned" style={{ left: '12%', top: '65%', '--r': '-6deg', '--pc': '#9333EA' }}>
            <svg viewBox="0 0 120 50"><text x="10" y="25" fontFamily="Gaegu, cursive" fontSize="16" fontWeight="700" fill="#13233A">user #1:</text><text x="10" y="45" fontFamily="Gaegu, cursive" fontSize="16" fontWeight="700" fill="#13233A">myself</text></svg>
            <span>🤖</span>
          </div>

          {/* Coffee photo */}
          <div className="item polaroid" style={{ left: '47%', top: '12%', '--r': '-4deg' }}>
            <div className="pol-img" style={{ aspectRatio: '1', background: 'linear-gradient(135deg, #D4A373, #A0785A)', borderRadius: '2px', display: 'grid', placeItems: 'center', fontSize: '52px' }}>
              ☕
            </div>
            <span className="pol-cap">2 AM deployment fuel</span>
          </div>

          {/* Handwritten note */}
          <div className="item scrap" style={{ left: '60%', top: '22%', '--r': '2deg' }}>
            <svg viewBox="0 0 130 50"><text x="10" y="22" fontFamily="Gaegu, cursive" fontSize="13" fill="#13233A">goal:</text><text x="10" y="42" fontFamily="Gaegu, cursive" fontSize="15" fontWeight="700" fill="#13233A">Zero Hallucination</text></svg>
          </div>

          {/* Airline Boarding Pass */}
          <div className="item ticket" style={{ left: '7%', top: '77%', '--r': '3deg' }}>
            <div className="tk-main">
              <div className="tk-top">
                <span className="tk-air">IndiGo</span>
                <small>BOARDING PASS</small>
              </div>
              <div className="tk-route">
                <div>
                  <b>DEL</b>
                  <span>New Delhi / LKO</span>
                </div>
                <i>
                  <svg viewBox="0 0 24 24" fill="#001B94"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                </i>
                <div style={{ textAlign: 'right' }}>
                  <b>HYD</b>
                  <span>Hyderabad (Internship)</span>
                </div>
              </div>
              <div className="tk-meta">
                <div><small>PASSENGER</small>Aaryan Srivastava</div>
                <div><small>SEAT</small>14A</div>
                <div><small>GATE</small>B04</div>
              </div>
            </div>
            <div className="tk-stub">
              <small>BOARDING PASS</small>
              <div className="tk-bar"></div>
            </div>
          </div>

          {/* Sticky Note: 40 tabs open */}
          <div className="item sticky" style={{ left: '68%', top: '60%', '--r': '4deg', '--sc': '#FFE98A', position: 'absolute', opacity: 1, transform: 'rotate(4deg)' }}>
            <div style={{ fontFamily: 'var(--hand)', fontSize: '20px', lineHeight: 1.2 }}>My brain has 40 tabs open.</div>
            <small>OVERFITTING, MOSTLY CURIOUS.</small>
          </div>

          <div className="item" style={{ left: '47%', top: '54%', '--r': '0deg', zIndex: 3, pointerEvents: 'none' }}>
            <span style={{ font: '400 16px/1 var(--hand)', color: 'rgba(19, 35, 58, 0.5)' }}>music is life</span>
          </div>
        </div>
      </div>
    </section>
  );
}
