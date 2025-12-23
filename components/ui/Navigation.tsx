'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type Locale } from '@/lib/i18n';

interface NavigationProps {
  lang: Locale;
  dictionary: any;
}

export default function Navigation({ lang, dictionary }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (newLang: Locale) => {
    if (typeof window === 'undefined') return;
    const scrollPosition = window.scrollY;
    const currentPath = window.location.pathname;
    const pathSegments = currentPath.split('/').filter(Boolean);

    // Remove current language from path if exists
    const pathWithoutLang = pathSegments.slice(1).join('/');
    const newPath = `/${newLang}${pathWithoutLang ? '/' + pathWithoutLang : ''}`;

    router.push(newPath);
    setTimeout(() => {
      window.scrollTo({ top: scrollPosition, behavior: 'instant' });
    }, 100);
  };

  const navItems = [
    { href: '#home', label: dictionary?.nav?.home || 'Home' },
    { href: '#about', label: dictionary?.nav?.about || 'About' },
    { href: '#projects', label: dictionary?.nav?.projects || 'Projects' },
    { href: '#skills', label: dictionary?.nav?.skills || 'Skills' },
    { href: '#experience', label: dictionary?.nav?.experience || 'Experience' },
    { href: '#contact', label: dictionary?.nav?.contact || 'Contact' },
  ];

  return (
    <>
      {/* Glass Morphism Smart Header - ALWAYS VISIBLE AT TOP */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`
          sticky top-0 left-0 right-0 z-[10000]
          transition-all duration-500 ease-out
        `}
      >
        <nav
          className={`
            relative overflow-hidden w-full
            transition-all duration-500 ease-out
            ${isScrolled ? 'py-3' : 'py-4'}
            backdrop-blur-2xl
            border-b-2 border-white/20
            ${isScrolled 
              ? 'bg-slate-900/95 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]' 
              : 'bg-slate-900/80 shadow-[0_4px_16px_0_rgba(0,0,0,0.3)]'
            }
            hover:shadow-[0_8px_40px_0_rgba(59,130,246,0.3)]
            hover:border-white/30
            group
          `}
        >
          {/* Animated Gradient Border */}
          <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
          
          <div className="relative container mx-auto px-6 flex items-center justify-between">
            
            {/* Logo with Enhanced 3D Effect */}
            <Link href={`/${lang}`} className="relative group/logo">
              <div className="absolute -inset-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-xl opacity-20 group-hover/logo:opacity-50 transition-all duration-500 animate-pulse" />
              <div className="relative px-6 py-2.5 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl leading-none flex items-center border border-white/20 group-hover/logo:border-white/40 transition-all duration-300 shadow-lg">
                <span className="font-bold text-2xl bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent group-hover/logo:scale-110 transition-transform duration-300 drop-shadow-lg">
                  Portfolio
                </span>
              </div>
            </Link>
            
            {/* Desktop Navigation with Enhanced Hover Effects */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="relative px-2 lg:px-5 py-2.5 text-gray-300 hover:text-white transition-all duration-300 group/link text-sm lg:text-base"
                >
                  <span className="relative z-10 font-semibold tracking-wide whitespace-nowrap">{item.label}</span>
                  {/* Gradient underline */}
                  <span className="absolute bottom-1 left-1 right-1 lg:left-3 lg:right-3 h-[3px] bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 scale-x-0 group-hover/link:scale-x-100 transition-transform duration-400 origin-left rounded-full shadow-lg shadow-purple-500/50" />
                  {/* Background glow */}
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-xl scale-0 group-hover/link:scale-100 transition-transform duration-300 blur-sm" />
                </motion.a>
              ))}
            </nav>
            
            {/* 3 ta alohida til tugmalari */}
            <div className="hidden md:flex items-center gap-2">
              <motion.button
                onClick={() => changeLanguage('uz')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  lang === 'uz'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'bg-slate-800/50 text-gray-300 hover:bg-slate-700/70 hover:text-white'
                }`}
              >
                🇺🇿 UZ
              </motion.button>

              <motion.button
                onClick={() => changeLanguage('en')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  lang === 'en'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'bg-slate-800/50 text-gray-300 hover:bg-slate-700/70 hover:text-white'
                }`}
              >
                🇺🇸 EN
              </motion.button>

              <motion.button
                onClick={() => changeLanguage('ru')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  lang === 'ru'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'bg-slate-800/50 text-gray-300 hover:bg-slate-700/70 hover:text-white'
                }`}
              >
                🇷🇺 RU
              </motion.button>
            </div>
            
            {/* Enhanced Mobile Menu */}
            <div className="md:hidden flex items-center space-x-2">
              {/* Mobile til tugmalari */}
              <div className="flex gap-1">
                <button
                  onClick={() => changeLanguage('uz')}
                  className={`px-2 py-1 text-xs rounded font-semibold ${
                    lang === 'uz' ? 'bg-blue-500 text-white' : 'bg-slate-700 text-gray-300'
                  }`}
                >
                  UZ
                </button>
                <button
                  onClick={() => changeLanguage('en')}
                  className={`px-2 py-1 text-xs rounded font-semibold ${
                    lang === 'en' ? 'bg-blue-500 text-white' : 'bg-slate-700 text-gray-300'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => changeLanguage('ru')}
                  className={`px-2 py-1 text-xs rounded font-semibold ${
                    lang === 'ru' ? 'bg-blue-500 text-white' : 'bg-slate-700 text-gray-300'
                  }`}
                >
                  RU
                </button>
              </div>
              
              {/* Enhanced Hamburger Menu Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="w-12 h-12 rounded-xl bg-slate-800/70 border-2 border-white/20 flex flex-col items-center justify-center space-y-1.5 hover:bg-slate-700/70 hover:border-white/40 transition-all shadow-lg hover:shadow-xl"
              >
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  className="w-6 h-0.5 bg-white rounded-full shadow-lg"
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  animate={isMobileMenuOpen ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
                  className="w-6 h-0.5 bg-white rounded-full shadow-lg"
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  className="w-6 h-0.5 bg-white rounded-full shadow-lg"
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </div>
            
          </div>
        </nav>

        {/* Enhanced Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, height: 'auto', y: 0, scale: 1 }}
              exit={{ opacity: 0, height: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="md:hidden mt-3 overflow-hidden"
            >
              <div className="bg-slate-900/95 backdrop-blur-2xl rounded-2xl border-2 border-white/20 shadow-2xl p-6">
                <div className="space-y-2">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.06 }}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-5 py-4 rounded-xl text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-purple-500/20 transition-all duration-300 font-semibold border border-transparent hover:border-white/20 shadow-sm hover:shadow-lg"
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
