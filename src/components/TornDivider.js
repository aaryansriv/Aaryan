'use client';

import { useId } from 'react';

// Organic, irregular hand-torn paper edge across 0..1440 (no uniform sawtooth pattern)
const TEAR_POINTS = [
  [0, 14], [14, 13], [24, 16], [39, 12], [53, 14], [64, 11], [81, 15], [96, 17],
  [109, 13], [126, 12], [141, 15], [158, 11], [173, 13], [189, 16], [204, 14], [221, 10],
  [237, 12], [254, 16], [269, 13], [285, 11], [302, 15], [318, 17], [334, 12], [351, 14],
  [368, 11], [385, 13], [401, 16], [417, 13], [434, 10], [451, 14], [467, 17], [483, 12],
  [501, 15], [517, 11], [534, 13], [549, 16], [566, 12], [583, 14], [599, 10], [616, 15],
  [633, 17], [649, 13], [667, 11], [684, 14], [701, 16], [718, 12], [735, 10], [752, 15],
  [768, 13], [785, 17], [802, 12], [819, 14], [836, 11], [853, 15], [870, 12], [887, 16],
  [904, 13], [921, 11], [938, 15], [955, 17], [972, 12], [989, 14], [1006, 10], [1023, 13],
  [1040, 16], [1057, 12], [1074, 15], [1091, 11], [1108, 13], [1125, 17], [1142, 13], [1159, 11],
  [1176, 14], [1193, 16], [1210, 12], [1227, 10], [1244, 14], [1261, 16], [1278, 12], [1295, 15],
  [1312, 11], [1329, 13], [1346, 17], [1363, 12], [1380, 14], [1397, 11], [1414, 15], [1429, 13],
  [1440, 14]
];

const TEAR_LINE_D = TEAR_POINTS.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
const DOWN_FILL_D = `${TEAR_LINE_D} L1440,0 L0,0 Z`;
const UP_FILL_D = `${TEAR_LINE_D} L1440,28 L0,28 Z`;

export default function TornDivider({
  direction = 'up',
  fill = 'var(--paper)',
  className = 'torn-divider',
}) {
  const uid = useId().replace(/:/g, '');
  const filterId = `tear-shadow-${uid}`;
  const isDown = direction === 'down';

  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 1440 28" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id={filterId} x="-5%" y="-100%" width="110%" height="300%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
        </defs>
        {/* Directional paper-edge shadow ONLY along the tear curve (no flat top/bottom edge shadow) */}
        <path
          d={TEAR_LINE_D}
          fill="none"
          stroke="rgba(0, 0, 0, 0.85)"
          strokeWidth="7"
          transform={isDown ? 'translate(0, 4)' : 'translate(0, -4)'}
          filter={`url(#${filterId})`}
        />
        <path d={isDown ? DOWN_FILL_D : UP_FILL_D} fill={fill} />
      </svg>
    </div>
  );
}
