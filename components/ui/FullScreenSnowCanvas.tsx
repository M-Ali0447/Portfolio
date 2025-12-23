'use client';

import { useRef, useEffect, useState, useCallback } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  opacity: number;
}

export default function FullScreenSnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snowflakesRef = useRef<Snowflake[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const [isEnabled, setIsEnabled] = useState(true);

  // Responsive snowflake count based on device
  const getSnowflakeCount = useCallback(() => {
    if (typeof window === 'undefined') return 300;
    
    const width = window.innerWidth;
    const isMobile = width < 768;
    const isTablet = width >= 768 && width < 1024;
    
    if (isMobile) return 150; // Mobile: 150 snowflakes
    if (isTablet) return 300; // Tablet: 300 snowflakes
    return 500; // Desktop: 500 snowflakes
  }, []);

  // Setup canvas size to full viewport
  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas size to FULL VIEWPORT
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    console.log('Canvas setup:', {
      width: canvas.width,
      height: canvas.height,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight
    });
  }, []);

  // Create snowflake at random position across ENTIRE SCREEN
  const createSnowflake = useCallback((): Snowflake => {
    return {
      x: Math.random() * window.innerWidth, // ✅ FULL WIDTH
      y: Math.random() * window.innerHeight, // ✅ FULL HEIGHT
      radius: Math.random() * 3 + 1,
      speed: Math.random() * 1 + 0.5,
      drift: Math.random() * 0.5 - 0.25,
      opacity: Math.random() * 0.6 + 0.4,
    };
  }, []);

  // Initialize snowflakes
  const initSnowflakes = useCallback(() => {
    const count = getSnowflakeCount();
    snowflakesRef.current = Array.from({ length: count }, () => createSnowflake());
    console.log(`Initialized ${count} snowflakes for viewport`);
  }, [createSnowflake, getSnowflakeCount]);

  // Update snowflake position
  const updateSnowflake = useCallback((snowflake: Snowflake) => {
    snowflake.y += snowflake.speed;
    snowflake.x += snowflake.drift;

    // Reset when snowflake goes off screen
    if (snowflake.y > window.innerHeight) {
      snowflake.y = -10;
      snowflake.x = Math.random() * window.innerWidth;
    }

    if (snowflake.x > window.innerWidth) {
      snowflake.x = 0;
    } else if (snowflake.x < 0) {
      snowflake.x = window.innerWidth;
    }
  }, []);

  // Draw snowflake
  const drawSnowflake = useCallback((ctx: CanvasRenderingContext2D, snowflake: Snowflake) => {
    ctx.beginPath();
    ctx.arc(snowflake.x, snowflake.y, snowflake.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${snowflake.opacity})`;
    ctx.fill();
    ctx.closePath();
  }, []);

  // Animation loop
  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isEnabled) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear ENTIRE canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw all snowflakes
    snowflakesRef.current.forEach((snowflake) => {
      updateSnowflake(snowflake);
      drawSnowflake(ctx, snowflake);
    });

    animationFrameRef.current = requestAnimationFrame(animate);
  }, [isEnabled, updateSnowflake, drawSnowflake]);

  // Handle window resize with debounce
  useEffect(() => {
    let resizeTimeout: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        setupCanvas();
        initSnowflakes();
        console.log('Canvas resized and snowflakes reinitialized');
      }, 200);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [setupCanvas, initSnowflakes]);

  // Initialize on mount
  useEffect(() => {
    setupCanvas();
    initSnowflakes();
    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [setupCanvas, initSnowflakes, animate]);

  // Toggle snow animation
  const toggleSnow = () => {
    setIsEnabled((prev) => !prev);
    if (!isEnabled) {
      animate();
    }
  };

  return (
    <>
      {/* FULL SCREEN CANVAS - FIXED POSITION */}
      <canvas
        ref={canvasRef}
        className="snow-canvas-fullscreen"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 9998, // Below content, below header
          display: isEnabled ? 'block' : 'none',
        }}
      />

      {/* Toggle Button */}
      <button
        onClick={toggleSnow}
        className="fixed bottom-6 right-6 z-[10001] bg-slate-800/80 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-xl hover:bg-slate-700/80 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
        aria-label="Toggle snow animation"
      >
        {isEnabled ? '❄️ Hide Snow' : '🌨️ Show Snow'}
      </button>
    </>
  );
}
