import { useCallback, type PointerEvent } from 'react';

// Maximum tilt angle, kept small so the effect stays subtle.
const MAX_TILT_DEG = 4;

// Only on devices with a real mouse, and never if the user prefers reduced motion.
const canTilt = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Tilts a card slightly toward the mouse to give it a 3D feel.
 * It only updates two CSS variables (--tilt-x / --tilt-y); CSS does the rotation,
 * so React doesn't re-render on every mouse move.
 */
export function useTilt<T extends HTMLElement>() {
  const onPointerMove = useCallback((event: PointerEvent<T>) => {
    if (!canTilt()) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    // Mouse position inside the card, from -0.5 (left/top) to 0.5 (right/bottom).
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-x', `${(-y * MAX_TILT_DEG).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(x * MAX_TILT_DEG).toFixed(2)}deg`);
  }, []);

  // Back to flat when the mouse leaves.
  const onPointerLeave = useCallback((event: PointerEvent<T>) => {
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
  }, []);

  return { onPointerMove, onPointerLeave };
}
