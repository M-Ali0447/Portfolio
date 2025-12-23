'use client';

import { useEffect, useState, useRef } from 'react';
import { throttle, prefersReducedMotion } from '@/lib/performance';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const outerCursorRef = useRef<HTMLDivElement>(null);
  const reducedMotion = prefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    let rafId: number | null = null;
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    // Optimized RAF-based cursor animation with smooth interpolation
    const updateCursorPosition = () => {
      // Smooth interpolation for fluid motion
      currentX += (mouseX - currentX) * 0.2;
      currentY += (mouseY - currentY) * 0.2;

      // Direct GPU-accelerated transform manipulation
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX - 8}px, ${currentY - 8}px, 0) scale(${isPointer ? 1.5 : 1})`;
      }
      if (outerCursorRef.current) {
        outerCursorRef.current.style.transform = `translate3d(${currentX - 16}px, ${currentY - 16}px, 0) scale(${isPointer ? 1.5 : 1})`;
      }

      rafId = requestAnimationFrame(updateCursorPosition);
    };

    // Throttled mouse position update (not cursor rendering)
    const handleMouseMove = throttle((e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setMousePosition({ x: e.clientX, y: e.clientY });
    }, 16); // ~60fps

    const updateCursorType = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = target.closest('a, button, input, textarea, select, [role="button"]');
      setIsPointer(!!isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', updateCursorType, { passive: true });
    
    // Start RAF loop
    rafId = requestAnimationFrame(updateCursorPosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', updateCursorType);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isPointer, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      {/* Inner cursor dot - GPU accelerated */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-4 h-4 bg-blue-500 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          transform: `translate3d(${mousePosition.x - 8}px, ${mousePosition.y - 8}px, 0)`,
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          perspective: '1000px',
        }}
      />
      {/* Outer cursor ring - GPU accelerated with slight delay for trail effect */}
      <div
        ref={outerCursorRef}
        className="fixed top-0 left-0 w-8 h-8 border-2 border-blue-500 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          transform: `translate3d(${mousePosition.x - 16}px, ${mousePosition.y - 16}px, 0)`,
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          perspective: '1000px',
        }}
      />
    </>
  );
}
