import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { MOCK_PROJECTS } from '@/data/projects';
import { PROJECT_BILINGUAL, REGION_LABELS } from '@/lib/content';
import { useLanguage, useT } from '@/lib/i18n';

function ProjectsShowcaseSection() {
  const { lang } = useLanguage();
  const t = useT();

  return (
    <section className="w-full py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">{t('home.projects.title')}</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">{t('home.projects.subtitle')}</p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all shrink-0"
          >
            {t('common.viewAllProjects')}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MOCK_PROJECTS.map((p, i) => {
            const bi = PROJECT_BILINGUAL[p.id];
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to="/projects"
                  className="group block h-full rounded-xl border border-border/40 bg-card overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="relative">
                    <Image
                      src={p.imageUrl}
                      alt={`${p.name} — steel structure export project by ZhongSai`}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-primary text-primary-foreground text-xs font-medium px-2.5 py-1">
                      {REGION_LABELS[p.region][lang]}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="font-semibold group-hover:text-primary transition-colors">{bi.name[lang]}</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span>{p.area}</span>
                      <span>{p.steelWeight}</span>
                      <span>{p.duration}</span>
                    </div>
                    <blockquote className="text-sm text-muted-foreground border-l-2 border-accent pl-3">
                      “{bi.testimonial[lang]}”
                    </blockquote>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(ProjectsShowcaseSection);
