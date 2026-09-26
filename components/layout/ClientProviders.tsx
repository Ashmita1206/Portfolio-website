'use client';

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { ReactNode } from 'react';

// Lenis smooth scroll wrapper that respects prefers-reduced-motion
export function LenisWrapper({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!prefersReducedMotion) {
      const lenisInstance = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 2,
        wheelMultiplier: 1,
      });

      setLenis(lenisInstance);

      // Animation loop
      function raf(time: number) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      return () => {
        lenisInstance.destroy();
      };
    }
  }, []);

  return <>{children}</>;
}