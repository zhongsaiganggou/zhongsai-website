import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage, useT } from '@/lib/i18n';
import { useSeo, SITE_URL } from '@/lib/seo';
import Breadcrumb from '@/components/Breadcrumb';
import CtaSection from '@/components/CtaSection';
import { MOCK_PRODUCTS } from '@/data/products';
import { PRODUCT_BILINGUAL } from '@/lib/content';
import ProductArticle from './ProductArticle';

// 每页独立 Title / Meta Description
const SEO = {
  en: {
    title: 'Steel Structure Products | Workshop, Warehouse, Hangar | ZhongSai',
    description:
      'Explore 6 prefab steel building series: workshops, warehouses, hangars, commercial, agricultural and special steel structures. Specs included. Get your free quote!',
  },
  zh: {
    title: '钢结构产品系列 | 厂房·仓库·机库 | 中赛钢构',
    description: '中赛六大预制钢结构产品系列：厂房、仓库、机库、商业、农业与特殊钢结构建筑。规格参数齐全，24 小时内免费报价！',
  },
};

// Product 结构化数据 (6 大产品系列), 按语言输出
function buildProductJsonLd(lang: 'en' | 'zh') {
  return MOCK_PRODUCTS.map((p) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: PRODUCT_BILINGUAL[p.id].name[lang],
    description: PRODUCT_BILINGUAL[p.id].description[lang],
    image: p.imageUrl,
    category: 'Steel Structure Building',
    material: p.steelGrade,
    brand: { '@type': 'Brand', name: 'ZhongSai Steel Structure' },
    manufacturer: { '@type': 'Organization', name: 'ZhongSai Steel Structure', url: SITE_URL },
  }));
}

const PRODUCT_JSON_LD: Record<'en' | 'zh', ReturnType<typeof buildProductJsonLd>> = {
  en: buildProductJsonLd('en'),
  zh: buildProductJsonLd('zh'),
};

export default function ProductsPage() {
  const { hash } = useLocation();
  const { lang } = useLanguage();
  const t = useT();

  useSeo(SEO[lang].title, SEO[lang].description, PRODUCT_JSON_LD[lang]);

  // 跨页锚点定位 (#product-N)
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  const anchors = MOCK_PRODUCTS.map((p) => ({ id: p.id, label: PRODUCT_BILINGUAL[p.id].name[lang] }));

  return (
    <div>
      <section className="w-full border-b bg-muted/40 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-4">
          <Breadcrumb items={[{ label: t('nav.products') }]} />
          <h1 className="text-3xl md:text-4xl font-bold max-w-3xl">{t('products.title')}</h1>
          <p className="text-muted-foreground max-w-2xl">{t('products.subtitle')}</p>
          <nav aria-label="Product quick navigation" className="flex flex-wrap gap-2 pt-2">
            {anchors.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => document.getElementById(`product-${a.id}`)?.scrollIntoView({ behavior: 'smooth' })}
                className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors"
              >
                {a.label}
              </button>
            ))}
          </nav>
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-16 md:space-y-20">
          {MOCK_PRODUCTS.map((p, i) => (
            <ProductArticle key={p.id} product={p} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      <section className="w-full bg-muted/40 py-12">
        <div className="max-w-5xl mx-auto px-4 md:px-6 text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold">{t('products.notSureTitle')}</h2>
          <p className="text-muted-foreground">
            {t('products.notSureBody')}
            <Link to="/contact" className="text-primary font-semibold hover:underline">
              {t('common.contactUsNow')}
            </Link>
          </p>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
