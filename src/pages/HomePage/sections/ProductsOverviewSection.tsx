import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { MOCK_PRODUCTS } from '@/data/products';
import { PRODUCT_BILINGUAL } from '@/lib/content';
import { useLanguage, useT } from '@/lib/i18n';

function ProductsOverviewSection() {
  const { lang } = useLanguage();
  const t = useT();

  return (
    <section className="w-full py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">{t('home.products.title')}</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">{t('home.products.subtitle')}</p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all shrink-0"
          >
            {t('common.viewAllProducts')}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_PRODUCTS.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/products#product-${p.id}`}
                className="group block h-full rounded-xl border border-border/40 bg-card overflow-hidden hover:shadow-md transition-shadow"
              >
                <Image
                  src={p.imageUrl}
                  alt={`${p.enName} — prefab steel building exported by ZhongSai China`}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="font-semibold group-hover:text-primary transition-colors">
                    {PRODUCT_BILINGUAL[p.id].name[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {PRODUCT_BILINGUAL[p.id].description[lang]}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {t('common.applicationsPrefix')}
                    {PRODUCT_BILINGUAL[p.id].scenes[lang]}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(ProductsOverviewSection);
