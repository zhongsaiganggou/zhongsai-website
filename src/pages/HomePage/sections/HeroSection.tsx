import Link from '@/components/Link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';
import { HERO_IMAGE_URL } from '@/lib/images';
import { MOCK_COMPANY } from '@/data/company';
import { UniversalLink } from '@lark-apaas/client-toolkit-lite';
import { useLanguage, useT } from '@/lib/i18n';

export default function HeroSection() {
  const { lang } = useLanguage();
  const t = useT();

  const stats = [
    { value: '20+', unit: undefined as string | undefined, label: t('hero.stat1') },
    { value: '100,000', unit: lang === 'zh' ? '㎡' : 'sqm', label: t('hero.stat2') },
    { value: '100,000', unit: lang === 'zh' ? '吨' : 'tons', label: t('hero.stat3') },
    { value: '40+', unit: undefined, label: t('hero.stat4') },
  ];

  const waUrl = `https://wa.me/${MOCK_COMPANY.whatsapp.replace(/\D/g, '')}`;

  return (
    <section className="relative w-full">
      <div className="relative h-[560px] md:h-[640px] overflow-hidden">
        <Image
          src={HERO_IMAGE_URL}
          alt="ZhongSai steel structure factory — prefabricated steel building manufacturing plant in China"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-foreground/75 via-foreground/55 to-foreground/85" />
        <div className="relative h-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col justify-center">
          <p className="text-accent font-semibold tracking-wide uppercase text-sm">{t('hero.eyebrow')}</p>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold text-white max-w-3xl leading-tight">
            {t('hero.titleA')}
            <span className="text-accent">{t('hero.titleHighlight')}</span>
            {t('hero.titleB')}
          </h1>
          <p className="mt-5 text-white/85 max-w-2xl text-base md:text-lg leading-relaxed">{t('hero.subtitle')}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-base font-semibold"
            >
              <Link to="/contact#quote-form">
                {t('common.getFreeQuote')}
                <ArrowRight className="ml-1 size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white text-base"
            >
              <UniversalLink to={waUrl} target="_blank" rel="noreferrer">
                <MessageCircle className="mr-1 size-4" />
                {t('common.whatsapp')}
              </UniversalLink>
            </Button>
          </div>
        </div>
      </div>

      <div className="w-full bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold tabular-nums">
                {s.value}
                {s.unit && <span className="ml-1 text-base font-medium">{s.unit}</span>}
              </div>
              <div className="mt-1 text-sm text-primary-foreground/80">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
