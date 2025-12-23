'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { FaReact, FaNodeJs, FaVuejs, FaPython, FaGitAlt, FaDocker } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql, SiFigma } from 'react-icons/si';

interface SkillsSectionProps {
  dictionary: any;
}

export default function SkillsSection({ dictionary }: SkillsSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skills = {
    frontend: [
      { name: 'React', icon: FaReact, color: 'from-blue-400 to-cyan-400' },
      { name: 'Next.js', icon: SiNextdotjs, color: 'from-gray-400 to-gray-600' },
      { name: 'Vue.js', icon: FaVuejs, color: 'from-green-400 to-green-600' },
    ],
    backend: [
      { name: 'Node.js', icon: FaNodeJs, color: 'from-green-500 to-green-700' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: 'from-blue-400 to-blue-600' },
    ],
    tools: [
      { name: 'Git', icon: FaGitAlt, color: 'from-orange-500 to-red-500' },
      { name: 'Figma', icon: SiFigma, color: 'from-purple-400 to-pink-400' },
    ],
  };

  return (
    <section id="skills" className="py-20 bg-slate-900 relative overflow-hidden">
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
            {dictionary?.skills?.title || "Skills"}
          </h2>
          <p className="text-gray-400 text-lg">{dictionary?.skills?.subtitle || ""}</p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="space-y-12">
          {/* Frontend Skills */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              {dictionary.skills.categories.frontend}
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.frontend.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all hover:scale-105"
                >
                  <div className="flex items-center gap-4">
                    <skill.icon className={`text-4xl bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`} />
                    <div className="flex-1">
                      <h4 className="text-white font-semibold text-lg">{skill.name}</h4>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Backend Skills */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              {dictionary.skills.categories.backend}
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.backend.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all hover:scale-105"
                >
                  <div className="flex items-center gap-4">
                    <skill.icon className={`text-4xl bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`} />
                    <div className="flex-1">
                      <h4 className="text-white font-semibold text-lg">{skill.name}</h4>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Tools & Others */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              {dictionary.skills.categories.tools}
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.tools.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all hover:scale-105"
                >
                  <div className="flex items-center gap-4">
                    <skill.icon className={`text-4xl bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`} />
                    <div className="flex-1">
                      <h4 className="text-white font-semibold text-lg">{skill.name}</h4>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
