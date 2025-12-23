'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaSnowflake } from 'react-icons/fa';
import { getOptimalParticleCount, prefersReducedMotion } from '@/lib/performance';

interface Snowflake {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  opacity: number;
}

export default function OptimizedSnowAnimation() {
  const [isActive, setIsActive] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snowflakesRef = useRef<Snowflake[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const lastFrameTimeRef = useRef(performance.now());
  const fpsRef = useRef(60);
  const reducedMotion = prefersReducedMotion();

  useEffect(() => {
    if (!isActive || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Set canvas size
    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    // Initialize snowflakes with optimal count
    const particleCount = getOptimalParticleCount();
    snowflakesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 2,
      speed: Math.random() * 1 + 0.5,
      drift: Math.random() * 0.5 - 0.25,
      opacity: Math.random() * 0.5 + 0.3,
    }));

    // Optimized animation loop with FPS monitoring
    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastFrameTimeRef.current;
      
      // Calculate FPS
      if (deltaTime > 0) {
        fpsRef.current = 1000 / deltaTime;
      }

      // Adaptive quality: reduce particles if FPS drops
      if (fpsRef.current < 30 && snowflakesRef.current.length > 50) {
        snowflakesRef.current = snowflakesRef.current.slice(0, Math.floor(snowflakesRef.current.length * 0.8));
      }

      lastFrameTimeRef.current = currentTime;

      // Clear canvas efficiently
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw snowflakes
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';

      snowflakesRef.current.forEach((flake) => {
        // Update position
        flake.y += flake.speed;
        flake.x += flake.drift;

        // Reset if out of bounds
        if (flake.y > canvas.height) {
          flake.y = -10;
          flake.x = Math.random() * canvas.width;
        }
        if (flake.x > canvas.width) {
          flake.x = 0;
        } else if (flake.x < 0) {
          flake.x = canvas.width;
        }

        // Draw snowflake (circle for better performance than icons)
        ctx.globalAlpha = flake.opacity;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, [isActive, reducedMotion]);

  // Pause animation when tab is not visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      } else if (!document.hidden && isActive && !reducedMotion) {
        animationFrameRef.current = requestAnimationFrame(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [isActive, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      {/* Canvas for optimized rendering */}
      {isActive && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-0"
          style={{
            willChange: 'transform',
            transform: 'translate3d(0, 0, 0)',
          }}
        />
      )}

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsActive(!isActive)}
        className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title={isActive ? 'Disable Snow' : 'Enable Snow'}
        aria-label={isActive ? 'Disable snow animation' : 'Enable snow animation'}
      >
        <FaSnowflake className={`text-2xl transition-colors ${isActive ? 'text-blue-400' : 'text-gray-400'}`} />
      </motion.button>
    </>
  );
}
