import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "@/components/Layout";
import HomePage from "@/pages/HomePage/HomePage";
import ProductsPage from "@/pages/ProductsPage/ProductsPage";
import SolutionsPage from "@/pages/SolutionsPage/SolutionsPage";
import ProjectsPage from "@/pages/ProjectsPage/ProjectsPage";
import AboutPage from "@/pages/AboutPage/AboutPage";
import ContactPage from "@/pages/ContactPage/ContactPage";
import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage";
import { DEFAULT_LANG, PAGE_PATHS, legacyTarget } from "@/lib/routes";

// 旧的无语言前缀路径（/products、/about…）→ 301 到 /en/<page>；未知路径 → 真实 404 页
function LegacyOrNotFound() {
  const { pathname } = useLocation();
  const page = legacyTarget(pathname);
  if (page) return <Navigate to={`${DEFAULT_LANG === 'en' ? '/en' : '/zh'}${PAGE_PATHS[page]}`} replace />;
  return <NotFoundPage />;
}

export default function App() {
  return (
    <Routes>
      {/* 语言化路由：每页中英各有独立 URL，如 /en/products、/zh/products */}
      <Route path="/:lang" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="solutions" element={<SolutionsPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      {/* 站点根 → 默认语言首页 */}
      <Route path="/" element={<Navigate to="/en" replace />} />
      <Route path="*" element={<LegacyOrNotFound />} />
    </Routes>
  );
}
