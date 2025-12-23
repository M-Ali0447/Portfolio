import type { Locale } from '@/lib/i18n';
import { dictionaryCache } from './cache';

const dictionaries = {
  en: () => import('./en.json').then((module) => module.default),
  uz: () => import('./uz.json').then((module) => module.default),
  ru: () => import('./ru.json').then((module) => module.default),
};

const amineDictionaries = {
  en: () => import('./amine-en.json').then((module) => module.default),
  uz: () => import('./amine-en.json').then((module) => module.default),
  ru: () => import('./amine-en.json').then((module) => module.default),
};

/**
 * Get dictionary with caching for optimal performance
 * - First call: loads and caches
 * - Subsequent calls: instant retrieval from cache
 * - Target: <100ms language switching
 * - Fallback to English if locale not found
 */
export const getDictionary = async (locale: Locale) => {
  try {
    const dict = await dictionaryCache.get(locale, dictionaries[locale]);
    if (!dict) {
      console.warn(`Dictionary not found for locale: ${locale}, falling back to English`);
      return dictionaryCache.get('en', dictionaries['en']);
    }
    return dict;
  } catch (error) {
    console.error(`Error loading dictionary for locale: ${locale}`, error);
    // Fallback to English
    return dictionaryCache.get('en', dictionaries['en']);
  }
};

/**
 * Get Amine dictionary with caching
 */
export const getAmineDictionary = async (locale: Locale) => {
  return dictionaryCache.get(locale, amineDictionaries[locale]);
};

/**
 * Prefetch dictionary for a specific locale
 * Use this on language button hover for instant switching
 */
export const prefetchDictionary = async (locale: Locale) => {
  return dictionaryCache.prefetch(locale, dictionaries[locale]);
};
