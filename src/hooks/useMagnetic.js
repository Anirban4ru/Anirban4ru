import { useEffect, useRef } from 'react';

/**
 * useMagnetic:
 * Attaches smooth, hardware-accelerated magnetic physics to interactive elements.
 * Uses requestAnimationFrame and compositor-level transforms with zero CPU/library overhead.
 */
export function useMagnetic(strength = 0.22) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (prefersReducedMotion || !isFinePointer) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    const updateTransform = () => {
      el.style.transform = `translate3d(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0)`;
      rafId = null;
    };

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      targetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
      targetY = (e.clientY - (rect.top + rect.height / 2)) * strength;

      el.style.transition = 'transform 0.1s cubic-bezier(0.16, 1, 0.3, 1)';
      if (!rafId) {
        rafId = requestAnimationFrame(updateTransform);
      }
    };

    const handleMouseLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      el.style.transition = 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)';
      el.style.transform = 'translate3d(0, 0, 0)';
      setTimeout(() => {
        if (el) el.style.transition = '';
      }, 650);
    };

    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return ref;
}
