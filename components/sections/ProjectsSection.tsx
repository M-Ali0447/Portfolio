'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';
import { useInView } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiX } from 'react-icons/hi';

interface ProjectsSectionProps {
  dictionary: any;
}

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  demoUrl: string;
  githubUrl: string;
}

export default function ProjectsSection({ dictionary }: ProjectsSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  // Real projects data
  const projects: Project[] = [
    {
      id: 1,
      title: 'AgroYordam',
      description: 'AI-powered assistant for farmers and gardeners. Provides intelligent recommendations for crop management, pest control, and agricultural best practices.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'AI Integration'],
      category: 'AI & Tools',
      demoUrl: '/projects/AgroYordam.html',
      githubUrl: 'https://github.com/M-Ali0447/agroyordam',
    },
    {
      id: 2,
      title: 'AutoTravel',
      description: 'Premium car rental and travel adventure platform. Browse luxury vehicles, plan road trips, and book amazing automotive experiences.',
      
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      category: 'Travel & Tourism',
      demoUrl: '/projects/autotravel.html',
      githubUrl: 'https://github.com/M-Ali0447/autotravel',
    },
    {
      id: 3,
      title: 'ElektroTexnika',
      description: 'Modern e-commerce platform for electronic devices and appliances. Features product catalog, shopping cart, and secure checkout.',
      
      technologies: ['HTML5', 'CSS3', 'E-commerce'],
      category: 'E-commerce',
      demoUrl: '/projects/elektron-dokon.html',
      githubUrl: 'https://github.com/M-Ali0447/elektrotexnika',
    },
    {
      id: 4,
      title: "O'yinchoqlar Do'koni",
      description: 'Online toy store specializing in soft toys and children\'s products. Beautiful product showcase with detailed information.',
      
      technologies: ['HTML5', 'CSS3', 'Product Catalog'],
      category: 'E-commerce',
      demoUrl: '/projects/oyinchoqlar.html',
      githubUrl: 'https://github.com/M-Ali0447/oyinchoqlar',
    },
    {
      id: 5,
      title: 'Premium Ship Travel',
      description: 'Luxury cruise and yacht booking platform. Explore premium maritime adventures and book unforgettable sea voyages.',
      
      technologies: ['HTML5', 'CSS3', 'Booking System'],
      category: 'Travel & Tourism',
      demoUrl: '/projects/ship.html',
      githubUrl: 'https://github.com/M-Ali0447/ship-travel',
    },
    {
      id: 6,
      title: 'Event Calendar',
      description: 'Interactive event management system. Create, manage, and discover local events with a beautiful calendar interface.',
      
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Calendar API'],
      category: 'AI & Tools',
      demoUrl: '/projects/calendar.html',
      githubUrl: 'https://github.com/M-Ali0447/event-calendar',
    },
  ];


  return (
    <section id="projects" className="py-20 bg-slate-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {dictionary.projects.title}
          </h2>
          <p className="text-gray-400 text-lg">{dictionary.projects.subtitle}</p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mt-4" />
        </motion.div>


        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative cursor-pointer"
                onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
              >
                {/* Glassmorphism Card */}
                <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all duration-300 h-full">
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {dictionary.projects.viewDetails}
                    </span>
                  </div>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {expandedProject === project.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 p-4 bg-slate-800/50 rounded-lg border border-white/10">
                        <p className="text-gray-300 mb-4 leading-relaxed">
                          {project.description}
                        </p>

                        <div className="mb-4">
                          <h4 className="text-white font-semibold mb-2">
                            {dictionary.projects.technologies}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 rounded-lg bg-blue-500/20 text-blue-300 border border-blue-500/30"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <a
                            href={project.githubUrl}
                            className="flex-1 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold text-center hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
                          >
                            <FaGithub />
                            {dictionary.projects.sourceCode}
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
