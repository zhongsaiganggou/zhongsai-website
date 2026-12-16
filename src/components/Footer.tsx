import Link from '@/components/Link';
import { Facebook, Instagram, Mail, MapPin, Music2, Phone, Youtube } from 'lucide-react';
import { MOCK_COMPANY } from '@/data/company';
import { MOCK_PRODUCTS } from '@/data/products';
import { MOCK_SOLUTIONS } from '@/data/solutions';
import { UniversalLink } from '@lark-apaas/client-toolkit-lite';
import { Image } from '@/components/ui/image';
import { assetUrl } from '@/lib/images';
import { useLanguage, useT } from '@/lib/i18n';
import {
  COMPANY_ADDRESSES_BILINGUAL,
  PRODUCT_BILINGUAL,
  SOLUTION_BILINGUAL,
} from '@/lib/content';

const SOCIAL_LINKS = [
  { icon: Facebook, label: 'Facebook', url: 'https://www.facebook.com/zhongsaisteel' },
  { icon: Instagram, label: 'Instagram', url: 'https://www.instagram.com/zhongsaisteel' },
  { icon: Music2, label: 'TikTok', url: 'https://www.tiktok.com/@zhongsaisteel' },
  { icon: Youtube, label: 'YouTube', url: 'https://www.youtube.com/@zhongsaisteel' },
];

export default function Footer() {
  const { lang } = useLanguage();
  const t = useT();

  return (
    <footer className="w-full bg-foreground text-background/80">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Image
              src={assetUrl('/images/logo-zhongsai-light.png')}
              alt="ZhongSai Steel Structure logo"
              className="size-9 shrink-0"
            />
            <div className="leading-tight">
              <div className="font-bold text-background">ZhongSai</div>
              <div className="text-[10px] uppercase tracking-wider text-background/60">Steel Structure</div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{t('footer.intro')}</p>
          <div className="mt-4 flex gap-2">
            {SOCIAL_LINKS.map(({ icon: Icon, label, url }) => (
              <UniversalLink
                key={label}
                to={url}
                target="_blank"
                rel="noreferrer"
                aria-label={`ZhongSai on ${label}`}
                className="size-9 rounded-md bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
              >
                <Icon className="size-4" />
              </UniversalLink>
            ))}
          </div>
        </div>

        <nav aria-label={t('footer.products')}>
          <h3 className="text-sm font-semibold text-background uppercase tracking-wide">{t('footer.products')}</h3>
          <ul className="mt-4 space-y-2.5">
            {MOCK_PRODUCTS.map((p) => (
              <li key={p.id}>
                <Link to={`/products#product-${p.id}`} className="text-sm hover:text-background transition-colors">
                  {PRODUCT_BILINGUAL[p.id].name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t('footer.solutions')}>
          <h3 className="text-sm font-semibold text-background uppercase tracking-wide">{t('footer.solutions')}</h3>
          <ul className="mt-4 space-y-2.5">
            {MOCK_SOLUTIONS.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link to={`/solutions#industry-${s.id}`} className="text-sm hover:text-background transition-colors">
                  {SOLUTION_BILINGUAL[s.id].industry[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold text-background uppercase tracking-wide">{t('footer.contact')}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent" />
              <UniversalLink to={`tel:${MOCK_COMPANY.phone}`} className="hover:text-background">
                {MOCK_COMPANY.phone}
              </UniversalLink>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent" />
              <UniversalLink to={`mailto:${MOCK_COMPANY.email}`} className="hover:text-background">
                {MOCK_COMPANY.email}
              </UniversalLink>
            </li>
            {MOCK_COMPANY.addresses.map((addr, i) => {
              const bi = COMPANY_ADDRESSES_BILINGUAL[i];
              if (!bi) return null;
              return (
                <li key={addr.city} className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>
                    <span className="text-background font-medium">
                      {bi.city[lang]}
                      {bi.isOffice ? '' : t('footer.basePrefix')}
                    </span>{' '}
                    {bi.address[lang]}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-background/15">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-background/60">
          <p>{t('footer.copyright')}</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            <span>{t('trust.iso')}</span>
            <span>{t('trust.cidb')}</span>
            <span>{t('trust.standards')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
