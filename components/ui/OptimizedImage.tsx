'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  enable3D?: boolean;
}

export default function OptimizedImage({
  src,
  alt,
  width = 500,
  height = 500,
  priority = false,
  className = '',
  enable3D = false,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handle3DMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enable3D) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    setMousePosition({ x, y });
  };

  const get3DTransform = () => {
    if (!enable3D || !isLoaded) return {};
    
    const rotateX = (mousePosition.y - 0.5) * 20;
    const rotateY = (mousePosition.x - 0.5) * -20;
    
    return {
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, 0, 20px)`,
    };
  };

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handle3DMove}
      onMouseLeave={() => setMousePosition({ x: 0.5, y: 0.5 })}
    >
      {/* Loading placeholder (blur-up) */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 animate-pulse" />
      )}

      {/* 3D Frame Effect */}
      {enable3D && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-purple-600/30 rounded-2xl backdrop-blur-sm border border-white/10 transform rotate-6 transition-transform duration-300"
          style={{
            willChange: 'transform',
            transform: 'translate3d(0, 0, 0) rotateZ(6deg)',
          }}
        />
      )}

      {/* Optimized Image with Next.js Image component */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.95 }}
        transition={{ duration: 0.3 }}
        className="relative bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
        style={{
          ...get3DTransform(),
          willChange: 'transform',
          transformStyle: 'preserve-3d',
          backfaceVisibility: 'hidden',
          transition: enable3D ? 'transform 0.1s ease-out' : undefined,
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          quality={90}
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
          onLoad={() => setIsLoaded(true)}
          className="w-full h-full object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          style={{
            transform: 'translate3d(0, 0, 0)',
          }}
        />

        {/* 3D Shine Effect */}
        {enable3D && isLoaded && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(255,255,255,0.2) 0%, transparent 50%)`,
              transition: 'background 0.1s ease-out',
            }}
          />
        )}
      </motion.div>

      {/* Diamond/Rom Shape Clip Path for 3D effect */}
      {enable3D && (
        <style jsx>{`
          .diamond-clip {
            clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
          }
        `}</style>
      )}
    </div>
  );
}
