'use client';

import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
}

export default function HeaderSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snowflakesRef = useRef<Snowflake[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size to header section only (viewport height)
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight; // Only cover viewport height (header area)
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create snowflakes - falling straight down
    const createSnowflake = (initialLoad = false): Snowflake => ({
      x: Math.random() * canvas.width,
      // For initial load, spread snowflakes across the entire screen height
      // For new snowflakes, start from top
      y: initialLoad ? Math.random() * canvas.height : -10,
      size: Math.random() * 4 + 2, // Size 2-6px (larger snowflakes)
      speedY: Math.random() * 2 + 1.5, // Fall speed 1.5-3.5 (faster)
      speedX: 0, // No horizontal drift - fall straight down
      opacity: Math.random() * 0.5 + 0.5, // Opacity 0.5-1.0
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 3 - 1.5, // Rotation speed -1.5 to 1.5
    });

    // Initialize snowflakes (150 snowflakes for continuous effect)
    // Spread them across the screen initially for continuous effect
    snowflakesRef.current = Array.from({ length: 150 }, () => createSnowflake(true));

    // Draw a realistic snowflake shape
    const drawSnowflake = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.globalAlpha = opacity;

      // Draw a 6-pointed star (realistic snowflake)
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 3;

      const points = 6;
      const outerRadius = size;
      const innerRadius = size * 0.4;

      ctx.beginPath();
      for (let i = 0; i < points * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = (i * Math.PI) / points;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;

        if (i === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.closePath();
      ctx.fill();

      // Add crystal arms
      for (let i = 0; i < points; i++) {
        const angle = (i * 2 * Math.PI) / points;
        const x1 = Math.cos(angle) * innerRadius;
        const y1 = Math.sin(angle) * innerRadius;
        const x2 = Math.cos(angle) * outerRadius;
        const y2 = Math.sin(angle) * outerRadius;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      ctx.restore();
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      snowflakesRef.current.forEach((snowflake, index) => {
        // Draw snowflake
        drawSnowflake(ctx, snowflake.x, snowflake.y, snowflake.size, snowflake.rotation, snowflake.opacity);

        // Update position - only vertical movement (straight down)
        snowflake.y += snowflake.speedY;
        snowflake.rotation += snowflake.rotationSpeed;

        // Reset snowflake when it falls off screen (bottom of header)
        if (snowflake.y > canvas.height + 10) {
          snowflakesRef.current[index] = createSnowflake(false);
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-20"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
