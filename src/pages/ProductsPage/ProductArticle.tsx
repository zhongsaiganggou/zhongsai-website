import Link from '@/components/Link';
import { Check } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import type { IProduct } from '@/data/products';
import { PRODUCT_BILINGUAL } from '@/lib/content';
import { useLanguage, useT } from '@/lib/i18n';

interface ProductArticleProps {
  product: IProduct;
  flip: boolean;
}

// 单个产品系列详情 article: 规格参数表 + 应用场景 + 优势 + 相关案例内链
export default function ProductArticle({ product, flip }: ProductArticleProps) {
  const { lang } = useLanguage();
  const t = useT();
  const bi = PRODUCT_BILINGUAL[product.id];

  // 徽标展示另一种语言的名称 (英文页显示中文名, 中文页显示英文名)
  const altLangName = lang === 'en' ? product.name : product.enName;

  const specs = [
    { label: t('products.specSpan'), value: bi.span[lang] },
    { label: t('products.specEave'), value: bi.eaveHeight[lang] },
    { label: t('products.specGrade'), value: product.steelGrade },
    { label: t('products.specLoad'), value: bi.load[lang] },
  ];

  return (
    <article
      id={`product-${product.id}`}
      className="scroll-mt-24 grid gap-8 md:grid-cols-2 md:gap-12 items-center"
      aria-label={bi.name.en}
    >
      <div className={flip ? 'md:order-2' : ''}>
        <Image
          src={product.imageUrl}
          alt={`${product.enName} — prefab steel building exported by ZhongSai China`}
          className="aspect-[4/3] w-full object-cover rounded-xl border border-border/40"
        />
      </div>
      <div className={flip ? 'md:order-1' : ''}>
        <Badge variant="secondary">{altLangName}</Badge>
        <h2 className="mt-3 text-2xl md:text-3xl font-bold">{bi.name[lang]}</h2>
        <p className="mt-3 text-muted-foreground leading-relaxed">{bi.description[lang]}</p>

        <div className="mt-5 rounded-xl border border-border/40 overflow-hidden">
          <Table>
            <TableBody>
              {specs.map((s) => (
                <TableRow key={s.label}>
                  <TableCell className="w-40 font-medium text-muted-foreground">{s.label}</TableCell>
                  <TableCell className="font-semibold whitespace-nowrap">{s.value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-5">
          <h3 className="text-sm font-semibold">{t('common.applications')}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{bi.scenes[lang]}</p>
        </div>

        <ul className="mt-4 space-y-2">
          {bi.advantages[lang].map((a) => (
            <li key={a} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-success" />
              {a}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            <Link to="/contact#quote-form">{t('common.getFreeQuote')}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/projects">{t('common.viewRelatedProjects')}</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
