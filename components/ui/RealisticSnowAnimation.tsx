'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Snowflake {
  x: number;
  y: number;
  size: number;
  speed: number;
  wind: number;
  rotation: number;
  rotationSpeed: number;
  shape: number;
  opacity: number;
  wobble: number;
  wobbleSpeed: number;
}

export default function RealisticSnowAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snowflakesRef = useRef<Snowflake[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const [isActive, setIsActive] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const [density, setDensity] = useState(800);

  // Detect if mobile device for performance optimization
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const particleCount = isMobile ? Math.min(density, 300) : density;

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Set canvas size
    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    // Initialize snowflakes
    snowflakesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight - window.innerHeight,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 1 + 0.5,
      wind: Math.random() * 0.5 - 0.25,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 0.02 - 0.01,
      shape: Math.floor(Math.random() * 6),
      opacity: Math.random() * 0.2 + 0.7,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.03 + 0.01,
    }));

    // Mouse tracking for interactive effects
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Draw different snowflake shapes
    const drawSnowflake = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      shape: number,
      opacity: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = 'white';
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 0.5;

      switch (shape) {
        case 0: // 6-pointed star
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i;
            const x1 = Math.cos(angle) * size;
            const y1 = Math.sin(angle) * size;
            const x2 = Math.cos(angle + Math.PI / 6) * (size * 0.4);
            const y2 = Math.sin(angle + Math.PI / 6) * (size * 0.4);
            
            if (i === 0) ctx.moveTo(x1, y1);
            else ctx.lineTo(x1, y1);
            ctx.lineTo(x2, y2);
          }
          ctx.closePath();
          ctx.fill();
          break;

        case 1: // Hexagon
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i;
            const px = Math.cos(angle) * size;
            const py = Math.sin(angle) * size;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          break;

        case 2: // Plus sign
          ctx.fillRect(-size, -size * 0.3, size * 2, size * 0.6);
          ctx.fillRect(-size * 0.3, -size, size * 0.6, size * 2);
          break;

        case 3: // Asterisk
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle) * size, Math.sin(angle) * size);
            ctx.stroke();
          }
          break;

        case 4: // Diamond
          ctx.beginPath();
          ctx.moveTo(0, -size);
          ctx.lineTo(size * 0.6, 0);
          ctx.lineTo(0, size);
          ctx.lineTo(-size * 0.6, 0);
          ctx.closePath();
          ctx.fill();
          break;

        case 5: // Complex snowflake
          for (let i = 0; i < 8; i++) {
            const angle = (Math.PI / 4) * i;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(angle) * size, Math.sin(angle) * size);
            ctx.stroke();
            
            // Add branches
            const branchX = Math.cos(angle) * size * 0.6;
            const branchY = Math.sin(angle) * size * 0.6;
            const branchAngle1 = angle + Math.PI / 6;
            const branchAngle2 = angle - Math.PI / 6;
            
            ctx.beginPath();
            ctx.moveTo(branchX, branchY);
            ctx.lineTo(
              branchX + Math.cos(branchAngle1) * size * 0.3,
              branchY + Math.sin(branchAngle1) * size * 0.3
            );
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(branchX, branchY);
            ctx.lineTo(
              branchX + Math.cos(branchAngle2) * size * 0.3,
              branchY + Math.sin(branchAngle2) * size * 0.3
            );
            ctx.stroke();
          }
          break;
      }

      ctx.restore();
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const time = Date.now() * 0.001;
      const globalWind = Math.sin(time * 0.5) * 0.5;

      snowflakesRef.current.forEach((flake) => {
        // Update wobble
        flake.wobble += flake.wobbleSpeed;

        // Physics simulation
        const wobbleOffset = Math.sin(flake.wobble) * 1.5;
        flake.y += flake.speed;
        flake.x += flake.wind + globalWind + wobbleOffset;

        // Mouse interaction - wind effect
        if (mouseRef.current.active) {
          const dx = mouseRef.current.x - flake.x;
          const dy = mouseRef.current.y - flake.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            const force = (150 - distance) / 150;
            flake.x -= (dx / distance) * force * 2;
            flake.y -= (dy / distance) * force * 1;
          }
        }

        // Update rotation
        flake.rotation += flake.rotationSpeed;

        // Reset if out of bounds
        if (flake.y > window.innerHeight + 10) {
          flake.y = -10;
          flake.x = Math.random() * window.innerWidth;
          flake.speed = Math.random() * 1 + 0.5;
        }
        if (flake.x > window.innerWidth + 10) {
          flake.x = -10;
        } else if (flake.x < -10) {
          flake.x = window.innerWidth + 10;
        }

        // Draw snowflake
        drawSnowflake(
          ctx,
          flake.x,
          flake.y,
          flake.size,
          flake.rotation,
          flake.shape,
          flake.opacity
        );
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener('resize', updateCanvasSize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isActive, particleCount]);

  // Reinitialize when density changes
  useEffect(() => {
    if (snowflakesRef.current.length > 0) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      // Adjust snowflake count
      const currentCount = snowflakesRef.current.length;
      const targetCount = particleCount;
      
      if (currentCount < targetCount) {
        // Add more snowflakes
        for (let i = currentCount; i < targetCount; i++) {
          snowflakesRef.current.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight - window.innerHeight,
            size: Math.random() * 4 + 1,
            speed: Math.random() * 1 + 0.5,
            wind: Math.random() * 0.5 - 0.25,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 0.02 - 0.01,
            shape: Math.floor(Math.random() * 6),
            opacity: Math.random() * 0.2 + 0.7,
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: Math.random() * 0.03 + 0.01,
          });
        }
      } else if (currentCount > targetCount) {
        // Remove excess snowflakes
        snowflakesRef.current = snowflakesRef.current.slice(0, targetCount);
      }
    }
  }, [particleCount]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998]"
        style={{ opacity: isActive ? 0.9 : 0 }}
      />

      {/* Control Panel */}
      <div className="fixed bottom-8 right-8 z-[9999] flex flex-col items-end gap-3">
        {/* Controls Dropdown */}
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="bg-slate-900/95 backdrop-blur-xl border border-white/20 rounded-2xl p-5 shadow-2xl"
          >
            <div className="space-y-4 min-w-[200px]">
              {/* Density Control */}
              <div>
                <label className="text-white text-sm font-medium mb-2 block flex items-center justify-between">
                  <span>Qor Yoğunluğu</span>
                  <span className="text-blue-400">{density}</span>
                </label>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="50"
                  value={density}
                  onChange={(e) => setDensity(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>

              {/* Info */}
              <div className="text-xs text-gray-400 border-t border-white/10 pt-3">
                <p>• Sichqoncha harakati → Qor itiladi</p>
                <p>• {isMobile ? 'Mobile' : 'Desktop'} rejim: {particleCount} ta</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Main Buttons */}
        <div className="flex gap-2">
          {/* Settings Button */}
          <motion.button
            onClick={() => setShowControls(!showControls)}
            className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Sozlamalar"
          >
            <span className="text-2xl">⚙️</span>
          </motion.button>

          {/* Toggle Button */}
          <motion.button
            onClick={() => setIsActive(!isActive)}
            className={`p-4 rounded-full backdrop-blur-md border transition-colors shadow-lg ${
              isActive
                ? 'bg-blue-500/20 border-blue-500/50 hover:bg-blue-500/30'
                : 'bg-white/10 border-white/20 hover:bg-white/20'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={isActive ? 'Qorni To\'xtatish' : 'Qorni Yoqish'}
          >
            <span className="text-2xl">{isActive ? '❄️' : '⛔'}</span>
          </motion.button>
        </div>
      </div>
    </>
  );
}
