import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { scopedStorage } from '@lark-apaas/client-toolkit-lite';
import { LanguageContext, LANG_KEY, type Lang } from '@/lib/i18n';

function readInitialLang(): Lang {
  try {
    return scopedStorage.getItem(LANG_KEY) === 'zh' ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

// 全站语言 Provider: 读写偏好 (scopedStorage 持久化) + 同步 <html lang>
export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      scopedStorage.setItem(LANG_KEY, next);
    } catch {
      // 忽略存储失败
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
