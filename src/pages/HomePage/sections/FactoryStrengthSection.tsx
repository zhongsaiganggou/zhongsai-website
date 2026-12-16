import Link from '@/components/Link';
import { ArrowRight } from 'lucide-react';
import FactoryPhotoCard from '@/components/FactoryPhotoCard';
import { factoryPhotos, HOME_FACTORY_PHOTO_IDS } from '@/lib/factoryPhotos';
import { useLanguage, useT } from '@/lib/i18n';

const PHOTOS = factoryPhotos(HOME_FACTORY_PHOTO_IDS);

/** 首页 - 工厂实力/产能：用现场照片支撑「10 万㎡基地 · 10 万吨年产能」 */
export default function FactoryStrengthSection() {
  const { lang } = useLanguage();
  const t = useT();

  return (
    <section className="w-full py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold">{t('home.factory.title')}</h2>
            <p className="mt-3 text-muted-foreground">{t('home.factory.subtitle')}</p>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline shrink-0"
          >
            {t('home.factory.cta')}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOS.map((photo, i) => (
            <FactoryPhotoCard
              key={photo.id}
              photo={photo}
              lang={lang}
              // 首图占满两格，形成主次
              className={i === 0 ? 'sm:col-span-2' : ''}
              aspectClassName={i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
