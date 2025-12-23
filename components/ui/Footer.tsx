'use client';

import { FaHeart, FaGithub, FaTelegram, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';

interface FooterProps {
  dictionary: any;
}

export default function Footer({ dictionary }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/M-Ali0447', label: 'GitHub' },
    { icon: FaTelegram, href: 'https://t.me/M_0447', label: 'Telegram' },
    { icon: FaEnvelope, href: 'mailto:muhammadalitolqinboyev22@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="relative py-12 md:py-16 bg-gradient-to-t from-slate-950 via-slate-900 to-slate-900/50 backdrop-blur-sm border-t-2 border-white/10">
      {/* Animated top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Branding */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
              {dictionary?.footer?.title}
            </h3>
            <p className="text-gray-400 text-sm md:text-base">
              {dictionary?.footer?.subtitle}
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center gap-4"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 md:p-4 rounded-lg bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all group"
                aria-label={link.label}
              >
                <link.icon className="text-xl md:text-2xl text-white group-hover:text-blue-400 transition-colors" />
              </motion.a>
            ))}
          </motion.div>

          {/* Creator Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-3"
          >
            <p className="flex flex-wrap items-center justify-center gap-2 text-base md:text-lg">
              <span className="text-gray-300">{dictionary?.footer?.creator}</span>
              <span className="text-white font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                {dictionary?.footer?.creatorName}
              </span>
            </p>
            <p className="flex items-center justify-center gap-2 text-gray-400 text-sm md:text-base">
              {dictionary?.footer?.madeWith} <FaHeart className="text-red-500 animate-pulse" />
            </p>
          </motion.div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-6"></div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-500 text-xs md:text-sm space-y-1"
          >
            <p>© {currentYear} {dictionary?.footer?.creatorName}. {dictionary?.footer?.rights}.</p>
            <p className="text-xs">{dictionary?.footer?.builtWith}</p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
