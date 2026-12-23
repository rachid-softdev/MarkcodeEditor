export const defaultLocale = 'fr' as const;
export const locales = ['en', 'fr', 'us', 'es'] as const;

export type Locale = (typeof locales)[number];

export const languageNames: Record<Locale, string> = {
  en: 'English (UK)',
  fr: 'Français',
  us: 'English (US)',
  es: 'Español',
};
