import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { MOCK_COMPANY } from '@/data/company';
import { MOCK_PRODUCTS } from '@/data/products';
import { COMPANY_ADDRESSES_BILINGUAL, PRODUCT_BILINGUAL } from '@/lib/content';
import { saveInquiry, type IInquiry } from '@/lib/inquiries';
import { UniversalLink } from '@lark-apaas/client-toolkit-lite';
import { useLanguage, useT } from '@/lib/i18n';
import { useSeo } from '@/lib/seo';

const COUNTRIES = [
  'Malaysia',
  'Indonesia',
  'Thailand',
  'Vietnam',
  'Philippines',
  'Saudi Arabia',
  'United Arab Emirates',
  'Qatar',
  'Nigeria',
  'Ghana',
  'Kenya',
  'Ethiopia',
  'Brazil',
  'Mexico',
  'Peru',
  'Colombia',
  'Other',
];

const SEO = {
  en: {
    title: 'Get a Free Quote | Steel Structure Supplier | ZhongSai',
    description:
      'Request a free steel structure quote from ZhongSai — 20 days delivery, export to 60+ countries, 24-hour response via WhatsApp, email or inquiry form.',
  },
  zh: {
    title: '免费获取钢结构报价 | 中赛钢构',
    description: '向中赛钢构提交询盘：常规 20 天交货、出口 60+ 国家、24 小时内响应。支持 WhatsApp、邮件与在线表单。',
  },
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { lang } = useLanguage();
  const t = useT();

  // 产品类型下拉选项 (随语言切换) + "其他"
  const productTypes = [...MOCK_PRODUCTS.map((p) => PRODUCT_BILINGUAL[p.id].name[lang]), t('contact.otherOption')];

  // 校验 schema: 错误信息随语言切换
  const inquirySchema = z.object({
    name: z.string().min(2, t('contact.error.name')),
    email: z.string().email(t('contact.error.email')),
    phone: z.string().min(6, t('contact.error.phone')),
    country: z.string().min(1, t('contact.error.country')),
    productType: z.string().min(1, t('contact.error.productType')),
    buildingArea: z.string().min(1, t('contact.error.area')),
    usage: z.string().min(2, t('contact.error.usage')),
    specialRequirements: z.string().optional(),
    message: z.string().min(5, t('contact.error.message')),
  });

  type InquiryFormValues = z.infer<typeof inquirySchema>;

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      country: '',
      productType: '',
      buildingArea: '',
      usage: '',
      specialRequirements: '',
      message: '',
    },
  });

  useSeo(SEO[lang].title, SEO[lang].description);

  const onSubmit = (values: InquiryFormValues) => {
    const inquiry: IInquiry = {
      id: `inq_${Date.now()}`,
      ...values,
      specialRequirements: values.specialRequirements ?? '',
      submittedAt: new Date().toISOString(),
      source: 'user',
    };
    saveInquiry(inquiry);
    reset();
    setSubmitted(true);
    toast.success(t('contact.toastSuccess'));
  };

  const waUrl = `https://wa.me/${MOCK_COMPANY.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
    t('common.whatsappPrefill'),
  )}`;

  const baseLabel = (city: string) => (lang === 'zh' ? `${city}${t('contact.baseLabel')}` : `${city} ${t('contact.baseLabel')}`);

  return (
    <div>
      <section className="w-full border-b bg-muted/40 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-4">
          <Breadcrumb items={[{ label: t('nav.contact') }]} />
          <h1 className="text-3xl md:text-4xl font-bold max-w-3xl">{t('contact.title')}</h1>
          <p className="text-muted-foreground max-w-2xl">{t('contact.subtitle')}</p>
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid gap-8 lg:grid-cols-5">
          {/* 左: 报价表单 (60%) */}
          <div className="lg:col-span-3">
            {submitted ? (
              <Card className="border-success/40">
                <CardContent className="p-8 text-center space-y-4">
                  <CheckCircle2 className="mx-auto size-12 text-success" />
                  <CardTitle className="text-2xl">{t('contact.success.title')}</CardTitle>
                  <p className="text-muted-foreground">{t('contact.success.body')}</p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <Button asChild className="bg-success text-success-foreground hover:bg-success/90">
                      <UniversalLink to={waUrl} target="_blank" rel="noreferrer">
                        <MessageCircle className="mr-1 size-4" />
                        {t('contact.success.whatsapp')}
                      </UniversalLink>
                    </Button>
                    <Button variant="outline" onClick={() => setSubmitted(false)}>
                      {t('contact.success.again')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>{t('contact.form.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">
                        {t('contact.label.name')} <span className="text-destructive">*</span>
                      </Label>
                      <Input id="name" placeholder={t('contact.placeholder.name')} {...register('name')} />
                      {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email">
                        {t('contact.label.email')} <span className="text-destructive">*</span>
                      </Label>
                      <Input id="email" type="email" placeholder={t('contact.placeholder.email')} {...register('email')} />
                      {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">
                        {t('contact.label.phone')} <span className="text-destructive">*</span>
                      </Label>
                      <Input id="phone" placeholder={t('contact.placeholder.phone')} {...register('phone')} />
                      {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label>
                        {t('contact.label.country')} <span className="text-destructive">*</span>
                      </Label>
                      <Controller
                        control={control}
                        name="country"
                        render={({ field }) => (
                          <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger aria-label={t('contact.label.country')}>
                              <SelectValue placeholder={t('contact.placeholder.country')} />
                            </SelectTrigger>
                            <SelectContent>
                              {COUNTRIES.map((c) => (
                                <SelectItem key={c} value={c}>
                                  {c}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.country && <p className="text-xs text-destructive">{errors.country.message}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label>
                        {t('contact.label.productType')} <span className="text-destructive">*</span>
                      </Label>
                      <Controller
                        control={control}
                        name="productType"
                        render={({ field }) => (
                          <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger aria-label={t('contact.label.productType')}>
                              <SelectValue placeholder={t('contact.placeholder.productType')} />
                            </SelectTrigger>
                            <SelectContent>
                              {productTypes.map((pt) => (
                                <SelectItem key={pt} value={pt}>
                                  {pt}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.productType && <p className="text-xs text-destructive">{errors.productType.message}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="buildingArea">
                        {t('contact.label.area')} <span className="text-destructive">*</span>
                      </Label>
                      <Input id="buildingArea" placeholder={t('contact.placeholder.area')} {...register('buildingArea')} />
                      {errors.buildingArea && <p className="text-xs text-destructive">{errors.buildingArea.message}</p>}
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="usage">
                        {t('contact.label.usage')} <span className="text-destructive">*</span>
                      </Label>
                      <Input id="usage" placeholder={t('contact.placeholder.usage')} {...register('usage')} />
                      {errors.usage && <p className="text-xs text-destructive">{errors.usage.message}</p>}
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="specialRequirements">{t('contact.label.special')}</Label>
                      <Input
                        id="specialRequirements"
                        placeholder={t('contact.placeholder.special')}
                        {...register('specialRequirements')}
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="message">
                        {t('contact.label.message')} <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        rows={4}
                        placeholder={t('contact.placeholder.message')}
                        {...register('message')}
                      />
                      {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                      >
                        {isSubmitting ? t('contact.submitting') : t('contact.submit')}
                      </Button>
                      <p className="mt-2 text-center text-xs text-muted-foreground">{t('contact.privacy')}</p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>

          {/* 右: 联系方式 + 承诺 + 地址 (40%) */}
          <div className="lg:col-span-2 space-y-5">
            <Card>
              <CardHeader>
                <CardTitle>{t('contact.direct.title')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild className="w-full bg-success text-success-foreground hover:bg-success/90">
                  <UniversalLink to={waUrl} target="_blank" rel="noreferrer">
                    <MessageCircle className="mr-1 size-4" />
                    WhatsApp: {MOCK_COMPANY.whatsapp}
                  </UniversalLink>
                </Button>
                <UniversalLink
                  to={`tel:${MOCK_COMPANY.phone}`}
                  className="flex items-center gap-3 rounded-lg border border-border/40 p-3 hover:bg-accent/10 transition-colors"
                >
                  <Phone className="size-4 text-primary" />
                  <div>
                    <div className="text-xs text-muted-foreground">{t('footer.phone')}</div>
                    <div className="text-sm font-medium">{MOCK_COMPANY.phone}</div>
                  </div>
                </UniversalLink>
                <UniversalLink
                  to={`mailto:${MOCK_COMPANY.email}`}
                  className="flex items-center gap-3 rounded-lg border border-border/40 p-3 hover:bg-accent/10 transition-colors"
                >
                  <Mail className="size-4 text-primary" />
                  <div>
                    <div className="text-xs text-muted-foreground">{t('footer.email')}</div>
                    <div className="text-sm font-medium">{MOCK_COMPANY.email}</div>
                  </div>
                </UniversalLink>
                <div className="flex items-center gap-3 rounded-lg border border-border/40 p-3">
                  <MessageCircle className="size-4 text-primary" />
                  <div>
                    <div className="text-xs text-muted-foreground">{t('contact.wechat.label')}</div>
                    <div className="text-sm font-medium">{t('contact.wechat.desc')}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5 flex items-start gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-accent" />
                <div>
                  <h2 className="font-semibold">{t('contact.guarantee.title')}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{t('contact.guarantee.body')}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t('contact.addresses.title')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {COMPANY_ADDRESSES_BILINGUAL.map((addr) => (
                  <div key={addr.city.en} className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <div className="text-sm font-medium">{baseLabel(addr.city[lang])}</div>
                      <div className="text-sm text-muted-foreground">{addr.address[lang]}</div>
                    </div>
                  </div>
                ))}
                <div
                  className="h-36 rounded-lg border border-border/40 bg-muted/40 flex items-center justify-center text-sm text-muted-foreground"
                  role="img"
                  aria-label={t('contact.mapLabel')}
                >
                  {t('contact.mapLabel')}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
