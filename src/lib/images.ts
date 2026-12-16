// 站点素材: 本地静态资产 (public/images/), 随构建产物部署, 公网可直接访问
// 🔴 所有 public 静态路径 MUST 经 assetUrl() 标准化: 发布态应用挂在 /app/<appId>/ basePath 下,
//    裸绝对路径 (/images/xxx.jpg) 会打到域名根导致 404 (Resource load failed)。
import { resolveAppUrl } from '@lark-apaas/client-toolkit-lite';

/** 把 public 静态资源路径标准化为带应用 basePath 的可访问 URL */
export const assetUrl = (path: string): string => resolveAppUrl(path);

// 首页 Hero 主视觉: 大型钢结构厂房全景
export const HERO_IMAGE_URL = assetUrl('/images/hero-factory.jpg');

// 关于我们 - 工厂展示图 (数控切割 / 集装箱装柜 / 焊缝质检)
export const FACTORY_IMAGES = {
  productionLine: assetUrl('/images/cnc-cutting.jpg'),
  containerLoading: assetUrl('/images/container-loading.jpg'),
  qualityInspection: assetUrl('/images/weld-inspection.jpg'),
} as const;
