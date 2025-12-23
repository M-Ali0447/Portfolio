'use client';

import { motion } from 'framer-motion';
import OptimizedImage from '@/components/ui/OptimizedImage';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface AboutSectionProps {
  dictionary: any;
}

export default function AboutSection({ dictionary }: AboutSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { value: '2+', label: dictionary?.about?.yearsExperience || 'Years Experience' },
    { value: '10+', label: dictionary?.about?.projectsCompleted || 'Projects Completed' },
    { value: '5+', label: dictionary?.about?.technologiesMastered || 'Technologies Learned' },
  ];

  return (
    <section id="about" className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {dictionary?.about?.title || 'About Me'}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative perspective-1000"
            style={{ perspective: '1000px' }}
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Circular Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/40 to-purple-600/40 rounded-full blur-3xl animate-pulse" />
              
              {/* 3D Circular Container */}
              <motion.div 
                className="relative w-full h-full rounded-full overflow-hidden shadow-2xl"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: 'rotateX(0deg) rotateY(0deg)',
                }}
                whileHover={{
                  rotateY: 15,
                  rotateX: -10,
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
              >
                {/* Gradient Border Ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1">
                  <div className="w-full h-full rounded-full bg-slate-900" />
                </div>
                
                {/* Inner Glow Ring */}
                <div className="absolute inset-2 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-600/30 backdrop-blur-sm" />
                
                {/* Image Container with 3D effect */}
                <div className="absolute inset-4 rounded-full overflow-hidden bg-white/5 backdrop-blur-md border-2 border-white/20 shadow-inner">
                  <OptimizedImage
                    src="/images/profile.jpg"
                    alt="Profile"
                    width={500}
                    height={500}
                    className="w-full h-full object-cover transform transition-transform duration-300 hover:scale-110"
                    priority
                    enable3D={true}
                  />
                  
                  {/* 3D Lighting Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/20 pointer-events-none" />
                </div>
                
                {/* Shine Effect on Hover */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
              
              {/* Decorative Floating Particles */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 left-1/4 w-3 h-3 bg-blue-400 rounded-full blur-sm"
              />
              <motion.div
                animate={{
                  y: [0, 10, 0],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3,
                  delay: 1,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -bottom-4 right-1/4 w-3 h-3 bg-purple-500 rounded-full blur-sm"
              />
              <motion.div
                animate={{
                  x: [0, -10, 0],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3,
                  delay: 0.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute left-0 top-1/2 w-3 h-3 bg-blue-300 rounded-full blur-sm"
              />
              <motion.div
                animate={{
                  x: [0, 10, 0],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3,
                  delay: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute right-0 top-1/3 w-3 h-3 bg-purple-400 rounded-full blur-sm"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              {dictionary?.about?.description || ''}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="text-center p-4 rounded-lg bg-white/5 backdrop-blur-md border border-white/10"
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
