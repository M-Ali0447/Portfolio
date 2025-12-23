'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Snowflake {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  swingAmplitude: number;
}

export default function SnowEffect() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    // Generate random snowflakes with realistic properties
    const flakes: Snowflake[] = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 15 + Math.random() * 15, // 15-30 seconds
      size: 8 + Math.random() * 16, // 8-24px
      rotation: Math.random() * 360,
      swingAmplitude: 30 + Math.random() * 50, // Side-to-side swing
    }));
    setSnowflakes(flakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {snowflakes.map((flake) => (
        <motion.div
          key={flake.id}
          className="absolute"
          style={{
            left: `${flake.x}%`,
            top: '-50px',
            width: `${flake.size}px`,
            height: `${flake.size}px`,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [
              0,
              Math.sin(flake.id * 0.5) * flake.swingAmplitude,
              Math.sin(flake.id * 0.5 + Math.PI) * flake.swingAmplitude,
              0,
            ],
            rotate: [flake.rotation, flake.rotation + 360],
            opacity: [0, 1, 1, 0.8, 0],
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {/* Real snowflake shape using SVG */}
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full drop-shadow-lg"
            style={{ filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.8))' }}
          >
            {/* Snowflake with 6 points */}
            <g fill="white" opacity="0.9">
              {/* Center circle */}
              <circle cx="50" cy="50" r="4" />

              {/* 6 main arms */}
              {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const x = 50 + Math.cos(rad) * 40;
                const y = 50 + Math.sin(rad) * 40;

                return (
                  <g key={i}>
                    {/* Main arm */}
                    <line
                      x1="50"
                      y1="50"
                      x2={x}
                      y2={y}
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Branch 1 */}
                    <line
                      x1={50 + Math.cos(rad) * 20}
                      y1={50 + Math.sin(rad) * 20}
                      x2={50 + Math.cos(rad + 0.5) * 30}
                      y2={50 + Math.sin(rad + 0.5) * 30}
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />

                    {/* Branch 2 */}
                    <line
                      x1={50 + Math.cos(rad) * 20}
                      y1={50 + Math.sin(rad) * 20}
                      x2={50 + Math.cos(rad - 0.5) * 30}
                      y2={50 + Math.sin(rad - 0.5) * 30}
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />

                    {/* Tip decoration */}
                    <circle cx={x} cy={y} r="2.5" />
                  </g>
                );
              })}
            </g>
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
