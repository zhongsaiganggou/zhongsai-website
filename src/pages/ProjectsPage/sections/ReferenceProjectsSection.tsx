import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import {
  REFERENCE_PROJECTS,
  REF_REGION_LABELS,
  type IReferenceProject,
} from '@/data/reference-projects';
import { Image } from '@/components/ui/image';
import { useLanguage, useT } from '@/lib/i18n';

// 真实交付项目记录区：图片卡片网格呈现新加坡/澳门/香港/内地/菲律宾项目档案
function ReferenceCard({ project, index }: { project: IReferenceProject; index: number }) {
  const { lang } = useLanguage();
  const t = useT();
  const otherLang = lang === 'en' ? 'zh' : 'en';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group overflow-hidden rounded-xl border border-border/40 bg-card shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative">
        <Image
          src={project.image}
          alt={`${project.name.en} — steel structure fabrication reference project in ${project.location.en}`}
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-sm bg-accent px-2 py-1 text-xs font-bold tracking-wide text-accent-foreground">
          REF-{String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            {REF_REGION_LABELS[project.region][lang]}
          </span>
          <span className="flex min-w-0 items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">{project.location[lang]}</span>
          </span>
        </div>
        <div>
          <h3 className="font-bold leading-snug">{project.name[lang]}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{project.name[otherLang]}</p>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-xs text-muted-foreground">{t('refs.col.weight')}</span>
          <span className="text-lg font-bold tabular-nums text-accent">{project.steelWeight}</span>
        </div>
        {project.highlight && (
          <p className="border-l-2 border-accent/50 pl-3 text-sm leading-relaxed text-muted-foreground">
            {project.highlight[lang]}
          </p>
        )}
      </div>
    </motion.article>
  );
}

export default function ReferenceProjectsSection() {
  const t = useT();

  return (
    <section id="real-projects" className="w-full bg-muted/40 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold">{t('refs.title')}</h2>
          <p className="mt-3 text-muted-foreground">{t('refs.subtitle')}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REFERENCE_PROJECTS.map((p, i) => (
            <ReferenceCard key={p.id} project={p} index={i} />
          ))}
        </div>
        <p className="text-xs text-muted-foreground">{t('refs.note')}</p>
      </div>
    </section>
  );
}
