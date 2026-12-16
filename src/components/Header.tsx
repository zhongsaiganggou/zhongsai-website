import { useState } from 'react';
import Link, { NavLink } from '@/components/Link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';
import { assetUrl } from '@/lib/images';
import { useLanguage, useT } from '@/lib/i18n';
import type { TranslationKey } from '@/lib/translations';

// 路由对账: / /products /solutions /projects /about /contact — 与 app.tsx <Routes> 一一对应
const NAV_ITEMS: { path: string; labelKey: TranslationKey }[] = [
  { path: '/', labelKey: 'nav.home' },
  { path: '/products', labelKey: 'nav.products' },
  { path: '/solutions', labelKey: 'nav.solutions' },
  { path: '/projects', labelKey: 'nav.projects' },
  { path: '/about', labelKey: 'nav.about' },
  { path: '/contact', labelKey: 'nav.contact' },
];

// 中英双语切换器 (EN / 中文)
function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  const optionClass = (active: boolean) =>
    `px-2.5 py-1 text-xs font-semibold transition-colors ${
      active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
    }`;

  return (
    <div
      className={`flex items-center rounded-md border border-border overflow-hidden shrink-0 ${className}`}
      role="group"
      aria-label="Switch language"
    >
      <button type="button" onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={optionClass(lang === 'en')}>
        EN
      </button>
      <button type="button" onClick={() => setLang('zh')} aria-pressed={lang === 'zh'} className={optionClass(lang === 'zh')}>
        中文
      </button>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const t = useT();

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="ZhongSai Steel Structure home">
          <Image
            src={assetUrl('/images/logo-zhongsai.png')}
            alt="ZhongSai Steel Structure logo"
            className="size-9 shrink-0"
          />
          <div className="leading-tight">
            <div className="font-bold text-foreground">ZhongSai</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Steel Structure</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/10'
                }`
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LangToggle />
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            <Link to="/contact#quote-form">{t('nav.getQuote')}</Link>
          </Button>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <LangToggle />
          <button
            type="button"
            className="inline-flex items-center justify-center size-10 rounded-md text-foreground hover:bg-accent/10"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-border/30 bg-background px-4 py-3 space-y-1" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-md text-sm ${
                  isActive ? 'text-primary font-semibold bg-accent/10' : 'text-muted-foreground hover:bg-accent/10'
                }`
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
          <Button asChild className="w-full mt-2 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            <Link to="/contact#quote-form" onClick={() => setOpen(false)}>
              {t('nav.getQuote')}
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
