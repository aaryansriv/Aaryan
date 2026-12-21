'use client';

import { forwardRef } from 'react';

const SceneHotspot = forwardRef(function SceneHotspot(
  { spot, isActive, isHidden, isDimmed, onSelect },
  ref
) {
  const blocked = isHidden || isDimmed;

  return (
    <button
      ref={ref}
      type="button"
      className={`scene-hotspot ${isActive ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
      style={{
        left: `${spot.x}%`,
        top: `${spot.y}%`,
        '--spot-color': spot.color,
        pointerEvents: blocked ? 'none' : 'auto',
      }}
      tabIndex={blocked ? -1 : 0}
      disabled={blocked}
      aria-hidden={blocked ? 'true' : undefined}
      aria-expanded={isActive}
      aria-controls={`detail-panel-${spot.id}`}
      aria-label={`${spot.label} — open ${spot.shortTag}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(spot);
      }}
    >
      <span className="scene-hotspot-pill" aria-hidden="true">
        <span className="scene-hotspot-badge" style={{ background: spot.color }}>
          {spot.badge}
        </span>
        <span className="scene-hotspot-label">{spot.label}</span>
        <span className="scene-hotspot-tag">{spot.shortTag}</span>
      </span>
      <span className="scene-hotspot-beacon" aria-hidden="true">
        <span className="scene-hotspot-ring" />
        <span className="scene-hotspot-dot" />
      </span>
    </button>
  );
});

export default SceneHotspot;
