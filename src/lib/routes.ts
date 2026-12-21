// 语言前缀路由与页面元信息的单一事实源
// 规则: 每页在两种语言下各有独立 URL —— /en/<page> 与 /zh/<page>，用于 canonical 自指 + hreflang 互标。
import { useLocation } from 'react-router-dom';
import { DEFAULT_LANG, LANGS, type Lang } from '@/lib/i18n';
import meta from '@/data/seo-meta.json';

export { DEFAULT_LANG, LANGS };

export type PageKey = 'home' | 'products' | 'solutions' | 'projects' | 'about' | 'contact';

export interface PageMeta {
  title: string;
  description: string;
}

export const PAGE_KEYS: PageKey[] = ['home', 'products', 'solutions', 'projects', 'about', 'contact'];

/** 页面 → 无语言前缀的相对路径（home 为空串） */
export const PAGE_PATHS: Record<PageKey, string> = {
  home: '',
  products: '/products',
  solutions: '/solutions',
  projects: '/projects',
  about: '/about',
  contact: '/contact',
};

export const PAGE_SEO = meta as Record<PageKey, Record<Lang, PageMeta>>;

export function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'zh';
}

/** 把页面 path 规范成带语言前缀的站内路径 */
export function localizedPath(path: string, lang: Lang): string {
  if (!path.startsWith('/')) return path;
  const [pathname, suffix = ''] = splitSuffix(path);
  if (pathname === '/en' || pathname === '/zh' || pathname.startsWith('/en/') || pathname.startsWith('/zh/')) {
    return path;
  }
  const clean = pathname === '/' ? '' : pathname.replace(/\/$/, '');
  return `/${lang}${clean}${suffix}`;
}

/** 按 query / hash 切分，返回 [pathname, '?a=1#b'] */
export function splitSuffix(value: string): [string, string] {
  const idx = value.search(/[?#]/);
  return idx === -1 ? [value, ''] : [value.slice(0, idx), value.slice(idx)];
}

/** 从任意站内 pathname 解析语言与页面路径（不含前缀） */
export function splitLangPath(pathname: string): { lang: Lang; rest: string } {
  const clean = pathname.replace(/\/$/, '') || '/';
  for (const lang of LANGS) {
    if (clean === `/${lang}`) return { lang, rest: '/' };
    if (clean.startsWith(`/${lang}/`)) return { lang, rest: clean.slice(lang.length + 1) };
  }
  return { lang: DEFAULT_LANG, rest: clean };
}

/** 切换语言时保持同一页面 */
export function switchLangPath(pathname: string, next: Lang): string {
  const { rest } = splitLangPath(pathname);
  return `/${next}${rest === '/' ? '' : rest}`;
}

/**
 * 规范化输出形态：CF Pages 对无尾斜杠路径 308 跳到带尾斜杠，
 * 所以 canonical / hreflang 一律写规范形态，不留一个指向重定向的 URL。
 */
export function canonicalUrl(url: string): string {
  return url.endsWith('/') ? url : `${url}/`;
}

/** 页面 key → 该语言下的绝对 URL（canonical / hreflang 用） */
export function absoluteUrl(lang: Lang, page: PageKey, siteUrl: string): string {
  return canonicalUrl(`${siteUrl}/${lang}${PAGE_PATHS[page]}`);
}

/** 由 pathname 反查页面 key（未知路径返回 null） */
export function pageKeyFromPath(pathname: string): PageKey | null {
  const { rest } = splitLangPath(pathname);
  const clean = rest === '/' ? '' : rest.replace(/\/$/, '');
  return PAGE_KEYS.find((key) => PAGE_PATHS[key] === clean) ?? null;
}

/** 当前 URL 对应的语言（不依赖 Provider，供 Layout 之外的组件兜底） */
export function usePathLang(): Lang {
  const { pathname } = useLocation();
  return splitLangPath(pathname).lang;
}

/** 旧的无语言前缀路径（兼容既有外链 / 搜索引擎旧索引） */
export const LEGACY_PAGE_PATHS = PAGE_KEYS.filter((key) => key !== 'home').map((key) => PAGE_PATHS[key]);

export function legacyTarget(pathname: string): PageKey | null {
  const clean = pathname.replace(/\/$/, '') || '/';
  if (clean === '/') return 'home';
  return PAGE_KEYS.find((key) => PAGE_PATHS[key] === clean && key !== 'home') ?? null;
}
