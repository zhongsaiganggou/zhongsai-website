import { Outlet } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import LanguageProvider from '@/components/LanguageProvider';
import { ORGANIZATION_JSON_LD, useJsonLd } from '@/lib/seo';

// path 多页模式: 全局 chrome (Topbar + Footer + 浮动 WhatsApp) 统一在 Layout 装配, LanguageProvider 提供中英双语上下文
export const Layout = () => {
  useJsonLd([ORGANIZATION_JSON_LD]);

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </LanguageProvider>
  );
};
