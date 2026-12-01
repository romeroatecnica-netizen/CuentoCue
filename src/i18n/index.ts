import { isSupportedLanguage } from '../constants/seo';
import type { LanguageCode } from '../types/story';
import { ar, hi, ru } from './locales/ar_hi_ru';
import { en, es } from './locales/en_es';
import { de, fr, pt } from './locales/fr_de_pt';
import { ja, zh } from './locales/zh_ja';
import type { TranslationBundle } from './types';

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en,
  es,
  fr,
  de,
  pt,
  ar,
  hi,
  ru,
  zh,
  ja,
};

export const LANG_STORAGE_KEY = 'cuentocue_lang';

export function detectInitialLanguage(hashLang?: string | null): LanguageCode {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (isSupportedLanguage(queryLang)) {
    return queryLang;
  }

  if (isSupportedLanguage(hashLang)) {
    return hashLang;
  }

  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isSupportedLanguage(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }

  const navLang = (window.navigator.language || 'en').slice(0, 2).toLowerCase();
  if (isSupportedLanguage(navLang)) {
    return navLang;
  }

  return 'en';
}
