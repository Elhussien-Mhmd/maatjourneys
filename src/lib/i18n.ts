import en from '../locales/en.json';
import ar from '../locales/ar.json';
import fr from '../locales/fr.json';
import de from '../locales/de.json';
import es from '../locales/es.json';
import it from '../locales/it.json';
import ru from '../locales/ru.json';
import zh from '../locales/zh.json';
import ja from '../locales/ja.json';
import pt from '../locales/pt.json';

export const LOCALES = [
  'en',
  'ar',
  'fr',
  'de',
  'es',
  'it',
  'ru',
  'zh',
  'ja',
  'pt',
] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const EXPLORE_LABELS: Record<Locale, string> = {
  en: 'Explore',
  ar: 'استكشف',
  fr: 'Explorer',
  de: 'Entdecken',
  es: 'Explorar',
  it: 'Esplora',
  ru: 'Обзор',
  zh: '探索',
  ja: '探す',
  pt: 'Explorar',
};

export interface LocaleMeta {
  code: Locale;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  bcp47: string;
  defaultCurrency: 'USD' | 'EGP' | 'EUR';
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr', bcp47: 'en-US', defaultCurrency: 'USD' },
  ar: { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl', bcp47: 'ar-EG', defaultCurrency: 'EGP' },
  fr: { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr', bcp47: 'fr-FR', defaultCurrency: 'EUR' },
  de: { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', bcp47: 'de-DE', defaultCurrency: 'EUR' },
  es: { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr', bcp47: 'es-ES', defaultCurrency: 'EUR' },
  it: { code: 'it', name: 'Italian', nativeName: 'Italiano', dir: 'ltr', bcp47: 'it-IT', defaultCurrency: 'EUR' },
  ru: { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr', bcp47: 'ru-RU', defaultCurrency: 'USD' },
  zh: { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr', bcp47: 'zh-CN', defaultCurrency: 'USD' },
  ja: { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr', bcp47: 'ja-JP', defaultCurrency: 'USD' },
  pt: { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr', bcp47: 'pt-BR', defaultCurrency: 'USD' },
};

export type TranslationDict = typeof en;

const DICTS: Record<Locale, TranslationDict> = {
  en,
  ar,
  fr,
  de,
  es,
  it,
  ru,
  zh,
  ja,
  pt,
};

export function isLocale(value: string | undefined): value is Locale {
  return Boolean(value && (LOCALES as readonly string[]).includes(value));
}

export function getLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function getTranslations(lang: Locale): TranslationDict {
  return DICTS[lang] ?? DICTS.en;
}

export function getDir(lang: Locale): 'ltr' | 'rtl' {
  return LOCALE_META[lang].dir;
}

export const BASE_URL = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

export function withBase(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_URL}${clean}`;
}

export function localizePath(path: string, lang: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') return withBase(`/${lang}/`);
  return withBase(`/${lang}${clean.endsWith('/') ? clean : `${clean}/`}`);
}

export function switchLocalePath(pathname: string, targetLang: Locale): string {
  const withoutBase =
    BASE_URL && pathname.startsWith(BASE_URL)
      ? pathname.slice(BASE_URL.length) || '/'
      : pathname;
  const segments = withoutBase.split('/').filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) {
    segments[0] = targetLang;
    return withBase(`/${segments.join('/')}/`);
  }
  return localizePath(withoutBase, targetLang);
}

export function getLocalizedText(
  map: Partial<Record<Locale, string>> & { en: string },
  lang: Locale,
): string {
  return map[lang] || map.en;
}

