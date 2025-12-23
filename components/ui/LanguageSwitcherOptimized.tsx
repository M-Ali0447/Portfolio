'use client';

import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { locales, localeNames, type Locale } from '@/lib/i18n';
import { MdLanguage } from 'react-icons/md';

export default function LanguageSwitcherOptimized({ currentLang }: { currentLang: Locale }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPrefetching, setIsPrefetching] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  const switchLanguage = (newLang: Locale) => {
    const segments = pathname.split('/');
    segments[1] = newLang;
    const newPath = segments.join('/');
    
    // Instant navigation with prefetched content
    router.push(newPath);
    setIsOpen(false);
  };

  // Intelligent prefetching on hover
  const handleHover = (lang: Locale) => {
    if (lang === currentLang || isPrefetching === lang) return;
    
    setIsPrefetching(lang);
    const segments = pathname.split('/');
    segments[1] = lang;
    const prefetchPath = segments.join('/');
    
    // Prefetch the language page
    router.prefetch(prefetchPath);
  };

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Change language"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <MdLanguage className="text-xl" aria-hidden="true" />
        <span className="text-sm font-medium">{currentLang.toUpperCase()}</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 right-0 w-40 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 overflow-hidden shadow-xl"
            role="menu"
            aria-label="Language options"
          >
            {locales.map((locale) => (
              <button
                key={locale}
                onClick={() => switchLanguage(locale)}
                onMouseEnter={() => handleHover(locale)}
                className={`w-full px-4 py-2 text-left hover:bg-white/20 transition-colors flex items-center justify-between ${
                  locale === currentLang ? 'bg-white/10' : ''
                }`}
                role="menuitem"
                aria-current={locale === currentLang ? 'true' : undefined}
              >
                <span className="text-sm font-medium">{localeNames[locale]}</span>
                {locale === currentLang && (
                  <span className="text-blue-400" aria-label="Current language">✓</span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prefetch indicator (optional, for debugging) */}
      {isPrefetching && process.env.NODE_ENV === 'development' && (
        <span className="absolute -top-6 right-0 text-xs text-blue-400">
          Prefetching {isPrefetching}...
        </span>
      )}
    </div>
  );
}
