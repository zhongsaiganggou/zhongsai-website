import { useLanguage } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { FAQ_BILINGUAL } from '@/lib/content';
import HeroSection from './sections/HeroSection';
import TrustBarSection from './sections/TrustBarSection';
import ProductsOverviewSection from './sections/ProductsOverviewSection';
import WhyUsSection from './sections/WhyUsSection';
import FactoryStrengthSection from './sections/FactoryStrengthSection';
import ProjectsShowcaseSection from './sections/ProjectsShowcaseSection';
import ProcessSection from './sections/ProcessSection';
import FaqSection from './sections/FaqSection';
import { PAGE_SEO } from '@/lib/routes';
import CtaSection from '@/components/CtaSection';

// 每页独立 Title / Meta Description (en 版遵循需求文档指定文案, zh 为对应中文)
const SEO = PAGE_SEO.home;

// FAQPage JSON-LD (AEO 优化: 便于 Google AI Overviews 引用), 按语言输出
function buildFaqJsonLd(lang: 'en' | 'zh') {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: Object.values(FAQ_BILINGUAL).map((faq) => ({
        '@type': 'Question',
        name: faq.question[lang],
        acceptedAnswer: { '@type': 'Answer', text: faq.answer[lang] },
      })),
    },
  ];
}

const FAQ_JSON_LD: Record<'en' | 'zh', ReturnType<typeof buildFaqJsonLd>> = {
  en: buildFaqJsonLd('en'),
  zh: buildFaqJsonLd('zh'),
};

export default function HomePage() {
  const { lang } = useLanguage();
  useSeo(SEO[lang].title, SEO[lang].description, FAQ_JSON_LD[lang]);

  return (
    <div>
      <HeroSection />
      <TrustBarSection />
      <ProductsOverviewSection />
      <WhyUsSection />
      <FactoryStrengthSection />
      <ProjectsShowcaseSection />
      <ProcessSection />
      <FaqSection />
      <CtaSection />
    </div>
  );
}
