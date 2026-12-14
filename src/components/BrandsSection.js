'use client';

import { useRef } from 'react';
import { brandsData } from '../data/brandsData';

export default function BrandsSection() {
  const trackRef = useRef(null);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const scrollByAmount = (amt) => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: amt, behavior: 'smooth' });
    }
  };

  const handleMouseDown = (e) => {
    const track = trackRef.current;
    if (!track) return;
    isDownRef.current = true;
    track.classList.add('grabbing');
    startXRef.current = e.pageX - track.offsetLeft;
    scrollLeftRef.current = track.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDownRef.current = false;
    if (trackRef.current) trackRef.current.classList.remove('grabbing');
  };

  const handleMouseUp = () => {
    isDownRef.current = false;
    if (trackRef.current) trackRef.current.classList.remove('grabbing');
  };

  const handleMouseMove = (e) => {
    if (!isDownRef.current) return;
    e.preventDefault();
    const track = trackRef.current;
    if (!track) return;
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startXRef.current) * 1.5;
    track.scrollLeft = scrollLeftRef.current - walk;
  };

  return (
    <section className="brands-section" id="brands">
      <div className="wrap">
        <div className="sec-head-row">
          <div className="sec-head">
            <p className="kicker">
              <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
              Shipped Interfaces
            </p>
            <h2>Brands, web apps & autonomous agents.</h2>
            <p>Drag or use the arrow buttons to explore live interfaces.</p>
          </div>
          <div className="carousel-nav">
            <button className="arrow-btn" onClick={() => scrollByAmount(-380)} aria-label="Previous card">←</button>
            <button className="arrow-btn" onClick={() => scrollByAmount(380)} aria-label="Next card">→</button>
          </div>
        </div>
      </div>

      <div
        className="carousel-outer"
        id="caroTrack"
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {brandsData.map(item => (
          <div key={item.id} className="browser-card">
            <div className={`tape-strip ${item.tapeClass || ''}`}></div>
            <div className={`tilted-badge ${item.badgeClass}`}>{item.badgeText}</div>
            <div className="browser-header">
              <span className="b-dot red"></span>
              <span className="b-dot yellow"></span>
              <span className="b-dot green"></span>
              <div className="b-url">{item.url}</div>
            </div>
            <div className="browser-body" style={{ background: item.bg, color: '#fff' }}>
              <div className="b-mock-hero">
                <span className="b-tag" style={{ background: item.tagBg }}>{item.tagText}</span>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>

                {item.type === 'chat' && (
                  <div className="b-mock-ui">
                    <div className="b-chat-bubble user">"{item.userMessage}"</div>
                    <div className="b-chat-bubble ai">{item.aiMessage}</div>
                  </div>
                )}

                {item.type === 'waveform' && (
                  <div className="b-waveform">
                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                  </div>
                )}

                {item.type === 'chart' && (
                  <div className="b-chart-bars">
                    {item.bars.map((h, bIdx) => (
                      <div key={bIdx} style={{ height: h }}></div>
                    ))}
                  </div>
                )}

                {item.type === 'pipeline' && (
                  <div className="b-mock-pipeline">
                    {item.steps.map((step, sIdx) => (
                      <span key={sIdx}>
                        {sIdx > 0 && ' → '}
                        <span>{step}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
