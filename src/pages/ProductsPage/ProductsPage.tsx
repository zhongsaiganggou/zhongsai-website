import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Link from '@/components/Link';
import { useLanguage, useT } from '@/lib/i18n';
import { useSeo, SITE_URL } from '@/lib/seo';
import Breadcrumb from '@/components/Breadcrumb';
import CtaSection from '@/components/CtaSection';
import { MOCK_PRODUCTS } from '@/data/products';
import { PRODUCT_BILINGUAL } from '@/lib/content';
import ProductArticle from './ProductArticle';
import FactoryPhotoCard from '@/components/FactoryPhotoCard';
import { PRODUCT_FABRICATION_PHOTO_IDS, factoryPhotos } from '@/lib/factoryPhotos';
import { PAGE_SEO } from '@/lib/routes';
import { ArrowRight } from 'lucide-react';

// 每页独立 Title / Meta Description
const SEO = PAGE_SEO.products;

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

const FABRICATION_PHOTOS = factoryPhotos(PRODUCT_FABRICATION_PHOTO_IDS);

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

      {/* 构件制作实拍：说明这些产品背后的加工工序 */}
      <section className="w-full py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold">{t('products.fabrication.title')}</h2>
            <p className="mt-3 text-muted-foreground">{t('products.fabrication.subtitle')}</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FABRICATION_PHOTOS.map((photo) => (
              <FactoryPhotoCard key={photo.id} photo={photo} lang={lang} />
            ))}
          </div>
          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            {t('products.fabrication.cta')}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="w-full bg-muted/40 py-12">
        <div className="max-w-5xl mx-auto px-4 md:px-6 text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold">{t('products.notSureTitle')}</h2>
          <p className="text-muted-foreground">
            {t('products.notSureBody')}
            <Link to="/contact#quote-form" className="text-primary font-semibold hover:underline">
              {t('common.contactUsNow')}
            </Link>
          </p>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
