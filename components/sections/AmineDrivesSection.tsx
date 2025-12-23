'use client';

import { motion } from 'framer-motion';
import { FaCode, FaGraduationCap, FaTrophy } from 'react-icons/fa';

interface AmineDrivesSectionProps {
  dictionary: any;
}

export default function AmineDrivesSection({ dictionary: AmineHeroSectionProps }: AmineDrivesSectionProps) {
  const drives = AmineHeroSectionProps.drives;

  const columns = [
    {
      icon: <FaCode className="text-5xl text-blue-600" />,
      title: drives.languages.title,
      items: drives.languages.items,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50',
    },
    {
      icon: <FaGraduationCap className="text-5xl text-purple-600" />,
      title: drives.education.title,
      items: drives.education.items,
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50',
    },
    {
      icon: <FaTrophy className="text-5xl text-green-600" />,
      title: drives.achievements.title,
      items: drives.achievements.items,
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50',
    },
  ];

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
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
            {drives.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {drives.subtitle}
          </p>
        </motion.div>

        {/* Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {columns.map((column, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative"
            >
              {/* Card */}
              <div className={`relative h-full bg-gradient-to-br ${column.bgGradient} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 hover:border-gray-300 hover:-translate-y-2`}>
                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${column.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`} />
                
                {/* Content */}
                <div className="relative">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="mb-6 inline-block p-4 bg-white rounded-2xl shadow-md"
                  >
                    {column.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${column.gradient} bg-clip-text text-transparent`}>
                    {column.title}
                  </h3>

                  {/* Items List */}
                  <ul className="space-y-3">
                    {column.items.map((item: string, itemIndex: number) => (
                      <motion.li
                        key={itemIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.2 + itemIndex * 0.05 }}
                        className="flex items-start gap-3 text-gray-700 group/item"
                      >
                        <span className={`mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r ${column.gradient} flex-shrink-0 group-hover/item:scale-150 transition-transform`} />
                        <span className="text-sm leading-relaxed group-hover/item:text-gray-900 transition-colors">
                          {item}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${column.gradient} rounded-b-3xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
