import { motion } from 'framer-motion';
import { BadgeCheck, ClipboardCheck, Globe2, HardHat, ShieldCheck } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import CtaSection from '@/components/CtaSection';
import CertificatesSection from './sections/CertificatesSection';
import { Image } from '@/components/ui/image';
import { MOCK_TEAM, MOCK_TIMELINE } from '@/data/company';
import { FACTORY_IMAGES } from '@/lib/images';
import { ABOUT_FACTORY_PHOTO_IDS, factoryPhotos } from '@/lib/factoryPhotos';
import FactoryPhotoCard from '@/components/FactoryPhotoCard';
import { ABOUT_STATS, CERTS_BILINGUAL, TEAM_BILINGUAL, TIMELINE_BILINGUAL } from '@/lib/content';
import { useLanguage, useT } from '@/lib/i18n';
import { PAGE_SEO } from '@/lib/routes';
import { useSeo } from '@/lib/seo';

const SEO = PAGE_SEO.about;

// 认证图标映射 (CERTS_BILINGUAL.icon → lucide 组件)
const ABOUT_FLOOR_PHOTOS = factoryPhotos(ABOUT_FACTORY_PHOTO_IDS);

const CERT_ICONS = {
  iso: ShieldCheck,
  cidb: BadgeCheck,
  customs: ClipboardCheck,
  standards: Globe2,
} as const;

export default function AboutPage() {
  const { lang } = useLanguage();
  const t = useT();

  useSeo(SEO[lang].title, SEO[lang].description);

  return (
    <div>
      <section className="w-full border-b bg-muted/40 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-4">
          <Breadcrumb items={[{ label: t('nav.about') }]} />
          <h1 className="text-3xl md:text-4xl font-bold max-w-3xl">{t('about.title')}</h1>
          <p className="text-muted-foreground max-w-2xl">{t('about.subtitle')}</p>
        </div>
      </section>

      {/* 公司故事 + 工厂图 */}
      <section className="w-full py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">{t('about.story.title')}</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t('about.story.p1')}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t('about.story.p2')}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t('about.story.p3')}</p>
          </div>
          <Image
            src={FACTORY_IMAGES.productionLine}
            alt="ZhongSai steel structure factory — CNC cutting production line with 100,000 sqm workshop"
            className="aspect-[16/10] w-full object-cover rounded-xl border border-border/40"
          />
        </div>
      </section>

      {/* 数据实力 */}
      <section className="w-full bg-muted/40 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center">{t('about.numbers.title')}</h2>
          <div className="mt-8 grid gap-5 grid-cols-2 lg:grid-cols-3">
            {ABOUT_STATS.map((s) => (
              <div key={s.label.en} className="rounded-xl border border-border/40 bg-card p-6 text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary tabular-nums">
                  {s.value}
                  {s.unit && <span className="ml-1 text-base font-medium">{s.unit[lang]}</span>}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{s.label[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 发展历程 */}
      <section className="w-full py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center">{t('about.milestones.title')}</h2>
          <ol className="mt-10 relative border-l-2 border-border ml-4 space-y-8">
            {MOCK_TIMELINE.map((event) => (
              <li key={event.id} className="relative pl-8">
                <span className="absolute -left-[9px] top-1.5 size-4 rounded-full bg-accent border-2 border-background" />
                <span className="text-lg font-bold text-primary tabular-nums">{event.year}</span>
                <p className="mt-1 text-muted-foreground">{TIMELINE_BILINGUAL[event.year]?.[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 认证资质 */}
      <section className="w-full bg-muted/40 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center">{t('about.certs.title')}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CERTS_BILINGUAL.map((cert) => {
              const Icon = CERT_ICONS[cert.icon];
              return (
                <div key={cert.title.en} className="rounded-xl border border-border/40 bg-card p-5">
                  <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{cert.title[lang]}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{cert.description[lang]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CertificatesSection />

      {/* 团队介绍 */}
      <section className="w-full py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold">{t('about.team.title')}</h2>
            <p className="mt-3 text-muted-foreground">{t('about.team.subtitle')}</p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {MOCK_TEAM.map((group) => {
              const bi = TEAM_BILINGUAL[group.id];
              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-xl border border-border/40 bg-card p-6 text-center"
                >
                  <HardHat className="mx-auto size-8 text-accent" />
                  <div className="mt-3 text-3xl font-bold text-primary tabular-nums">{group.count}</div>
                  <h3 className="mt-1 font-semibold">{bi.role[lang]}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{bi.description[lang]}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 工厂展示 */}
      <section className="w-full bg-muted/40 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center">{t('about.factory.title')}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <figure className="overflow-hidden rounded-xl border border-border/40">
              <Image
                src={FACTORY_IMAGES.productionLine}
                alt="CNC steel cutting line — 1mm precision fabrication at ZhongSai factory"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="p-3 text-sm text-muted-foreground">{t('about.caption1')}</figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border border-border/40">
              <Image
                src={FACTORY_IMAGES.containerLoading}
                alt="Professional steel structure container loading — 20% higher utilization at ZhongSai"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="p-3 text-sm text-muted-foreground">{t('about.caption2')}</figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border border-border/40">
              <Image
                src={FACTORY_IMAGES.qualityInspection}
                alt="Weld inspection and flaw detection — 99.9% pass rate at ZhongSai steel factory"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="p-3 text-sm text-muted-foreground">{t('about.caption3')}</figcaption>
            </figure>
          </div>

          {/* 生产现场实拍：按工序顺序展示构件从钢板到成品 */}
          <div className="mt-12">
            <div className="max-w-2xl">
              <h3 className="text-xl md:text-2xl font-bold">{t('about.floor.title')}</h3>
              <p className="mt-2 text-muted-foreground">{t('about.floor.subtitle')}</p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {ABOUT_FLOOR_PHOTOS.map((photo) => (
                <FactoryPhotoCard key={photo.id} photo={photo} lang={lang} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
