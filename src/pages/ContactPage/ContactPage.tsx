import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { AlertTriangle, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { INQUIRY_WHATSAPP, MOCK_COMPANY } from '@/data/company';
import { ALL_COUNTRIES } from '@/data/countries';
import { MOCK_PRODUCTS } from '@/data/products';
import { COMPANY_ADDRESSES_BILINGUAL, PRODUCT_BILINGUAL } from '@/lib/content';
import { saveInquiry, type IInquiry } from '@/lib/inquiries';
import { UniversalLink } from '@lark-apaas/client-toolkit-lite';
import { useLanguage, useT } from '@/lib/i18n';
import { PAGE_SEO } from '@/lib/routes';
import { useSeo } from '@/lib/seo';

const SEO = PAGE_SEO.contact;

export default function ContactPage() {
  // 提交结果: null = 未提交; opened=true = WhatsApp 已打开; false = 被拦截需手动点击
  const [handoff, setHandoff] = useState<{ url: string; opened: boolean } | null>(null);
  const location = useLocation();
  const { lang } = useLanguage();
  const t = useT();

  // 产品类型下拉选项 (随语言切换) + "其他"
  const productTypes = [...MOCK_PRODUCTS.map((p) => PRODUCT_BILINGUAL[p.id].name[lang]), t('contact.otherOption')];

  // 校验 schema: 错误信息随语言切换
  const inquirySchema = z.object({
    name: z.string().optional(),
    email: z.string().email(t('contact.error.email')).or(z.literal('')).optional(),
    phone: z.string().min(6, t('contact.error.phone')),
    wechatId: z.string().min(1, t('contact.error.wechat')),
    country: z.string().min(1, t('contact.error.country')),
    productType: z.string().min(1, t('contact.error.productType')),
    buildingArea: z.string().optional(),
    usage: z.string().optional(),
    specialRequirements: z.string().optional(),
    message: z.string().optional(),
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
      wechatId: '',
      country: '',
      productType: '',
      buildingArea: '',
      usage: '',
      specialRequirements: '',
      message: '',
    },
  });

  useSeo(SEO[lang].title, SEO[lang].description);

  // Get Quote 跳转 (#quote-form): 挂载 / hash 变化时滚动到表单, 配合 scroll-mt-24 避开固定 Topbar
  useEffect(() => {
    if (location.hash !== '#quote-form') return;
    const timer = window.setTimeout(() => {
      document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  // 把表单内容整理成 WhatsApp 预填消息（中英各一套），让询盘真正离开浏览器
  const buildWhatsAppMessage = (values: InquiryFormValues) => {
    const rows: [string, string][] =
      lang === 'zh'
        ? [
            ['姓名', values.name || '-'],
            ['电话 / WhatsApp', values.phone],
            ['微信', values.wechatId],
            ['邮箱', values.email || '-'],
            ['国家 / 地区', values.country],
            ['产品类型', values.productType],
            ['建筑面积', values.buildingArea || '-'],
            ['用途', values.usage || '-'],
            ['特殊要求', values.specialRequirements || '-'],
            ['需求说明', values.message || '-'],
          ]
        : [
            ['Name', values.name || '-'],
            ['Phone / WhatsApp', values.phone],
            ['WeChat', values.wechatId],
            ['Email', values.email || '-'],
            ['Country', values.country],
            ['Product type', values.productType],
            ['Building area', values.buildingArea || '-'],
            ['Usage', values.usage || '-'],
            ['Special requirements', values.specialRequirements || '-'],
            ['Message', values.message || '-'],
          ];
    const header = lang === 'zh' ? '【中赛钢构 · 网站询盘】' : '[ZhongSai website inquiry]';
    return [header, ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n');
  };

  const onSubmit = (values: InquiryFormValues) => {
    // 1) 浏览器留底（submit 失败也不丢线索，团队后续可核对）
    const inquiry: IInquiry = {
      id: `inq_${Date.now()}`,
      name: values.name ?? '',
      email: values.email ?? '',
      phone: values.phone,
      wechatId: values.wechatId,
      country: values.country,
      productType: values.productType,
      buildingArea: values.buildingArea ?? '',
      usage: values.usage ?? '',
      specialRequirements: values.specialRequirements ?? '',
      message: values.message ?? '',
      submittedAt: new Date().toISOString(),
      source: 'user',
    };
    saveInquiry(inquiry);

    // 2) 生成 WhatsApp 深链并真实跳转（询盘离开浏览器才算送到）
    const url = `https://wa.me/${INQUIRY_WHATSAPP}?text=${encodeURIComponent(buildWhatsAppMessage(values))}`;
    let opened = false;
    try {
      const win = window.open(url, '_blank', 'noopener,noreferrer');
      opened = Boolean(win);
    } catch {
      opened = false;
    }

    if (opened) {
      toast.success(t('contact.toastSuccess'));
    } else {
      toast.error(t('contact.toastFail'));
    }
    setHandoff({ url, opened });
    reset();
  };

  const waUrl = `https://wa.me/${INQUIRY_WHATSAPP}?text=${encodeURIComponent(t('common.whatsappPrefill'))}`;

  const baseLabel = (city: string, isOffice?: boolean) =>
    isOffice ? city : lang === 'zh' ? `${city}${t('contact.baseLabel')}` : `${city} ${t('contact.baseLabel')}`;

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
            {handoff ? (
              <Card className={handoff.opened ? 'border-success/40' : 'border-accent/50'}>
                <CardContent className="p-8 text-center space-y-4">
                  {handoff.opened ? (
                    <CheckCircle2 className="mx-auto size-12 text-success" />
                  ) : (
                    <AlertTriangle className="mx-auto size-12 text-accent" />
                  )}
                  <CardTitle className="text-2xl">
                    {handoff.opened ? t('contact.success.title') : t('contact.fail.title')}
                  </CardTitle>
                  <p className="text-muted-foreground">
                    {handoff.opened ? t('contact.success.body') : t('contact.fail.body')}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <Button asChild className="bg-success text-success-foreground hover:bg-success/90">
                      <UniversalLink to={handoff.url} target="_blank" rel="noreferrer">
                        <MessageCircle className="mr-1 size-4" />
                        {handoff.opened ? t('contact.success.whatsapp') : t('contact.fail.whatsapp')}
                      </UniversalLink>
                    </Button>
                    <Button variant="outline" onClick={() => setHandoff(null)}>
                      {t('contact.success.again')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card id="quote-form" className="scroll-mt-24">
                <CardHeader>
                  <CardTitle>{t('contact.form.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">
                        {t('contact.label.name')}
                      </Label>
                      <Input id="name" placeholder={t('contact.placeholder.name')} {...register('name')} />
                      {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email">
                        {t('contact.label.email')}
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
                      <Label htmlFor="wechatId">
                        {t('contact.label.wechat')} <span className="text-destructive">*</span>
                      </Label>
                      <Input id="wechatId" placeholder={t('contact.placeholder.wechat')} {...register('wechatId')} />
                      {errors.wechatId && <p className="text-xs text-destructive">{errors.wechatId.message}</p>}
                      <p className="text-xs text-muted-foreground">{t('contact.hint.wechat')}</p>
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
                              {ALL_COUNTRIES.map((c) => (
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
                        {t('contact.label.area')}
                      </Label>
                      <Input id="buildingArea" placeholder={t('contact.placeholder.area')} {...register('buildingArea')} />
                      {errors.buildingArea && <p className="text-xs text-destructive">{errors.buildingArea.message}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="usage">
                        {t('contact.label.usage')}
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
                        {t('contact.label.message')}
                      </Label>
                      <Textarea
                        id="message"
                        rows={4}
                        placeholder={t('contact.placeholder.message')}
                        {...register('message')}
                      />
                      {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label>图纸 / 照片 · Drawings & photos</Label>
                      <p className="rounded-md border border-dashed border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
                        {t('contact.attachments.note')}
                      </p>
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
                <UniversalLink
                  to={MOCK_COMPANY.wecomUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-border/40 p-3 hover:bg-accent/10 transition-colors"
                >
                  <MessageCircle className="size-4 text-primary" />
                  <div>
                    <div className="text-xs text-muted-foreground">{t('contact.wechat.label')}</div>
                    <div className="text-sm font-medium">{t('contact.wechat.desc')}</div>
                  </div>
                </UniversalLink>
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
                      <div className="text-sm font-medium">{baseLabel(addr.city[lang], addr.isOffice)}</div>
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
