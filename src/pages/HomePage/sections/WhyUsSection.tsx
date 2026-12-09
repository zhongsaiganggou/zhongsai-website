import { memo } from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Blocks,
  Boxes,
  Container,
  Droplets,
  Factory,
  FileCheck,
  Headset,
  Route,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { MOCK_SELLING_POINTS } from '@/data/company';
import { SELLING_POINT_BILINGUAL } from '@/lib/content';
import { useLanguage, useT } from '@/lib/i18n';

// 十大核心卖点图标 (顺序与 MOCK_SELLING_POINTS 一一对应)
const POINT_ICONS = [Factory, Timer, ShieldCheck, Droplets, Container, Boxes, BadgeCheck, Route, Blocks, Headset];

function WhyUsSection() {
  const { lang } = useLanguage();
  const t = useT();

  return (
    <section className="w-full bg-muted/40 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">{t('home.why.title')}</h2>
          <p className="mt-3 text-muted-foreground">{t('home.why.subtitle')}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {MOCK_SELLING_POINTS.map((point, i) => {
            const Icon = POINT_ICONS[i] ?? ShieldCheck;
            const bi = SELLING_POINT_BILINGUAL[point.id];
            return (
              <motion.div
                key={point.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: (i % 5) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-border/40 bg-card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <div className="size-10 rounded-lg bg-accent/15 text-accent flex items-center justify-center">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 font-semibold">{bi.title[lang]}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{bi.description[lang]}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(WhyUsSection);
