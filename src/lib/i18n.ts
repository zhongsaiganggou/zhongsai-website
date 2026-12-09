import { createContext, useContext } from 'react';
import { TRANSLATIONS, type TranslationKey } from '@/lib/translations';

// 站点语言: en (默认, 国际市场) / zh (中文)
export type Lang = 'en' | 'zh';

export const LANG_KEY = 'zhongsai_lang';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}

// 页面级 UI 文案翻译 hook
export function useT() {
  const { lang } = useLanguage();
  return (key: TranslationKey): string => TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key];
}
