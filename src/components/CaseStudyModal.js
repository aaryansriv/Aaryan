'use client';

import { useEffect, useState, useRef } from 'react';
import { caseStudyData } from '../data/caseStudyData';

export default function CaseStudyModal({ activeIndex, onClose }) {
  const isOpen = activeIndex !== null && activeIndex !== undefined;
  const data = isOpen ? caseStudyData[activeIndex] || caseStudyData[0] : null;

  const [displayedTitle, setDisplayedTitle] = useState('');
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !data) {
      setDisplayedTitle('');
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    // Clear any existing typewriter interval
    if (intervalRef.current) clearInterval(intervalRef.current);

    setDisplayedTitle('');
    const fullText = data.title;
    let charIdx = 0;

    intervalRef.current = setInterval(() => {
      if (charIdx < fullText.length) {
        setDisplayedTitle(fullText.slice(0, charIdx + 1));
        charIdx++;
      } else {
        clearInterval(intervalRef.current);
      }
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, data, onClose]);

  if (!isOpen || !data) return null;

  return (
    <div
      className={`case-study-modal ${isOpen ? 'open' : ''}`}
      id="caseStudyModal"
      onClick={(e) => {
        if (e.target.id === 'caseStudyModal') onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-top">
          <button className="modal-back" id="modalBackBtn" onClick={onClose} title="Back to portfolio">
            ← Back
          </button>
          <div className="modal-tag" id="modalTag">
            {data.tag}
          </div>
        </div>

        <div className="modal-content">
          <h2 className="typewriter-title" id="modalTypewriterTitle">
            {displayedTitle}
          </h2>
          <p className="modal-meta" id="modalMeta">
            {data.meta}
          </p>

          <div className="modal-body" id="modalBody">
            {data.sections.map((sec, sIdx) => (
              <div key={sIdx} style={{ marginBottom: '16px' }}>
                <h4>{sec.heading}</h4>
                {sec.text && <p>{sec.text}</p>}
                {sec.bullets && (
                  <ul>
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>
                        <b>{b.bold} </b>
                        {b.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
