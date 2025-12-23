'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaSnowflake } from 'react-icons/fa';

interface Snowflake {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
}

export default function SnowAnimation() {
  const [isActive, setIsActive] = useState(true);
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!isActive) return;

    // Initialize snowflakes
    const initialFlakes: Snowflake[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 10 + 5,
      speed: Math.random() * 1 + 0.5,
      drift: Math.random() * 2 - 1,
    }));

    setSnowflakes(initialFlakes);

    const animate = () => {
      setSnowflakes((flakes) =>
        flakes.map((flake) => ({
          ...flake,
          y: flake.y > window.innerHeight ? -20 : flake.y + flake.speed,
          x: flake.x + flake.drift,
        }))
      );
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isActive]);

  return (
    <>
      {/* Snow Canvas */}
      {isActive && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {snowflakes.map((flake) => (
            <motion.div
              key={flake.id}
              className="absolute text-white opacity-70"
              style={{
                left: flake.x,
                top: flake.y,
                fontSize: flake.size,
              }}
            >
              <FaSnowflake />
            </motion.div>
          ))}
        </div>
      )}

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsActive(!isActive)}
        className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title={isActive ? 'Disable Snow' : 'Enable Snow'}
      >
        <FaSnowflake className={`text-2xl ${isActive ? 'text-blue-400' : 'text-gray-400'}`} />
      </motion.button>
    </>
  );
}
