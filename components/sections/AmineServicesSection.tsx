'use client';

import { motion } from 'framer-motion';
import { FaDesktop, FaMobileAlt, FaChartLine, FaEnvelope, FaArrowRight } from 'react-icons/fa';

interface AmineServicesSectionProps {
  dictionary: any;
}

export default function AmineServicesSection({ dictionary }: AmineServicesSectionProps) {
  const services = dictionary.services;

  const serviceIcons: { [key: string]: any } = {
    desktop: <FaDesktop className="text-5xl" />,
    mobile: <FaMobileAlt className="text-5xl" />,
    chart: <FaChartLine className="text-5xl" />,
    email: <FaEnvelope className="text-5xl" />,
  };

  const gradients = [
    'from-blue-500 to-cyan-500',
    'from-purple-500 to-pink-500',
    'from-green-500 to-emerald-500',
    'from-orange-500 to-red-500',
  ];

  return (
    <section id="services" className="relative py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-20 right-20 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            rotate: [180, 0, 180],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl"
        />
      </div>

      <div className="relative container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            {services.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {services.subtitle}
          </p>
        </motion.div>

        {/* Services Grid - Single Card */}
        <div className="flex justify-center max-w-4xl mx-auto">
          {services.items.map((service: any, index: number) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative w-full"
            >
              {/* Card */}
              <div className="relative h-full bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-gray-200 hover:border-gray-300 hover:-translate-y-2">
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`} />
                
                {/* Content */}
                <div className="relative">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`inline-block mb-6 p-5 bg-gradient-to-br ${gradients[index]} rounded-2xl text-white shadow-lg`}
                  >
                    {serviceIcons[service.icon]}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-3xl font-bold mb-6 text-gray-900">
                    {service.title}
                  </h3>

                  {/* Features List */}
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature: string, featureIndex: number) => (
                      <motion.li
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.15 + featureIndex * 0.05 }}
                        className="flex items-start gap-3 text-gray-700 group/item"
                      >
                        <span className={`mt-1 w-2 h-2 rounded-full bg-gradient-to-r ${gradients[index]} flex-shrink-0 group-hover/item:scale-150 transition-transform`} />
                        <span className="text-sm leading-relaxed group-hover/item:text-gray-900 transition-colors">
                          {feature}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${gradients[index]} text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300`}
                  >
                    {service.cta}
                    <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                </div>

                {/* Decorative Corner */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${gradients[index]} opacity-10 rounded-bl-full`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
