import type { Locale } from '@/lib/i18n';

/**
 * Client-side dictionary cache for instant language switching
 * Caches loaded dictionaries in memory for <100ms language switches
 */

type Dictionary = Record<string, any>;

class DictionaryCache {
  private cache: Map<Locale, Dictionary> = new Map();
  private loading: Map<Locale, Promise<Dictionary>> = new Map();

  async get(locale: Locale, loader: () => Promise<Dictionary>): Promise<Dictionary> {
    // Return from cache if available
    if (this.cache.has(locale)) {
      return this.cache.get(locale)!;
    }

    // If currently loading, return the existing promise
    if (this.loading.has(locale)) {
      return this.loading.get(locale)!;
    }

    // Start loading
    const loadingPromise = loader().then((dict) => {
      this.cache.set(locale, dict);
      this.loading.delete(locale);
      return dict;
    });

    this.loading.set(locale, loadingPromise);
    return loadingPromise;
  }

  /**
   * Prefetch a dictionary for instant access later
   */
  async prefetch(locale: Locale, loader: () => Promise<Dictionary>): Promise<void> {
    if (!this.cache.has(locale) && !this.loading.has(locale)) {
      await this.get(locale, loader);
    }
  }

  /**
   * Clear cache (useful for memory management)
   */
  clear(): void {
    this.cache.clear();
    this.loading.clear();
  }

  /**
   * Get cache size
   */
  size(): number {
    return this.cache.size;
  }
}

// Singleton instance
export const dictionaryCache = new DictionaryCache();

/**
 * Prefetch dictionaries for all locales on initial load
 */
export async function prefetchAllDictionaries() {
  if (typeof window === 'undefined') return;

  const locales: Locale[] = ['en', 'uz', 'ru'];
  
  const loaders = {
    en: () => import('./en.json').then((m) => m.default),
    uz: () => import('./uz.json').then((m) => m.default),
    ru: () => import('./ru.json').then((m) => m.default),
  };

  // Prefetch all in parallel
  await Promise.all(
    locales.map((locale) => 
      dictionaryCache.prefetch(locale, loaders[locale])
    )
  );
}
