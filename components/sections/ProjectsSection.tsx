'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';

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

  // Real projects data
  const projects: Project[] = [
    {
      id: 1,
      title: 'AgroYordam',
      description: 'AI-powered assistant for farmers and gardeners. Provides intelligent recommendations for crop management, pest control, and agricultural best practices.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'AI Integration'],
      category: 'AI & Tools',
      demoUrl: '/projects/AgroYordam.html',
      githubUrl: 'https://github.com/M-Ali0447/AgroYordam',
    },
    {
      id: 2,
      title: 'CleanPro',
      description: 'Professional cleaning services platform. Book home cleaning, office maintenance, and specialized cleaning services with ease.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Service Booking'],
      category: 'Services',
      demoUrl: '#',
      githubUrl: 'https://github.com/M-Ali0447/CleanPro',
    },
    {
      id: 3,
      title: 'ElektroTexnika',
      description: 'Modern e-commerce platform for electronic devices and appliances. Features product catalog, shopping cart, and secure checkout.',
      technologies: ['HTML5', 'CSS3', 'E-commerce'],
      category: 'E-commerce',
      demoUrl: '/projects/elektron-dokon.html',
      githubUrl: 'https://github.com/M-Ali0447/electron-shop',
    },
    {
      id: 4,
      title: "Synergy",
      description: 'Educational management system for teachers. View class schedules, manage student attendance, track student information, and monitor academic progress in one platform.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Student Management'],
      category: 'Education',
      demoUrl: '#',
      githubUrl: 'https://github.com/M-Ali0447/synergy',
    },
    {
      id: 5,
      title: 'Premium Ship Travel',
      description: 'Luxury cruise and yacht booking platform. Explore premium maritime adventures and book unforgettable sea voyages.',
      technologies: ['HTML5', 'CSS3', 'Booking System'],
      category: 'Travel & Tourism',
      demoUrl: '/projects/ship.html',
      githubUrl: 'https://github.com/M-Ali0447/ship-site',
    },
    {
      id: 6,
      title: 'Event Calendar',
      description: 'Interactive event management system. Create, manage, and discover local events with a beautiful calendar interface.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Calendar API'],
      category: 'AI & Tools',
      demoUrl: '/projects/calendar.html',
      githubUrl: 'https://github.com/M-Ali0447/-',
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
            {dictionary?.projects?.title || "Projects"}
          </h2>
          <p className="text-gray-400 text-lg">{dictionary?.projects?.subtitle || ""}</p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mt-4" />
        </motion.div>


        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {projects.map((project, index) => (
              <motion.a
                key={project.id}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative cursor-pointer block"
              >
                {/* Glassmorphism Card */}
                <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-blue-500/50 transition-all duration-300 h-full hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <FaGithub className="text-gray-400 group-hover:text-blue-400 transition-colors text-xl flex-shrink-0 ml-2" />
                    </div>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3">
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
                      {project.technologies.length > 3 && (
                        <span className="px-3 py-1 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <div className="flex items-center gap-2 text-white font-semibold">
                      <FaGithub className="text-xl" />
                      <span>{dictionary.projects.sourceCode}</span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
