import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Quote, Star } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import CtaSection from '@/components/CtaSection';
import ReferenceProjectsSection from './sections/ReferenceProjectsSection';
import { Image } from '@/components/ui/image';
import { MOCK_PROJECTS } from '@/data/projects';
import { PROJECT_BILINGUAL, REGION_LABELS, type RegionFilter } from '@/lib/content';
import { useLanguage, useT } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';

const REGION_OPTIONS: RegionFilter[] = ['all', 'southeast-asia', 'middle-east', 'africa', 'latin-america'];

const SEO = {
  en: {
    title: 'Steel Structure Projects | 60+ Countries Export Cases | ZhongSai',
    description:
      'Real steel structure export projects in Southeast Asia, Middle East, Africa and Latin America — area, steel weight, duration and client reviews. Get your quote!',
  },
  zh: {
    title: '钢结构项目案例 | 出口 60+ 国家 | 中赛钢构',
    description: '中赛钢构东南亚、中东、非洲与拉美真实出口案例，含面积、用钢量、工期与客户评价。点击免费获取报价！',
  },
};

export default function ProjectsPage() {
  const [region, setRegion] = useState<RegionFilter>('all');
  const { lang } = useLanguage();
  const t = useT();

  useSeo(SEO[lang].title, SEO[lang].description);

  const filtered = useMemo(
    () => (region === 'all' ? MOCK_PROJECTS : MOCK_PROJECTS.filter((p) => p.region === region)),
    [region],
  );

  return (
    <div>
      <section className="w-full border-b bg-muted/40 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-4">
          <Breadcrumb items={[{ label: t('nav.projects') }]} />
          <h1 className="text-3xl md:text-4xl font-bold max-w-3xl">{t('projects.title')}</h1>
          <p className="text-muted-foreground max-w-2xl">{t('projects.subtitle')}</p>
          <div role="group" aria-label="Filter projects by region" className="flex flex-wrap gap-2 pt-2">
            {REGION_OPTIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                aria-pressed={region === r}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  region === r
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-background text-muted-foreground hover:border-primary hover:text-primary'
                }`}
              >
                {REGION_LABELS[r][lang]}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-16">{t('projects.empty')}</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {filtered.map((p, i) => {
                const bi = PROJECT_BILINGUAL[p.id];
                return (
                  <motion.article
                    key={p.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-xl border border-border/40 bg-card overflow-hidden"
                  >
                    <div className="relative">
                      <Image
                        src={p.imageUrl}
                        alt={`${p.name} — ${p.productType} export project by ZhongSai steel structure manufacturer`}
                        className="aspect-[16/9] w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-primary text-primary-foreground text-xs font-medium px-2.5 py-1">
                        {REGION_LABELS[p.region][lang]}
                      </span>
                    </div>
                    <div className="p-6 space-y-4">
                      <div>
                        <h2 className="text-lg font-bold">{bi.name[lang]}</h2>
                        <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="size-3.5" />
                          {bi.location[lang]}
                        </p>
                      </div>
                      <dl className="grid grid-cols-3 gap-3 rounded-lg bg-muted/50 p-3 text-center">
                        <div>
                          <dt className="text-xs text-muted-foreground">{t('projects.area')}</dt>
                          <dd className="mt-0.5 text-sm font-semibold tabular-nums">{p.area}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-muted-foreground">{t('projects.steelWeight')}</dt>
                          <dd className="mt-0.5 text-sm font-semibold tabular-nums">{p.steelWeight}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-muted-foreground">{t('projects.duration')}</dt>
                          <dd className="mt-0.5 text-sm font-semibold tabular-nums">{p.duration}</dd>
                        </div>
                      </dl>
                      <div className="flex items-center gap-1" aria-label={`${t('projects.ratingAria')} ${p.rating} / 5`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`size-4 ${n <= p.rating ? 'fill-accent text-accent' : 'text-muted-foreground/40'}`}
                          />
                        ))}
                        <span className="ml-2 text-xs text-muted-foreground">{bi.productType[lang]}</span>
                      </div>
                      <blockquote className="flex gap-2 rounded-lg border-l-2 border-accent bg-muted/30 p-3 text-sm text-muted-foreground">
                        <Quote className="size-4 shrink-0 text-accent" />
                        “{bi.testimonial[lang]}”
                      </blockquote>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ReferenceProjectsSection />

      <CtaSection />
    </div>
  );
}
