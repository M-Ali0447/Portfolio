'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useOptimizedAnimation } from '@/lib/hooks/useOptimizedAnimation';
import OptimizedImage from '@/components/ui/OptimizedImage';

interface AboutSectionProps {
  dictionary: any;
}

export default function AboutSectionOptimized({ dictionary }: AboutSectionProps) {
  const { shouldAnimate, elementRef, reducedMotion } = useOptimizedAnimation();

  const stats = [
    { value: '3+', label: dictionary.about.yearsExperience },
    { value: '50+', label: dictionary.about.projectsCompleted },
    { value: '20+', label: dictionary.about.technologiesMastered },
  ];

  return (
    <section id="about" className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={elementRef}>
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 50 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {dictionary?.about?.title || 'About Me'}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Optimized Image with 3D Effect */}
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, x: -50 }}
            animate={shouldAnimate ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <OptimizedImage
              src="/images/profile.jpg"
              alt="Profile"
              width={500}
              height={500}
              priority
              enable3D={!reducedMotion}
              className="w-full aspect-square max-w-md mx-auto"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, x: 50 }}
            animate={shouldAnimate ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              {dictionary?.about?.description || ''}
            </p>

            {/* Stats with GPU acceleration */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
                  animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="text-center p-4 rounded-lg bg-white/5 backdrop-blur-md border border-white/10"
                  style={{
                    willChange: 'transform',
                    transform: 'translate3d(0, 0, 0)',
                  }}
                >
                  <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
