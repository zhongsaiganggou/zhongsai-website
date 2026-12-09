import { memo } from 'react';
import { motion } from 'framer-motion';
import { Boxes, Container, Factory, FileCheck, FileText, PenTool, Ship, Wrench } from 'lucide-react';
import { useT } from '@/lib/i18n';
import type { TranslationKey } from '@/lib/translations';

// 8 步一条龙服务流程
const STEPS: { icon: typeof PenTool; titleKey: TranslationKey }[] = [
  { icon: PenTool, titleKey: 'process.step1' },
  { icon: Factory, titleKey: 'process.step2' },
  { icon: Boxes, titleKey: 'process.step3' },
  { icon: Container, titleKey: 'process.step4' },
  { icon: FileCheck, titleKey: 'process.step5' },
  { icon: Ship, titleKey: 'process.step6' },
  { icon: FileText, titleKey: 'process.step7' },
  { icon: Wrench, titleKey: 'process.step8' },
];

function ProcessSection() {
  const t = useT();

  return (
    <section className="w-full bg-muted/40 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">{t('home.process.title')}</h2>
          <p className="mt-3 text-muted-foreground">{t('home.process.subtitle')}</p>
        </div>

        <div className="mt-10 grid gap-5 grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-xl border border-border/40 bg-card p-5"
              >
                <span className="absolute top-4 right-4 text-3xl font-bold text-muted-foreground/20 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 font-semibold text-sm md:text-base">{t(step.titleKey)}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(ProcessSection);
