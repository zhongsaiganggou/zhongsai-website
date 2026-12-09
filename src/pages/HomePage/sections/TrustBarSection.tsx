import { Award, BadgeCheck, ClipboardCheck, FileCheck, Globe2, ShieldCheck } from 'lucide-react';
import { useT } from '@/lib/i18n';
import type { TranslationKey } from '@/lib/translations';

const TRUST_ITEMS: { icon: typeof ShieldCheck; labelKey: TranslationKey }[] = [
  { icon: ShieldCheck, labelKey: 'trust.iso' },
  { icon: BadgeCheck, labelKey: 'trust.cidb' },
  { icon: FileCheck, labelKey: 'trust.standards' },
  { icon: Globe2, labelKey: 'trust.countries' },
  { icon: Award, labelKey: 'trust.years' },
  { icon: ClipboardCheck, labelKey: 'trust.customs' },
];

export default function TrustBarSection() {
  const t = useT();

  return (
    <section aria-label="Trust indicators" className="w-full border-b bg-muted/40 py-5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {TRUST_ITEMS.map(({ icon: Icon, labelKey }) => (
          <div key={labelKey} className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Icon className="size-4 text-accent" />
            {t(labelKey)}
          </div>
        ))}
      </div>
    </section>
  );
}
