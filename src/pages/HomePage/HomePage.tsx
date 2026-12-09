import { useLanguage } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';
import { FAQ_BILINGUAL } from '@/lib/content';
import HeroSection from './sections/HeroSection';
import TrustBarSection from './sections/TrustBarSection';
import ProductsOverviewSection from './sections/ProductsOverviewSection';
import WhyUsSection from './sections/WhyUsSection';
import ProjectsShowcaseSection from './sections/ProjectsShowcaseSection';
import ProcessSection from './sections/ProcessSection';
import FaqSection from './sections/FaqSection';
import CtaSection from '@/components/CtaSection';

// 每页独立 Title / Meta Description (en 版遵循需求文档指定文案, zh 为对应中文)
const SEO = {
  en: {
    title: 'Steel Structure Manufacturer & Prefab Steel Building Factory | ZhongSai',
    description:
      'ZhongSai is a leading steel structure manufacturer in China with 100,000 sqm factory, 100,000 tons annual capacity. Export to 60+ countries. Get free quote!',
  },
  zh: {
    title: '钢结构厂家中赛 | 预制钢结构建筑源头工厂',
    description: '中赛钢构是中国领先的钢结构制造企业：10 万㎡生产基地、年产能 10 万吨、出口 60+ 国家。ISO9001/CIDB 认证，24 小时内免费报价！',
  },
};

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
      <ProjectsShowcaseSection />
      <ProcessSection />
      <FaqSection />
      <CtaSection />
    </div>
  );
}
