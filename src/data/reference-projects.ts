// EXPORTS: IReferenceProject, REFERENCE_PROJECTS, REF_REGION_LABELS, RefRegion
import type { Bilingual } from '@/lib/content';

export type RefRegion = 'singapore' | 'macao' | 'hongkong' | 'mainland' | 'philippines';

/** 真实交付项目记录（来自《将作重工简介》项目档案，配场景示意图） */
export interface IReferenceProject {
  id: string;
  name: Bilingual;
  region: RefRegion;
  location: Bilingual;
  steelWeight: string;
  image: string;
  highlight?: Bilingual;
}

export const REF_REGION_LABELS: Record<RefRegion, Bilingual> = {
  singapore: { en: 'Singapore', zh: '新加坡' },
  macao: { en: 'Macao, China', zh: '中国澳门' },
  hongkong: { en: 'Hong Kong, China', zh: '中国香港' },
  mainland: { en: 'Mainland China', zh: '中国内地' },
  philippines: { en: 'Philippines', zh: '菲律宾' },
};

const IMG = {
  metroDepot:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd7hrtyfi_ve_miaoda',
  metroRoof:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd5rpsccg_ve_miaoda',
  metroCanopy:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldeaf4fcdq_ve_miaoda',
  airportRoof:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldeaf4fegq_ve_miaoda',
  cargoCentre:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd7ssompi_ve_miaoda',
  warehouseRetail:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd7ssoomi_ve_miaoda',
  hotelKingpost:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd56vhwny_ve_miaoda',
  resortRoof:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd7skiejo_ve_miaoda',
  arena:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd7zlegda_ve_miaoda',
  waveStructure:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd6ludsaq_ve_miaoda',
  footbridge:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd7t5diho_ve_miaoda',
  noiseBarrier:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd6e666gg_ve_miaoda',
  parkingStructure:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd7ac5qji_ve_miaoda',
  heavyPlant:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd6rrxkyq_ve_miaoda',
  railwayStation:
    '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd6uuqibq_ve_miaoda',
};

export const REFERENCE_PROJECTS: IReferenceProject[] = [
  {
    id: 'ref-lta-cr101',
    name: { en: 'LTA CR101 Metro Depot', zh: '新加坡 LTA CR101 地铁维修站' },
    region: 'singapore',
    location: { en: 'Singapore (LTA)', zh: '新加坡（陆路交通管理局）' },
    steelWeight: '12,000 t',
    image: IMG.metroDepot,
    highlight: {
      en: '85 μm galvanizing + 4-coat paint system; 4 RTO & 5 ITA stationed for quality supervision',
      zh: '镀锌 85μm + 四涂层体系；4 名 RTO 与 5 名 ITA 驻厂监督质量',
    },
  },
  {
    id: 'ref-lta-j102',
    name: { en: 'LTA J102 Metro Station Roof', zh: '新加坡 LTA J102 地铁站钢结构屋顶' },
    region: 'singapore',
    location: { en: 'Singapore (LTA)', zh: '新加坡（陆路交通管理局）' },
    steelWeight: '2,000 t',
    image: IMG.metroRoof,
    highlight: {
      en: '1,900 t external-flange nodes — 15,000 flanges controlled by 3D total station',
      zh: '外法兰节点，15,000 个法兰由三维全站仪控制尺寸',
    },
  },
  {
    id: 'ref-lta-j107',
    name: { en: 'LTA J107 Metro Station Roof (Gek Poh)', zh: '新加坡 LTA J107 地铁站钢结构屋顶' },
    region: 'singapore',
    location: { en: 'Singapore (LTA)', zh: '新加坡（陆路交通管理局）' },
    steelWeight: '1,200 t',
    image: IMG.metroCanopy,
    highlight: {
      en: 'LTA factory audit passed; RTO stationed inspections throughout',
      zh: '通过 LTA 验厂，RTO 驻厂全程检查',
    },
  },
  {
    id: 'ref-t2c',
    name: { en: 'Changi Airport Terminal 2 Connect (T2C)', zh: '新加坡樟宜机场 T2 航站楼连接体（T2C）' },
    region: 'singapore',
    location: { en: 'Singapore (Changi Airport)', zh: '新加坡（樟宜机场）' },
    steelWeight: '4,500 t',
    image: IMG.airportRoof,
    highlight: {
      en: '209 kingposts in S355 (CHS 950×50, UB914 series) with 110,000 shear studs',
      zh: '209 支 S355 Kingpost（CHS950×50、UB914 系列），共用 11 万颗栓钉',
    },
  },
  {
    id: 'ref-sentosa',
    name: { en: 'Waterfront Hotel Kingpost, Resorts World Sentosa', zh: '圣淘沙名胜世界酒店 Kingpost 工程' },
    region: 'singapore',
    location: { en: 'Singapore (Sentosa)', zh: '新加坡（圣淘沙）' },
    steelWeight: '2,670 t',
    image: IMG.hotelKingpost,
    highlight: {
      en: 'S355 steel tubes over 21 m per unit; 700,000 shear studs (19×75)',
      zh: 'S355 钢管单支超 21 米，共用 70 万颗 19×75 栓钉',
    },
  },
  {
    id: 'ref-sats',
    name: { en: 'SATS New Cargo Centre, Changi Airport', zh: '樟宜机场新货运中心（SATS）' },
    region: 'singapore',
    location: { en: 'Singapore (Changi Airport)', zh: '新加坡（樟宜机场）' },
    steelWeight: '200 t',
    image: IMG.cargoCentre,
    highlight: {
      en: 'Factory-fabricated whole units, packed in sections for dimensional accuracy',
      zh: '工厂整体制作、分段装箱，确保尺寸精准',
    },
  },
  {
    id: 'ref-perennial',
    name: { en: 'Perennial Business City 8-Storey Warehouse Extension', zh: 'Perennial 商业城 8 层仓库零售大楼扩建改造' },
    region: 'singapore',
    location: { en: 'Singapore', zh: '新加坡' },
    steelWeight: '1,100 t',
    image: IMG.warehouseRetail,
  },
  {
    id: 'ref-londoner',
    name: { en: 'The Londoner Macao', zh: '澳门伦敦人' },
    region: 'macao',
    location: { en: 'Macao, China', zh: '中国澳门' },
    steelWeight: '8,000 t',
    image: IMG.resortRoof,
    highlight: {
      en: 'VIP lobby canopy, Crystal Palace roof & GRC-supported steel frame; 2-year renovation, now a city landmark',
      zh: 'VIP 大堂雨蓬、水晶宫屋面、GRC 背负主钢架；历时 2 年旧改，现为游客必打卡地标',
    },
  },
  {
    id: 'ref-galaxy',
    name: { en: 'Galaxy 3D Hotel Macao', zh: '澳门银河 3D 酒店' },
    region: 'macao',
    location: { en: 'Macao, China', zh: '中国澳门' },
    steelWeight: '6,800 t',
    image: IMG.hotelKingpost,
    highlight: { en: '19-floor hotel tower steelwork', zh: '共 19 楼酒店塔楼钢结构' },
  },
  {
    id: 'ref-athletes-center',
    name: { en: 'Macao Athletes Training & Concentration Centre', zh: '澳门运动员培训及集训中心' },
    region: 'macao',
    location: { en: 'Macao, China', zh: '中国澳门' },
    steelWeight: '14,000 t',
    image: IMG.arena,
  },
  {
    id: 'ref-cod-phase2',
    name: { en: 'City of Dreams Phase 2 — Water Park & Theatre', zh: '澳门新濠影汇二期（水上乐园主体及剧院）' },
    region: 'macao',
    location: { en: 'Macao, China', zh: '中国澳门' },
    steelWeight: '5,000 t',
    image: IMG.waveStructure,
    highlight: {
      en: 'Zaha Hadid team design; 40+ complex intersecting-pipe nodes, no two members identical, 3D total-station measured',
      zh: '扎哈·哈迪德团队作品；40 余个不同方向相贯线钢管节点，构件无一相同，三维全站仪实时测量',
    },
  },
  {
    id: 'ref-wangsha',
    name: { en: 'Mong Ha (WangSha) Stadium, Macao', zh: '澳门望厦体育馆' },
    region: 'macao',
    location: { en: 'Macao, China', zh: '中国澳门' },
    steelWeight: '4,000 t',
    image: IMG.arena,
    highlight: {
      en: '80 m tall; welded H columns, hot-rolled H beams and trusses in S355',
      zh: '建筑高 80 米；焊接 H 型钢骨柱、热轧 H 型钢梁与桁架，材质 S355',
    },
  },
  {
    id: 'ref-ckr',
    name: { en: 'Central Kowloon Route — Yau Ma Tei East Noise Enclosures', zh: '香港中九龙干线油麻地东全封闭隔音屏' },
    region: 'hongkong',
    location: { en: 'Hong Kong, China', zh: '中国香港' },
    steelWeight: '7,000 t',
    image: IMG.noiseBarrier,
    highlight: {
      en: 'Contract HY/2014/08 — full supply and installation of noise enclosures',
      zh: '合同编号 HY/2014/08——全隔音屏供应与安装',
    },
  },
  {
    id: 'ref-saumauPing',
    name: { en: 'Sau Mau Ping Pedestrian Bridge, Hong Kong', zh: '香港秀茂坪人行天桥' },
    region: 'hongkong',
    location: { en: 'Hong Kong, China', zh: '中国香港' },
    steelWeight: '2,100 t',
    image: IMG.footbridge,
    highlight: {
      en: '180 m long with 40 m elevation difference; 12 escalators integrated',
      zh: '全长 180 米，垂直高差 40 米，由 12 部自动扶梯组成',
    },
  },
  {
    id: 'ref-chiwan',
    name: { en: 'Shenzhen Chiwan Parking Complex', zh: '深圳赤湾停车场' },
    region: 'mainland',
    location: { en: 'Shenzhen, Guangdong', zh: '广东深圳' },
    steelWeight: '14,000 t',
    image: IMG.parkingStructure,
  },
  {
    id: 'ref-mingyang',
    name: { en: 'Mingyang Wind Turbine Equipment Factory (Complete Unit Project)', zh: '阳江高新区明阳风机装备制造厂整机项目' },
    region: 'mainland',
    location: { en: 'Yangjiang, Guangdong', zh: '广东阳江' },
    steelWeight: '—',
    image: IMG.heavyPlant,
    highlight: {
      en: 'Winner of the China Steel Structure Gold Award (14th series, batch 2)',
      zh: '荣获第十四届第二批中国钢结构金奖',
    },
  },
  {
    id: 'ref-nscr',
    name: { en: 'NSCR North-South Commuter Railway Stations (Malolos–Tutuban)', zh: '菲律宾南北通勤铁路车站（Malolos–Tutuban 段）' },
    region: 'philippines',
    location: { en: 'Guiguinto & Balagtas, Philippines', zh: '菲律宾 Guiguinto / Balagtas 车站' },
    steelWeight: '—',
    image: IMG.railwayStation,
  },
];
