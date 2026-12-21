import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { LANGS, absoluteUrl, canonicalUrl, pageKeyFromPath, splitLangPath } from '@/lib/routes';
import type { Lang } from '@/lib/i18n';

// 全站 SEO 工具: 页面 title / meta description / canonical / hreflang / Open Graph / JSON-LD
// 关键约定:
//   1) 每页 canonical 自指（指向自己的语言化 URL），不再统一指首页；
//   2) hreflang 互标 en / zh / x-default，配合 /en/ /zh/ 独立 URL；
//   3) title 加锁：运行时若有其它脚本改写 document.title，会被恢复成当前页面标题。
export const SITE_URL = 'https://zs-steelstructure.com';

// 站级默认分享图：既有真实工地照 hero-factory.jpg 的 1200×630 裁切版（public/images/og-cover.jpg）。
// 与 scripts/gen-route-html.mjs 的 OG_IMAGE / OG_IMAGE_ALT 必须保持一致（静态页与 SPA 同源）。
export const OG_IMAGE = `${SITE_URL}/images/og-cover.jpg`;
export const OG_IMAGE_ALT = 'ZhongSai steel structure fabrication and on-site erection';

export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ZhongSai Steel Structure',
  legalName: 'Shenzhen ZhongSai Steel Structure Import & Export Co., Ltd.',
  url: SITE_URL,
  foundingDate: '2003',
  description:
    'ZhongSai is a leading steel structure manufacturer in China with a 100,000 sqm factory and 100,000 tons annual capacity, exporting prefab steel buildings to 40+ countries.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Shenzhen',
    addressRegion: 'Guangdong',
    addressCountry: 'CN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'zb@zhongsai-steelstructure.com',
    telephone: '+86 131 9200 7378',
    availableLanguage: ['English', 'Chinese'],
  },
};

// title 锁: 允许其它脚本（平台容器 / 注入脚本）改写 title，但当前页标题必须守住
let lockedTitle: string | null = null;
let titleObserver: MutationObserver | null = null;

function guardTitle() {
  if (titleObserver || typeof MutationObserver === 'undefined') return;
  titleObserver = new MutationObserver(() => {
    if (lockedTitle && document.title !== lockedTitle) {
      document.title = lockedTitle;
    }
  });
  titleObserver.observe(document.head, { subtree: true, childList: true, characterData: true });
}

// og:image 锁: 平台 app shell（window._appInfo / getAppInfo）会把 og:image 改成应用头像，
// 实测会变成 /favicon.svg，把分享图整个丢掉。与 title 锁同一套做法，守住站级分享图。
let lockedOgImage: string | null = null;
let ogImageObserver: MutationObserver | null = null;

function guardOgImage(content: string) {
  lockedOgImage = content;
  const apply = () => {
    const el = document.head.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (el && lockedOgImage && el.getAttribute('content') !== lockedOgImage) {
      el.setAttribute('content', lockedOgImage);
    }
  };
  apply();
  if (ogImageObserver || typeof MutationObserver === 'undefined') return;
  ogImageObserver = new MutationObserver(apply);
  ogImageObserver.observe(document.head, { subtree: true, childList: true, attributes: true, attributeFilter: ['content'] });
}

// 注入 JSON-LD script 标签 (卸载时清理)
export function useJsonLd(jsonLd: object[]) {
  useEffect(() => {
    const nodes = jsonLd.map((obj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(obj);
      document.head.appendChild(script);
      return script;
    });
    return () => {
      nodes.forEach((node) => node.remove());
    };
  }, [jsonLd]);
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

/** 路由级 SEO: title + description + canonical 自指 + hreflang 互标 + OG */
export function useSeo(title: string, description: string, jsonLd: object[] = []) {
  const { pathname } = useLocation();

  useEffect(() => {
    const { lang } = splitLangPath(pathname);
    const page = pageKeyFromPath(pathname);

    lockedTitle = title;
    guardTitle();
    document.title = title;

    upsertMeta('name', 'description', description);

    // canonical 自指：当前语言 + 当前页面
    const selfUrl = canonicalUrl(page ? absoluteUrl(lang, page, SITE_URL) : `${SITE_URL}${pathname}`);
    upsertLink('canonical', selfUrl);

    // hreflang 互标：同页面的 en / zh / x-default
    if (page) {
      for (const alt of LANGS) {
        upsertLink('alternate', absoluteUrl(alt as Lang, page, SITE_URL), alt);
      }
      upsertLink('alternate', absoluteUrl('en', page, SITE_URL), 'x-default');
    }

    // Open Graph / Twitter
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', selfUrl);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'ZhongSai Steel Structure');
    upsertMeta('property', 'og:locale', lang === 'zh' ? 'zh_CN' : 'en_US');
    upsertMeta('property', 'og:locale:alternate', lang === 'zh' ? 'en_US' : 'zh_CN');
    guardOgImage(OG_IMAGE);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:alt', OG_IMAGE_ALT);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', OG_IMAGE);
  }, [title, description, pathname]);

  useJsonLd(jsonLd);
}

/** 404 页: 明确 noindex，避免软 404 被索引 */
export function useNoindex() {
  useEffect(() => {
    upsertMeta('name', 'robots', 'noindex, follow');
    return () => {
      const el = document.head.querySelector('meta[name="robots"]');
      if (el && el.getAttribute('content') === 'noindex, follow') el.remove();
    };
  }, []);
}
