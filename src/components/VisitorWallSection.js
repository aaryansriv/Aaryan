'use client';

import { marqueeRow1, marqueeRow2 } from '../data/wallData';

export default function VisitorWallSection() {
  return (
    <div className="visitor-wall" id="visitorWall">
      <div className="vw-head">
        <p className="kicker">THE WALL</p>
        <h3>Notes from friends, devs & founders.</h3>
      </div>

      {/* Row 1 (Forward) */}
      <div className="marquee-track r1">
        <div className="marquee-group">
          {marqueeRow1.map((item, idx) => (
            <div key={idx} className={`vcard ${item.color}`}>
              <b>{item.handle}</b>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
        <div className="marquee-group" aria-hidden="true">
          {marqueeRow1.map((item, idx) => (
            <div key={`dup-${idx}`} className={`vcard ${item.color}`}>
              <b>{item.handle}</b>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 (Reverse) */}
      <div className="marquee-track r2">
        <div className="marquee-group reverse">
          {marqueeRow2.map((item, idx) => (
            <div key={idx} className={`vcard ${item.color}`}>
              <b>{item.handle}</b>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
        <div className="marquee-group reverse" aria-hidden="true">
          {marqueeRow2.map((item, idx) => (
            <div key={`dup-${idx}`} className={`vcard ${item.color}`}>
              <b>{item.handle}</b>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
