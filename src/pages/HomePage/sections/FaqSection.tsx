import { memo } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { MOCK_FAQS } from '@/data/faqs';
import { FAQ_BILINGUAL } from '@/lib/content';
import { useLanguage, useT } from '@/lib/i18n';

function FaqSection() {
  const { lang } = useLanguage();
  const t = useT();

  return (
    <section className="w-full py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold">{t('home.faq.title')}</h2>
          <p className="mt-3 text-muted-foreground">{t('home.faq.subtitle')}</p>
        </div>

        <Accordion type="single" collapsible className="mt-8">
          {MOCK_FAQS.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger className="text-left text-base font-medium">
                {FAQ_BILINGUAL[faq.id].question[lang]}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {FAQ_BILINGUAL[faq.id].answer[lang]}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default memo(FaqSection);
