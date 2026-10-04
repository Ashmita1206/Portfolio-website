'use client';

import { useEffect, useState, ReactNode } from 'react';
import Lenis from 'lenis';
import { CommandMenuProvider } from './CommandMenuContext';
import { ThemeProvider } from './ThemeContext';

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

      let animationFrameId: number;

      // Animation loop
      function raf(time: number) {
        lenisInstance.raf(time);
        animationFrameId = requestAnimationFrame(raf);
      }

      animationFrameId = requestAnimationFrame(raf);

      return () => {
        cancelAnimationFrame(animationFrameId);
        lenisInstance.destroy();
      };
    }
  }, []);

  return (
    <ThemeProvider>
      <CommandMenuProvider>{children}</CommandMenuProvider>
    </ThemeProvider>
  );
}

export { CommandMenuProvider, ThemeProvider };