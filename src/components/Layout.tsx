import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import LanguageProvider from '@/components/LanguageProvider';
import { Toaster } from '@/components/ui/sonner';
import { ORGANIZATION_JSON_LD, useJsonLd } from '@/lib/seo';
import { isLang, splitLangPath } from '@/lib/routes';

// path 多页模式: 全局 chrome (Topbar + Footer + 浮动 WhatsApp + Toaster) 统一在 Layout 装配
// 语言由 URL 前缀 (/en/... /zh/...) 决定，非法语言段一律回落到英文站
export const Layout = () => {
  const { lang: langParam } = useParams<{ lang?: string }>();
  const { pathname } = useLocation();
  useJsonLd([ORGANIZATION_JSON_LD]);

  if (!isLang(langParam)) {
    const { rest } = splitLangPath(pathname);
    return <Navigate to={`/en${rest === '/' ? '' : rest}`} replace />;
  }

  return (
    <LanguageProvider lang={langParam}>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <WhatsAppFloat />
        <Toaster position="top-center" richColors closeButton />
      </div>
    </LanguageProvider>
  );
};
