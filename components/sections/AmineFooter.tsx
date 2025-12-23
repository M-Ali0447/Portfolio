'use client';

import { motion } from 'framer-motion';
import { FaHeart, FaGithub } from 'react-icons/fa';

interface AmineFooterProps {
  dictionary: any;
}

export default function AmineFooter({ dictionary }: AmineFooterProps) {
  const footer = dictionary.footer;

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.1, 0.2],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
      />

      <div className="relative container mx-auto px-6 py-16">

        {/* Footer Content */}
        <div className="text-center">
          {/* Tagline */}
          <p className="text-blue-200 mb-4 text-lg italic">
            "{footer.tagline}"
          </p>
          
          {/* GitHub Link */}
          <div className="mb-6">
            <a
              href={footer.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-xl text-white hover:bg-white/20 hover:border-white/40 transition-all"
            >
              <FaGithub className="text-xl" />
              <span className="font-semibold">{footer.github}</span>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-blue-300 mb-4">
            {footer.copyright}
          </p>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a
              href="#privacy"
              className="text-blue-200 hover:text-white transition-colors hover:underline"
            >
              {footer.privacy}
            </a>
            <a
              href="#terms"
              className="text-blue-200 hover:text-white transition-colors hover:underline"
            >
              {footer.terms}
            </a>
          </div>
        </div>

        {/* Made with Love */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-8 pt-8 border-t border-white/10"
        >
          <p className="text-sm text-blue-200 flex items-center justify-center gap-2">
            Made with <FaHeart className="text-red-500 animate-pulse" /> using Next.js & TypeScript
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
