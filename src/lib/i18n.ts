import { createContext, useContext } from 'react';
import { TRANSLATIONS, type TranslationKey } from '@/lib/translations';

// 站点语言: en (默认, 国际市场) / zh (中文)
// 语言是 URL 的一部分（/en/... /zh/...），不再仅靠 localStorage 切换
export type Lang = 'en' | 'zh';

export const LANGS: Lang[] = ['en', 'zh'];
export const DEFAULT_LANG: Lang = 'en';

export const LANG_KEY = 'zhongsai_lang';

interface LanguageContextValue {
  lang: Lang;
  /** 切换语言：跳转到同一页面的另一种语言 URL */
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

/** 不依赖 Provider 的兜底版本（404 等落在 Layout 之外的场景用） */
export function useLanguageSafe(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  return ctx ?? { lang: DEFAULT_LANG, setLang: () => {} };
}

// 页面级 UI 文案翻译 hook
export function useT() {
  const { lang } = useLanguage();
  return (key: TranslationKey): string => TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key];
}

export function useTSafe() {
  const { lang } = useLanguageSafe();
  return (key: TranslationKey): string => TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key];
}
