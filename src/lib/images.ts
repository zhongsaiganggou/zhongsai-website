// generate_image 生成的站点素材, 路径按工具返回原样引用
const IMG_BASE =
  '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2F';

// 首页 Hero 主视觉: 大型钢结构厂房全景
export const HERO_IMAGE_URL = `${IMG_BASE}aadldd2b5j2as_ve_miaoda`;

// 关于我们 - 工厂展示图 (数控切割 / 集装箱装柜 / 焊缝质检)
export const FACTORY_IMAGES = {
  productionLine: `${IMG_BASE}aadldd22jwcbs_ve_miaoda`,
  containerLoading: `${IMG_BASE}aadldd25vngju_ve_miaoda`,
  qualityInspection: `${IMG_BASE}aadldd2qmegnu_ve_miaoda`,
} as const;
