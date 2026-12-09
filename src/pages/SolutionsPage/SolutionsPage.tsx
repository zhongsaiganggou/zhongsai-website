import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import CtaSection from '@/components/CtaSection';
import { Button } from '@/components/ui/button';
import { MOCK_SOLUTIONS } from '@/data/solutions';
import { PRODUCT_BILINGUAL, SOLUTION_BILINGUAL, SOLUTION_SLUG_TO_PRODUCT_ID } from '@/lib/content';
import { useLanguage, useT } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';

const SEO = {
  en: {
    title: 'Industry Solutions | Steel Buildings by Application | ZhongSai',
    description:
      'Steel structure solutions for manufacturing, logistics, retail, public, agricultural, mining, aviation and special applications. Pain points solved. Get a free quote!',
  },
  zh: {
    title: '钢结构行业解决方案 | 按应用场景选型 | 中赛钢构',
    description: '覆盖工业制造、物流仓储、商业零售、公共建筑、农业养殖、矿业能源、航空与特殊用途的钢结构解决方案，免费获取方案与报价！',
  },
};

export default function SolutionsPage() {
  const { hash } = useLocation();
  const { lang } = useLanguage();
  const t = useT();

  useSeo(SEO[lang].title, SEO[lang].description);

  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  return (
    <div>
      <section className="w-full border-b bg-muted/40 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-4">
          <Breadcrumb items={[{ label: t('nav.solutions') }]} />
          <h1 className="text-3xl md:text-4xl font-bold max-w-3xl">{t('solutions.title')}</h1>
          <p className="text-muted-foreground max-w-2xl">{t('solutions.subtitle')}</p>
          <nav aria-label="Industry quick navigation" className="flex flex-wrap gap-2 pt-2">
            {MOCK_SOLUTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => document.getElementById(`industry-${s.id}`)?.scrollIntoView({ behavior: 'smooth' })}
                className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors"
              >
                {s.icon} {SOLUTION_BILINGUAL[s.id].industry[lang]}
              </button>
            ))}
          </nav>
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-6">
          {MOCK_SOLUTIONS.map((s) => {
            const bi = SOLUTION_BILINGUAL[s.id];
            const productId = SOLUTION_SLUG_TO_PRODUCT_ID[s.recommendedProductId];
            return (
              <article
                key={s.id}
                id={`industry-${s.id}`}
                aria-label={`${bi.industry.en} steel structure solution`}
                className="scroll-mt-24 rounded-xl border border-border/40 bg-card p-6 md:p-8 grid gap-6 md:grid-cols-[auto_1fr_280px]"
              >
                <div className="text-5xl md:text-6xl" aria-hidden="true">
                  {s.icon}
                </div>
                <div className="min-w-0">
                  <h2 className="text-xl md:text-2xl font-bold">{bi.industry[lang]}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{t('solutions.painPointsLabel')}</span>{' '}
                    {bi.painPoint[lang]}
                  </p>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{t('solutions.solutionLabel')}</span>{' '}
                    {bi.solution[lang]}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {t('solutions.caseLabel')}
                    {bi.caseRef[lang]}
                  </p>
                </div>
                <div className="flex flex-col justify-center gap-3 border-t md:border-t-0 md:border-l border-border/40 pt-4 md:pt-0 md:pl-6">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">
                    {t('common.recommended')}
                  </p>
                  {productId ? (
                    <Link
                      to={`/products#product-${productId}`}
                      className="text-primary font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      {PRODUCT_BILINGUAL[productId].name[lang]}
                      <ArrowRight className="size-4" />
                    </Link>
                  ) : (
                    <Link
                      to="/products"
                      className="text-primary font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      {t('common.allProducts')}
                      <ArrowRight className="size-4" />
                    </Link>
                  )}
                  <Button asChild size="sm" variant="outline">
                    <Link to="/contact">{t('common.discussProject')}</Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
