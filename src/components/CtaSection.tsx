import { memo } from 'react';
import Link from '@/components/Link';
import { Clock, RefreshCw, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useT } from '@/lib/i18n';

// 全站复用 CTA 转化区 (质保承诺 + 24h 响应 + Get Free Quote)
function CtaSection() {
  const t = useT();

  const promises = [
    { icon: ShieldCheck, title: t('cta.promise1Title'), desc: t('cta.promise1Desc') },
    { icon: RefreshCw, title: t('cta.promise2Title'), desc: t('cta.promise2Desc') },
    { icon: Clock, title: t('cta.promise3Title'), desc: t('cta.promise3Desc') },
  ];

  return (
    <section className="w-full bg-primary py-16 md:py-20 text-primary-foreground">
      <div className="max-w-5xl mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">{t('cta.title')}</h2>
        <p className="mt-3 text-primary-foreground/85 max-w-2xl mx-auto">{t('cta.subtitle')}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {promises.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl bg-primary-foreground/10 p-5 text-left">
              <div className="flex items-center gap-2 text-accent font-semibold">
                <Icon className="size-5" />
                {title}
              </div>
              <p className="mt-2 text-sm text-primary-foreground/75">{desc}</p>
            </div>
          ))}
        </div>

        <Button
          asChild
          size="lg"
          className="mt-10 bg-accent text-accent-foreground hover:bg-accent/90 text-base font-semibold"
        >
          <Link to="/contact#quote-form">{t('common.getFreeQuote')}</Link>
        </Button>
      </div>
    </section>
  );
}

export default memo(CtaSection);
