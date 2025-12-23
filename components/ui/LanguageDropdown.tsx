'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { type Locale } from '@/lib/i18n';
import { HiChevronDown } from 'react-icons/hi';

interface LanguageDropdownProps {
  lang: Locale;
}

export default function LanguageDropdown({ lang }: LanguageDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const languages = [
    { code: 'uz' as Locale, flag: '🇺🇿', name: "O'zbek" },
    { code: 'en' as Locale, flag: '🇺🇸', name: 'English' },
    { code: 'ru' as Locale, flag: '🇷🇺', name: 'Русский' },
  ];

  const currentLanguage = languages.find(l => l.code === lang) || languages[1];

  const handleLanguageChange = (langCode: string) => {
    router.push(`/${langCode}`);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Dropdown Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-xl shadow-blue-500/40 border-2 border-white/40 hover:shadow-2xl hover:shadow-blue-500/60 transition-all duration-300"
      >
        <span className="text-xl">{currentLanguage.flag}</span>
        <span className="hidden sm:inline text-white font-semibold">{currentLanguage.name}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <HiChevronDown className="text-white text-lg" />
        </motion.div>
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-[9998]"
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown Content */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-48 bg-slate-900/98 backdrop-blur-2xl rounded-xl border-2 border-white/20 shadow-2xl overflow-hidden z-[99999]"
            >
              {languages.map((language, index) => (
                <motion.button
                  key={language.code}
                  onClick={() => handleLanguageChange(language.code)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-300 ${
                    lang === language.code
                      ? 'bg-gradient-to-r from-blue-500/30 to-purple-500/30 text-white'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="text-2xl">{language.flag}</span>
                  <span className="font-medium">{language.name}</span>
                  {lang === language.code && (
                    <span className="ml-auto text-blue-400">✓</span>
                  )}
                </motion.button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
