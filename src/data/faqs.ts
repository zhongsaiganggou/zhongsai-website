// EXPORTS: IFaq, MOCK_FAQS
export interface IFaq {
  id: string
  question: string
  answer: string
}

// AEO 优化 FAQ，用于首页 FAQ 区块与 FAQPage JSON-LD
export const MOCK_FAQS: IFaq[] = [
  {
    id: '1',
    question: 'What is your production capacity and factory size?',
    answer: 'We have two production bases in Dongguan and Huizhou, China, with a 100,000 sqm modern factory, 300+ skilled workers, and an annual capacity of 100,000 tons.',
  },
  {
    id: '2',
    question: 'How fast is your delivery time for steel buildings?',
    answer: 'Standard lead time is 20 days for regular orders. For urgent projects, we can coordinate production to deliver within 7 days.',
  },
  {
    id: '3',
    question: 'Do you provide one-stop export service?',
    answer: 'Yes. We offer a full one-stop service: drawing deepening, production, accessories supply, container loading, customs declaration, sea freight, clearance documents, and remote installation guidance.',
  },
  {
    id: '4',
    question: 'How do you ensure quality for export projects?',
    answer: 'We use Q355B steel, CNC cutting with 1mm precision, 99.9% weld flaw detection pass rate, and three-level quality inspection. All buildings comply with GB/ASTM/EN standards.',
  },
  {
    id: '5',
    question: 'Which countries do you export to?',
    answer: 'We have exported to 60+ countries, with core markets in Southeast Asia, the Middle East, Africa, and Latin America. Over 700 containers shipped in 2025.',
  },
  {
    id: '6',
    question: 'Is installation difficult for overseas buyers?',
    answer: 'No. All components are pre-numbered with detailed drawings, like building blocks. Local ordinary workers can assemble them, and our Chinese-speaking team provides 24-hour WeChat support.',
  },
]