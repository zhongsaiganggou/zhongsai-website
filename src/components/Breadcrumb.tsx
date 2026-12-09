import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SITE_URL, useJsonLd } from '@/lib/seo';
import { useLanguage } from '@/lib/i18n';
import { TRANSLATIONS } from '@/lib/translations';

interface BreadcrumbItem {
  label: string;
}

// 面包屑导航: 自动前置 Home (随语言切换) + 注入 BreadcrumbList JSON-LD
export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const { lang } = useLanguage();
  const homeLabel = TRANSLATIONS[lang]['breadcrumb.home'];

  const crumbs = [{ label: homeLabel }, ...items];

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.label,
          item: i === 0 ? `${SITE_URL}/` : SITE_URL,
        })),
      },
    ],
    [items, homeLabel],
  );
  useJsonLd(jsonLd);

  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5">
        {crumbs.map((c, i) => (
          <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 text-muted-foreground" />}
            {i < crumbs.length - 1 ? (
              <Link to="/" className="text-muted-foreground hover:text-foreground">
                {c.label}
              </Link>
            ) : (
              <span className="text-foreground font-medium">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
