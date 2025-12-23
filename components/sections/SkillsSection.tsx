'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { FaNodeJs, FaGitAlt, FaHtml5, FaCss3Alt, FaJs } from 'react-icons/fa';
import { SiNextdotjs, SiPostgresql, SiFigma } from 'react-icons/si';

interface SkillsSectionProps {
  dictionary: any;
}

export default function SkillsSection({ dictionary }: SkillsSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skills = {
    frontend: [
      { name: 'Next.js', icon: SiNextdotjs, gradient: 'from-gray-600 via-gray-700 to-black', glow: 'shadow-gray-500/50' },
      { name: 'HTML5', icon: FaHtml5, gradient: 'from-orange-500 via-orange-600 to-red-600', glow: 'shadow-orange-500/50' },
      { name: 'CSS3', icon: FaCss3Alt, gradient: 'from-blue-400 via-blue-500 to-blue-700', glow: 'shadow-blue-500/50' },
      { name: 'JavaScript', icon: FaJs, gradient: 'from-yellow-400 via-yellow-500 to-yellow-600', glow: 'shadow-yellow-500/50' },
    ],
    backend: [
      { name: 'Node.js', icon: FaNodeJs, gradient: 'from-green-500 via-green-600 to-green-800', glow: 'shadow-green-500/50' },
      { name: 'PostgreSQL', icon: SiPostgresql, gradient: 'from-blue-500 via-indigo-600 to-blue-700', glow: 'shadow-blue-500/50' },
    ],
    tools: [
      { name: 'Git', icon: FaGitAlt, gradient: 'from-orange-500 via-red-500 to-red-700', glow: 'shadow-orange-500/50' },
      { name: 'Figma', icon: SiFigma, gradient: 'from-purple-400 via-pink-500 to-rose-600', glow: 'shadow-purple-500/50' },
    ],
  };

  const renderSkillCard = (skill: any, index: number, delay: number) => (
    <motion.div
      key={skill.name}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.6,
        delay: delay + index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{
        scale: 1.08,
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      className="group relative"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Glow effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${skill.gradient} rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500 ${skill.glow}`} />

      {/* Card */}
      <div className={`relative p-8 rounded-2xl bg-gradient-to-br ${skill.gradient} overflow-hidden`}>
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.3),transparent)]" />
        </div>

        {/* Content */}
        <div className="relative flex flex-col items-center gap-4">
          {/* Icon with animation */}
          <motion.div
            animate={{
              rotateY: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="text-6xl text-white drop-shadow-2xl"
          >
            <skill.icon />
          </motion.div>

          {/* Skill name */}
          <h4 className="text-xl font-bold text-white drop-shadow-lg text-center">
            {skill.name}
          </h4>

          {/* Decorative line */}
          <motion.div
            className="w-16 h-1 bg-white/50 rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 64 } : {}}
            transition={{ duration: 0.8, delay: delay + index * 0.1 + 0.3 }}
          />
        </div>

        {/* Shine effect on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />

      {/* Animated background circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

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
          {/* Frontend and Backend Side by Side */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Frontend Skills */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-3xl font-bold text-white mb-8 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                {dictionary?.skills?.categories?.frontend || "Frontend"}
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {skills.frontend.map((skill, index) => renderSkillCard(skill, index, 0.3))}
              </div>
            </motion.div>

            {/* Backend Skills */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-3xl font-bold text-white mb-8 text-center bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                {dictionary?.skills?.categories?.backend || "Backend"}
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {skills.backend.map((skill, index) => renderSkillCard(skill, index, 0.5))}
              </div>
            </motion.div>
          </div>

          {/* Tools & Others */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h3 className="text-3xl font-bold text-white mb-8 text-center bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
              {dictionary?.skills?.categories?.tools || "Tools"}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {skills.tools.map((skill, index) => renderSkillCard(skill, index, 0.7))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
