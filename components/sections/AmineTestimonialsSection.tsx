'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaStar, FaQuoteLeft } from 'react-icons/fa';

interface AmineTestimonialsSectionProps {
  dictionary: any;
}

export default function AmineTestimonialsSection({ dictionary }: AmineTestimonialsSectionProps) {
  const testimonials = dictionary.testimonials;
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.items.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.items.length) % testimonials.items.length);
  };

  const currentTestimonial = testimonials.items[currentIndex];

  return (
    <section className="relative py-24 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [180, 0, 180],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
      />

      <div className="relative container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            {testimonials.title}
          </h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            {testimonials.subtitle}
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Main Testimonial Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border-2 border-white/20 shadow-2xl"
              >
                {/* Quote Icon */}
                <div className="mb-8">
                  <FaQuoteLeft className="text-6xl text-blue-300/50" />
                </div>

                {/* Rating Stars */}
                <div className="flex gap-2 mb-6">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-2xl" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-xl md:text-2xl text-white leading-relaxed mb-8 font-light">
                  "{currentTestimonial.text}"
                </p>

                {/* Client Info */}
                <div className="flex items-center gap-6">
                  {/* Avatar */}
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                    {currentTestimonial.name.charAt(0)}
                  </div>
                  
                  {/* Details */}
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-1">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-blue-200 text-lg">
                      {currentTestimonial.role}
                    </p>
                    <p className="text-blue-300 text-sm font-semibold mt-1">
                      {currentTestimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 pointer-events-none">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="pointer-events-auto w-14 h-14 bg-white/20 backdrop-blur-md border-2 border-white/30 rounded-full flex items-center justify-center text-white text-xl hover:bg-white/30 transition-all shadow-lg"
              >
                <FaChevronLeft />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="pointer-events-auto w-14 h-14 bg-white/20 backdrop-blur-md border-2 border-white/30 rounded-full flex items-center justify-center text-white text-xl hover:bg-white/30 transition-all shadow-lg"
              >
                <FaChevronRight />
              </motion.button>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.items.map((_: any, index: number) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-12 bg-white'
                    : 'w-3 bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <a
              href="#all-testimonials"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-900 font-bold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              {testimonials.viewAll}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
