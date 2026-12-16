import Link from '@/components/Link';
import { useLanguageSafe } from '@/lib/i18n';
import { useNoindex, useSeo } from '@/lib/seo';

// 真实 404 页：Cloudflare Pages 对未命中静态文件的路径返回 404 状态并渲染本页（404.html）
// 客户端路由命中未定义路径时同样渲染这里，并用 noindex 避免被收录。
export default function NotFoundPage() {
  const { lang } = useLanguageSafe();
  const copy =
    lang === 'zh'
      ? { title: '页面不存在', body: '你访问的地址不存在或已移动，可以回到首页，或直接联系我们获取报价。', home: '返回首页', contact: '联系我们' }
      : { title: 'Page not found', body: 'The page you requested does not exist or has moved. Go back to the homepage, or contact us for a quote.', home: 'Back to homepage', contact: 'Contact us' };

  useSeo(`${copy.title} | ZhongSai`, copy.body);
  useNoindex();

  return (
    <div className="flex flex-col items-center justify-center py-24 px-4 text-center">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-lg font-medium mb-2">{copy.title}</p>
      <p className="text-muted-foreground mb-8 max-w-md">{copy.body}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          {copy.home}
        </Link>
        <Link to="/contact" className="rounded-md border border-border px-4 py-2 text-sm font-semibold">
          {copy.contact}
        </Link>
      </div>
    </div>
  );
}
