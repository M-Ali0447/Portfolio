'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';

interface ExperienceSectionProps {
  dictionary: any;
}

export default function ExperienceSection({ dictionary }: ExperienceSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = dictionary?.experience?.items || [];

  return (
    <section className="py-20 bg-slate-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {dictionary?.experience?.title || "Experience"}
          </h2>
          <p className="text-gray-400 text-lg">{dictionary?.experience?.subtitle || ""}</p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500 to-purple-600 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className="flex-1">
                  <div className={`p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all ${
                    index % 2 === 0 ? 'md:text-right' : ''
                  }`}>
                    <div className="flex items-center gap-3 mb-4">
                      {exp.type === 'work' ? (
                        <FaBriefcase className="text-2xl text-blue-400" />
                      ) : (
                        <FaGraduationCap className="text-2xl text-purple-400" />
                      )}
                      <span className="text-sm text-gray-400">{exp.period}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{exp.title}</h3>
                    <p className="text-blue-400 font-medium mb-3">{exp.company}</p>
                    <p className="text-gray-300">{exp.description}</p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="relative flex-shrink-0 hidden md:block">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 border-4 border-slate-800" />
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
