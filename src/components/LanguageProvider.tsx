import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useMemo, type ReactNode } from 'react';
import { scopedStorage } from '@lark-apaas/client-toolkit-lite';
import { LanguageContext, LANG_KEY, type Lang } from '@/lib/i18n';
import { switchLangPath } from '@/lib/routes';

interface LanguageProviderProps {
  /** 由 URL 决定当前语言（/en/... 或 /zh/...），不再由 localStorage 决定 */
  lang: Lang;
  children: ReactNode;
}

// 全站语言 Provider
// 语言唯一事实源 = URL 前缀；localStorage 仅记住用户偏好，供根路径跳转时参考。
export default function LanguageProvider({ lang, children }: LanguageProviderProps) {
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();

  // 切换语言 = 跳到同一页面的另一种语言 URL（保持 query 与 hash）
  const setLang = (next: Lang) => {
    try {
      scopedStorage.setItem(LANG_KEY, next);
    } catch {
      // 忽略存储失败
    }
    navigate(`${switchLangPath(pathname, next)}${search}${hash}`);
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang, pathname, search, hash]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
