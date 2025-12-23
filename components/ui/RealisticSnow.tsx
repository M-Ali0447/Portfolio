'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Snowflake {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  blur: number;
  windOffset: number[];
}

export default function RealisticSnow() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    // Katta va haqiqiy qor zarralari yaratish
    const flakes: Snowflake[] = Array.from({ length: 80 }, (_, i) => {
      const size = Math.random() * 8 + 4; // 4-12px katta o'lcham
      return {
        id: i,
        x: Math.random() * 100,
        size,
        duration: Math.random() * 12 + 8, // 8-20s tezlik
        delay: Math.random() * 8,
        opacity: Math.random() * 0.5 + 0.5, // 0.5-1 opacity
        blur: Math.random() * 2 + 0.5, // 0.5-2.5px blur
        windOffset: [
          0,
          Math.random() * 80 - 40, // Kuchli shamol effekti
          Math.random() * 60 - 30,
          Math.random() * 40 - 20,
          0,
        ],
      };
    });
    setSnowflakes(flakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {snowflakes.map((flake) => (
        <motion.div
          key={flake.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${flake.x}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            filter: `blur(${flake.blur}px)`,
            boxShadow: `0 0 ${flake.size * 2}px rgba(255, 255, 255, 0.9)`,
          }}
          initial={{ y: -30, rotate: 0 }}
          animate={{
            y: '110vh',
            x: flake.windOffset,
            rotate: 360,
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: 'linear',
            x: {
              duration: flake.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            },
            rotate: {
              duration: flake.duration / 2,
              repeat: Infinity,
              ease: 'linear',
            },
          }}
        />
      ))}
    </div>
  );
}
