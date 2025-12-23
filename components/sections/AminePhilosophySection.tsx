'use client';

import { motion } from 'framer-motion';
import { FaSearch, FaBolt, FaSync } from 'react-icons/fa';

interface AminePhilosophySectionProps {
  dictionary: any;
}

export default function AminePhilosophySection({ dictionary }: AminePhilosophySectionProps) {
  const philosophy = dictionary.philosophy;

  const principles = [
    {
      icon: <FaSearch className="text-4xl" />,
      title: philosophy.principles.design.title,
      description: philosophy.principles.design.description,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <FaBolt className="text-4xl" />,
      title: philosophy.principles.performance.title,
      description: philosophy.principles.performance.description,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: <FaSync className="text-4xl" />,
      title: philosophy.principles.agile.title,
      description: philosophy.principles.agile.description,
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 overflow-hidden">
      {/* Animated Background Circles */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute top-0 right-0 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl"
      />

      <div className="relative container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full text-blue-700 font-semibold text-sm border border-blue-200">
                  {philosophy.title}
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent leading-tight">
                {philosophy.subtitle}
              </h2>

              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                {philosophy.description}
              </p>

              {/* Three Principles */}
              <div className="space-y-6">
                {principles.map((principle, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="group"
                  >
                    <div className="flex items-start gap-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-gray-300 hover:-translate-x-2">
                      <div className={`p-3 bg-gradient-to-r ${principle.gradient} rounded-xl text-white flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        {principle.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {principle.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Side - 3D Illustration/Animation */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-square">
                {/* Central Circle */}
                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-64 h-64 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full opacity-20 blur-2xl" />
                </motion.div>

                {/* Orbiting Elements */}
                {[0, 120, 240].map((rotation, index) => (
                  <motion.div
                    key={index}
                    animate={{
                      rotate: 360 + rotation,
                    }}
                    transition={{
                      duration: 15,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="absolute inset-0"
                    style={{
                      transformOrigin: 'center',
                    }}
                  >
                    <div
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-400 rounded-2xl shadow-2xl flex items-center justify-center"
                      style={{
                        transform: `rotate(-${360 + rotation}deg)`,
                      }}
                    >
                      {principles[index].icon}
                    </div>
                  </motion.div>
                ))}

                {/* Center Logo/Icon */}
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl shadow-2xl flex items-center justify-center text-white text-5xl font-bold">
                    A
                  </div>
                </motion.div>

                {/* Floating Particles */}
                {[...Array(6)].map((_, index) => (
                  <motion.div
                    key={`particle-${index}`}
                    animate={{
                      y: [0, -30, 0],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: 3 + index,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                    className="absolute w-3 h-3 bg-blue-500 rounded-full"
                    style={{
                      left: `${20 + index * 15}%`,
                      top: `${10 + index * 12}%`,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
