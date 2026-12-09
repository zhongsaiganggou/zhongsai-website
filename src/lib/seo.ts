import { useEffect } from 'react';

// 全站 SEO 工具: 页面 title / meta description / JSON-LD 结构化数据注入
export const SITE_URL = 'https://www.zhongsai-steel.com';

// Organization 结构化数据 (全站每页注入)
export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ZhongSai Steel Structure',
  legalName: 'Shenzhen ZhongSai Steel Structure Import & Export Co., Ltd.',
  url: SITE_URL,
  foundingDate: '2003',
  description:
    'ZhongSai is a leading steel structure manufacturer in China with a 100,000 sqm factory and 100,000 tons annual capacity, exporting prefab steel buildings to 60+ countries.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Shenzhen',
    addressRegion: 'Guangdong',
    addressCountry: 'CN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'sales@zhongsai-steel.com',
    telephone: '+86-755-8888-8888',
    availableLanguage: ['English', 'Chinese'],
  },
};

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

// 设置页面 title + meta description + JSON-LD
export function useSeo(title: string, description: string, jsonLd: object[] = []) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, [title, description]);
  useJsonLd(jsonLd);
}
