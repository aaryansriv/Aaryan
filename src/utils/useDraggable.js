'use client';

let globalZ = 20;

export function makeDraggable(element) {
  if (!element) return () => {};

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let origX = 0;
  let origY = 0;

  function onPointerDown(e) {
    if (e.button && e.button !== 0) return;
    isDragging = true;
    element.classList.add('drag');
    element.style.zIndex = `${++globalZ}`;

    try {
      element.setPointerCapture(e.pointerId);
    } catch {
      // Fallback if not supported
    }

    startX = e.clientX;
    startY = e.clientY;

    const style = window.getComputedStyle(element);
    const matrix = new DOMMatrixReadOnly(style.transform);
    origX = matrix.m41 || 0;
    origY = matrix.m42 || 0;

    e.preventDefault();
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    element.style.transform = `translate(${origX + dx}px, ${origY + dy}px) rotate(${dx * 0.04}deg)`;
  }

  function onPointerUp(e) {
    if (!isDragging) return;
    isDragging = false;
    element.classList.remove('drag');
    try {
      if (element.hasPointerCapture(e.pointerId)) {
        element.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
  }

  element.addEventListener('pointerdown', onPointerDown);
  element.addEventListener('pointermove', onPointerMove);
  element.addEventListener('pointerup', onPointerUp);
  element.addEventListener('pointercancel', onPointerUp);

  return () => {
    element.removeEventListener('pointerdown', onPointerDown);
    element.removeEventListener('pointermove', onPointerMove);
    element.removeEventListener('pointerup', onPointerUp);
    element.removeEventListener('pointercancel', onPointerUp);
  };
}
