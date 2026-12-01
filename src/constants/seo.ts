import type { LanguageCode } from '../types/story';

export const CANONICAL_ORIGIN = 'https://cuentocue.bastelar.com';

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  bcp47: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', nativeName: 'English', bcp47: 'en-US', dir: 'ltr' },
  { code: 'es', nativeName: 'Español', bcp47: 'es-ES', dir: 'ltr' },
  { code: 'fr', nativeName: 'Français', bcp47: 'fr-FR', dir: 'ltr' },
  { code: 'de', nativeName: 'Deutsch', bcp47: 'de-DE', dir: 'ltr' },
  { code: 'pt', nativeName: 'Português', bcp47: 'pt-PT', dir: 'ltr' },
  { code: 'ar', nativeName: 'العربية', bcp47: 'ar-SA', dir: 'rtl' },
  { code: 'hi', nativeName: 'हिन्दी', bcp47: 'hi-IN', dir: 'ltr' },
  { code: 'ru', nativeName: 'Русский', bcp47: 'ru-RU', dir: 'ltr' },
  { code: 'zh', nativeName: '中文', bcp47: 'zh-CN', dir: 'ltr' },
  { code: 'ja', nativeName: '日本語', bcp47: 'ja-JP', dir: 'ltr' },
];

export function isSupportedLanguage(value: string | null | undefined): value is LanguageCode {
  if (!value) return false;
  return SUPPORTED_LANGUAGES.some((item) => item.code === value);
}

export function getCanonicalUrl(lang: LanguageCode): string {
  if (lang === 'en') {
    return `${CANONICAL_ORIGIN}/`;
  }
  return `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function getLanguageMeta(lang: LanguageCode): LanguageMeta {
  return SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];
}
