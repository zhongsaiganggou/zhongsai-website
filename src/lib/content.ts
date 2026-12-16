// 业务实体双语内容映射 (产品 / 解决方案 / 案例 / FAQ / 卖点 / 时间线 / 团队 / 认证 / 地址)
import type { Lang } from '@/lib/i18n';
import type { ProjectRegion } from '@/data/projects';

export type Bilingual<T = string> = Record<Lang, T>;

export type RegionFilter = ProjectRegion | 'all';

// ============ 产品双语内容 ============
export interface ProductBilingualEntry {
  name: Bilingual;
  description: Bilingual;
  scenes: Bilingual;
  advantages: Bilingual<string[]>;
  span: Bilingual;
  eaveHeight: Bilingual;
  load: Bilingual;
}

export const PRODUCT_BILINGUAL: Record<string, ProductBilingualEntry> = {
  '1': {
    name: { en: 'Steel Workshop / Factory Building', zh: '钢结构厂房 / 车间' },
    description: {
      en: 'Engineered for 5-50t overhead cranes with clear spans up to 50m. Fabricated from Q355B steel with special anti-corrosion and heat-resistant options for demanding production environments.',
      zh: '承载 5-50 吨行吊，单跨最大 50 米，Q355B 优质钢材制造，支持特殊防腐耐高温设计。',
    },
    scenes: { en: 'Industrial manufacturing · Processing plants · Assembly workshops', zh: '工业制造、加工厂、装配厂' },
    advantages: {
      en: ['1mm CNC cutting precision', '99.9% weld flaw detection pass rate', 'Three-level quality inspection'],
      zh: ['数控下料精度 1mm', '焊缝探伤 99.9% 合格率', '三级质检体系'],
    },
    span: { en: 'Max 50m', zh: '最大 50 米' },
    eaveHeight: { en: '6-12m', zh: '6-12 米' },
    load: { en: '5-50t crane', zh: '5-50 吨行吊' },
  },
  '2': {
    name: { en: 'Steel Warehouse / Logistics Center', zh: '钢结构仓库 / 物流园' },
    description: {
      en: 'Clear heights above 12m with optional cold-storage sandwich panels, multiple sectional doors and integrated loading docks for logistics operations.',
      zh: '层高 12 米以上，可做冷库保温夹芯板，多扇提升门与卸货平台一体化设计。',
    },
    scenes: { en: 'Logistics parks · Cold storage · Distribution centers', zh: '物流仓储、冷库、配送中心' },
    advantages: {
      en: ['12m+ clear height design', 'Cold storage panel options', 'Integrated loading docks'],
      zh: ['12 米以上净高设计', '保温夹芯板可选', '卸货平台一体化'],
    },
    span: { en: 'Max 50m', zh: '最大 50 米' },
    eaveHeight: { en: '12m+', zh: '12 米以上' },
    load: { en: 'Standard', zh: '标准配置' },
  },
  '3': {
    name: { en: 'Steel Garage', zh: '钢结构车库' },
    description: {
      en: 'Clear spans up to 24m with roller or sectional doors and optional office mezzanine — fast to erect, easy to expand.',
      zh: '单跨最大 24 米，卷帘门/提升门可选，可做二层办公隔层，安装快速。',
    },
    scenes: { en: 'Home garages · Commercial garages · Fleet garages', zh: '家用车库、商用车库、车队车库' },
    advantages: {
      en: ['Clear span up to 24m', 'Roller / sectional doors', 'Fast bolted erection'],
      zh: ['单跨最大 24 米', '卷帘门/提升门配置', '螺栓拼装快速安装'],
    },
    span: { en: 'Max 24m', zh: '最大 24 米' },
    eaveHeight: { en: '3-6m', zh: '3-6 米' },
    load: { en: 'Roller door', zh: '卷帘门配置' },
  },
  '4': {
    name: { en: 'Commercial Steel Building', zh: '商业钢结构建筑' },
    description: {
      en: 'Column-free commercial spaces for supermarkets, malls, 4S dealerships and showrooms — with glass curtain walls, skylights and optional mezzanine floors.',
      zh: '超市 / 商场 / 4S 店 / 展厅，大空间无柱，玻璃幕墙采光顶，可做多层隔层。',
    },
    scenes: { en: 'Supermarkets · Shopping malls · Showrooms', zh: '超市、商场、4S 店、展厅' },
    advantages: {
      en: ['Glass curtain walls & skylights', 'Multi-storey mezzanine design', 'Column-free large spaces'],
      zh: ['玻璃幕墙与采光顶', '多层隔层设计', '无柱大空间'],
    },
    span: { en: 'Max 50m', zh: '最大 50 米' },
    eaveHeight: { en: '6-20m', zh: '6-20 米' },
    load: { en: 'Multi-storey', zh: '可做多层' },
  },
  '5': {
    name: { en: 'Agricultural Steel Building', zh: '农业钢结构建筑' },
    description: {
      en: 'Ammonia-resistant anti-corrosion structures for livestock, greenhouses and grain storage — with ventilation, insulation and wind/snow load engineering.',
      zh: '养殖棚 / 温室 / 粮仓，特殊防腐耐氨气处理，通风保温系统，抗风雪设计。',
    },
    scenes: { en: 'Livestock sheds · Greenhouses · Grain storage', zh: '养殖棚、温室、粮仓、农产品加工' },
    advantages: {
      en: ['Ammonia-resistant coating', 'Ventilation & insulation systems', 'Wind & snow load engineering'],
      zh: ['耐氨气特殊防腐', '通风保温系统', '抗风雪载荷设计'],
    },
    span: { en: 'Max 50m', zh: '最大 50 米' },
    eaveHeight: { en: '4-10m', zh: '4-10 米' },
    load: { en: 'Anti-corrosion', zh: '特殊防腐' },
  },
  '6': {
    name: { en: 'Special Steel Structure', zh: '特殊钢结构建筑' },
    description: {
      en: 'Custom-shaped modular buildings — gas stations, toll stations, guard houses and temporary structures — relocatable with fire & corrosion treatment.',
      zh: '加油站 / 收费站 / 岗亭 / 临时建筑，异形定制，模块化可搬迁，防火防腐特殊处理。',
    },
    scenes: { en: 'Gas stations · Toll stations · Guard houses', zh: '加油站、收费站、岗亭、临时建筑' },
    advantages: {
      en: ['Custom-shape fabrication', 'Modular & relocatable', 'Fire & corrosion treatment'],
      zh: ['异形定制加工', '模块化可搬迁', '防火防腐处理'],
    },
    span: { en: 'Custom', zh: '按需定制' },
    eaveHeight: { en: '3-8m', zh: '3-8 米' },
    load: { en: 'Modular', zh: '模块化' },
  },
};

// ============ 解决方案双语内容 ============
export interface SolutionBilingualEntry {
  industry: Bilingual;
  painPoint: Bilingual;
  solution: Bilingual;
  caseRef: Bilingual;
}

export const SOLUTION_BILINGUAL: Record<string, SolutionBilingualEntry> = {
  '1': {
    industry: { en: 'Industrial Manufacturing', zh: '工业制造' },
    painPoint: { en: 'Long construction cycles and limited overhead crane loads', zh: '建设周期长、行吊载荷受限' },
    solution: { en: 'Steel workshops engineered for 5-50t cranes with clear spans up to 50m', zh: '支持 5-50 吨行吊的钢结构厂房，单跨可达 50 米' },
    caseRef: { en: '50m-span workshop in Malaysia', zh: '马来西亚 50 米跨度厂房' },
  },
  '2': {
    industry: { en: 'Logistics & Warehousing', zh: '物流仓储' },
    painPoint: { en: 'Need high clear heights and cold storage insulation', zh: '需要高净空与冷库保温' },
    solution: { en: '12m+ warehouses with sandwich panels, sectional doors and loading docks', zh: '12 米以上净高仓库、保温夹芯板、卸货平台' },
    caseRef: { en: 'Cold storage project in Indonesia', zh: '印尼冷库项目' },
  },
  '3': {
    industry: { en: 'Commercial & Retail', zh: '商业零售' },
    painPoint: { en: 'Column-free space and natural daylighting required', zh: '大空间无柱、自然采光' },
    solution: { en: 'Multi-storey steel buildings with glass curtain walls and skylights', zh: '多层钢结构建筑，玻璃幕墙与采光顶' },
    caseRef: { en: 'Car showroom in Saudi Arabia', zh: '沙特汽车展厅' },
  },
  '4': {
    industry: { en: 'Public Buildings', zh: '公共建筑' },
    painPoint: { en: 'Tight schedules and large-span halls', zh: '工期紧、大跨度厅堂' },
    solution: { en: 'Prefab steel sports halls and school halls to EN standards, fast erection', zh: '预制钢结构体育馆 / 学校厅堂，快速安装，符合 EN 标准' },
    caseRef: { en: 'School hall in Nigeria', zh: '尼日利亚学校礼堂' },
  },
  '5': {
    industry: { en: 'Agriculture & Farming', zh: '农业养殖' },
    painPoint: { en: 'Ammonia corrosion and ventilation requirements', zh: '氨气腐蚀、通风要求' },
    solution: { en: 'Anti-corrosion livestock sheds with ventilation and insulation systems', zh: '防腐养殖棚，配套通风与保温系统' },
    caseRef: { en: 'Livestock shed in Kenya', zh: '肯尼亚养殖棚' },
  },
  '6': {
    industry: { en: 'Mining & Energy', zh: '矿业能源' },
    painPoint: { en: 'Harsh environments and heavy loads', zh: '严苛环境、重载荷' },
    solution: { en: 'Heavy-duty processing plants and pipe racks with anti-corrosion coatings', zh: '重型选矿厂房、管架与防腐涂层' },
    caseRef: { en: 'Processing plant in Brazil', zh: '巴西选矿厂' },
  },
  '7': {
    industry: { en: 'Automotive & Garage', zh: '汽车与车库' },
    painPoint: { en: 'Fast build with flexible door types and layouts', zh: '建得快、门型与布局灵活' },
    solution: { en: 'Steel garages and showrooms with roller doors and optional office mezzanine', zh: '钢结构车库与展厅，配卷帘门与可选办公隔层' },
    caseRef: { en: 'Steel garage in UAE', zh: '阿联酋车库项目' },
  },
  '8': {
    industry: { en: 'Special Purpose', zh: '特殊用途' },
    painPoint: { en: 'Custom shapes and relocatability', zh: '异形定制、可搬迁' },
    solution: { en: 'Modular special buildings: gas stations, toll stations, guard houses', zh: '模块化特殊建筑：加油站、收费站、岗亭' },
    caseRef: { en: 'Gas station in Mexico', zh: '墨西哥加油站' },
  },
};

// 解决方案 slug → 产品 id 映射 (内链互链用)
export const SOLUTION_SLUG_TO_PRODUCT_ID: Record<string, string> = {
  workshop: '1',
  warehouse: '2',
  garage: '3',
  commercial: '4',
  agricultural: '5',
  special: '6',
};

// ============ 项目案例双语内容 ============
export interface ProjectBilingualEntry {
  name: Bilingual;
  location: Bilingual;
  productType: Bilingual;
  testimonial?: Bilingual; // 客户评价 (市场案例)；交付档案项目无评价
  note?: Bilingual; // 项目技术亮点 (来自交付档案)
}

export const PROJECT_BILINGUAL: Record<string, ProjectBilingualEntry> = {
  '1': {
    name: { en: 'Steel Warehouse in Malaysia', zh: '马来西亚钢结构仓库' },
    location: { en: 'Kuala Lumpur, Malaysia', zh: '吉隆坡，马来西亚' },
    productType: { en: 'Steel Warehouse', zh: '钢结构仓库' },
    testimonial: { en: 'CIDB certified and clearance went smoothly. Delivered exactly on schedule.', zh: 'CIDB 认证齐全，清关顺利，按时交付。' },
  },
  '2': {
    name: { en: 'Steel Workshop in UAE', zh: '阿联酋钢结构车间' },
    location: { en: 'Dubai, UAE', zh: '迪拜，阿联酋' },
    productType: { en: 'Steel Workshop', zh: '钢结构车间' },
    testimonial: { en: 'The heat-resistant anti-corrosion coating passed acceptance in one go.', zh: '耐高温防腐涂层一次性通过验收。' },
  },
  '3': {
    name: { en: 'Processing Plant in Nigeria', zh: '尼日利亚加工厂' },
    location: { en: 'Lagos, Nigeria', zh: '拉各斯，尼日利亚' },
    productType: { en: 'Steel Workshop', zh: '钢结构车间' },
    testimonial: { en: 'Numbered components made erection easy for our local workers.', zh: '构件编号让当地工人轻松完成安装。' },
  },
  '4': {
    name: { en: 'Logistics Center in Brazil', zh: '巴西物流中心' },
    location: { en: 'São Paulo, Brazil', zh: '圣保罗，巴西' },
    productType: { en: 'Steel Warehouse', zh: '钢结构仓库' },
    testimonial: { en: 'The full accessories package saved us weeks of local sourcing.', zh: '全套配套节省了数周的当地采购时间。' },
  },
  // —— 交付档案项目 (17 条, 与 projects.ts 的 ref-* 条目一一对应) ——
  'ref-lta-cr101': {
    name: { en: 'LTA CR101 Metro Depot', zh: '新加坡 LTA CR101 地铁维修站' },
    location: { en: 'Singapore (LTA)', zh: '新加坡（陆路交通管理局）' },
    productType: { en: 'Metro & Rail Structures', zh: '轨道交通钢结构' },
    note: { en: '85 μm galvanizing + 4-coat paint system; 4 RTO & 5 ITA stationed for quality supervision', zh: '镀锌 85μm + 四涂层体系；4 名 RTO 与 5 名 ITA 驻厂监督质量' },
  },
  'ref-lta-j102': {
    name: { en: 'LTA J102 Metro Station Roof', zh: '新加坡 LTA J102 地铁站钢结构屋顶' },
    location: { en: 'Singapore (LTA)', zh: '新加坡（陆路交通管理局）' },
    productType: { en: 'Metro & Rail Structures', zh: '轨道交通钢结构' },
    note: { en: '1,900 t external-flange nodes — 15,000 flanges controlled by 3D total station', zh: '外法兰节点 1,900 吨，15,000 个法兰由三维全站仪控制尺寸' },
  },
  'ref-lta-j107': {
    name: { en: 'LTA J107 Metro Station Roof (Gek Poh)', zh: '新加坡 LTA J107 地铁站钢结构屋顶' },
    location: { en: 'Singapore (LTA)', zh: '新加坡（陆路交通管理局）' },
    productType: { en: 'Metro & Rail Structures', zh: '轨道交通钢结构' },
    note: { en: 'LTA factory audit passed; RTO stationed inspections throughout', zh: '通过 LTA 验厂，RTO 驻厂全程检查' },
  },
  'ref-t2c': {
    name: { en: 'Changi Airport Terminal 2 Connect (T2C)', zh: '新加坡樟宜机场 T2 航站楼连接体（T2C）' },
    location: { en: 'Singapore (Changi Airport)', zh: '新加坡（樟宜机场）' },
    productType: { en: 'Airport Facilities', zh: '机场设施钢结构' },
    note: { en: '209 kingposts in S355 (CHS 950×50, UB914 series) with 110,000 shear studs', zh: '209 支 S355 Kingpost（CHS950×50、UB914 系列），共用 11 万颗栓钉' },
  },
  'ref-sentosa': {
    name: { en: 'Waterfront Hotel Kingpost, Resorts World Sentosa', zh: '圣淘沙名胜世界酒店 Kingpost 工程' },
    location: { en: 'Singapore (Sentosa)', zh: '新加坡（圣淘沙）' },
    productType: { en: 'Hospitality & Resorts', zh: '酒店度假村钢结构' },
    note: { en: 'S355 steel tubes over 21 m per unit; 700,000 shear studs (19×75)', zh: 'S355 钢管单支超 21 米，共用 70 万颗 19×75 栓钉' },
  },
  'ref-sats': {
    name: { en: 'SATS New Cargo Centre, Changi Airport', zh: '樟宜机场新货运中心（SATS）' },
    location: { en: 'Singapore (Changi Airport)', zh: '新加坡（樟宜机场）' },
    productType: { en: 'Airport Facilities', zh: '机场设施钢结构' },
    note: { en: 'Factory-fabricated whole units, packed in sections for dimensional accuracy', zh: '工厂整体制作、分段装箱，确保尺寸精准' },
  },
  'ref-perennial': {
    name: { en: 'Perennial Business City 8-Storey Warehouse Extension', zh: 'Perennial 商业城 8 层仓库零售大楼扩建改造' },
    location: { en: 'Singapore', zh: '新加坡' },
    productType: { en: 'Steel Warehouse', zh: '钢结构仓库' },
  },
  'ref-londoner': {
    name: { en: 'The Londoner Macao', zh: '澳门伦敦人' },
    location: { en: 'Macao, China', zh: '中国澳门' },
    productType: { en: 'Hospitality & Resorts', zh: '酒店度假村钢结构' },
    note: { en: 'VIP lobby canopy, Crystal Palace roof & GRC-supported steel frame; 2-year renovation, now a city landmark', zh: 'VIP 大堂雨蓬、水晶宫屋面、GRC 背负主钢架；历时 2 年旧改，现为游客必打卡地标' },
  },
  'ref-galaxy': {
    name: { en: 'Galaxy 3D Hotel Macao', zh: '澳门银河 3D 酒店' },
    location: { en: 'Macao, China', zh: '中国澳门' },
    productType: { en: 'Hospitality & Resorts', zh: '酒店度假村钢结构' },
    note: { en: '19-floor hotel tower steelwork', zh: '共 19 楼酒店塔楼钢结构' },
  },
  'ref-athletes-center': {
    name: { en: 'Macao Athletes Training & Concentration Centre', zh: '澳门运动员培训及集训中心' },
    location: { en: 'Macao, China', zh: '中国澳门' },
    productType: { en: 'Stadium & Arena', zh: '体育场馆钢结构' },
  },
  'ref-cod-phase2': {
    name: { en: 'City of Dreams Phase 2 — Water Park & Theatre', zh: '澳门新濠影汇二期（水上乐园主体及剧院）' },
    location: { en: 'Macao, China', zh: '中国澳门' },
    productType: { en: 'Theme Park & Theatre', zh: '主题乐园剧院钢结构' },
    note: { en: 'Zaha Hadid team design; 40+ complex intersecting-pipe nodes, no two members identical, 3D total-station measured', zh: '扎哈·哈迪德团队作品；40 余个不同方向相贯线钢管节点，构件无一相同，三维全站仪实时测量' },
  },
  'ref-wangsha': {
    name: { en: 'Mong Ha (WangSha) Stadium, Macao', zh: '澳门望厦体育馆' },
    location: { en: 'Macao, China', zh: '中国澳门' },
    productType: { en: 'Stadium & Arena', zh: '体育场馆钢结构' },
    note: { en: '80 m tall; welded H columns, hot-rolled H beams and trusses in S355', zh: '建筑高 80 米；焊接 H 型钢骨柱、热轧 H 型钢梁与桁架，材质 S355' },
  },
  'ref-ckr': {
    name: { en: 'Central Kowloon Route — Yau Ma Tei East Noise Enclosures', zh: '香港中九龙干线油麻地东全封闭隔音屏' },
    location: { en: 'Hong Kong, China', zh: '中国香港' },
    productType: { en: 'Public Infrastructure', zh: '公共基础设施钢结构' },
    note: { en: 'Contract HY/2014/08 — full supply and installation of noise enclosures', zh: '合同编号 HY/2014/08——全隔音屏供应与安装' },
  },
  'ref-saumauPing': {
    name: { en: 'Sau Mau Ping Pedestrian Bridge, Hong Kong', zh: '香港秀茂坪人行天桥' },
    location: { en: 'Hong Kong, China', zh: '中国香港' },
    productType: { en: 'Public Infrastructure', zh: '公共基础设施钢结构' },
    note: { en: '180 m long with 40 m elevation difference; 12 escalators integrated', zh: '全长 180 米，垂直高差 40 米，由 12 部自动扶梯组成' },
  },
  'ref-chiwan': {
    name: { en: 'Shenzhen Chiwan Parking Complex', zh: '深圳赤湾停车场' },
    location: { en: 'Shenzhen, Guangdong', zh: '广东深圳' },
    productType: { en: 'Parking Structure', zh: '停车楼钢结构' },
  },
  'ref-mingyang': {
    name: { en: 'Mingyang Wind Turbine Equipment Factory', zh: '阳江高新区明阳风机装备制造厂整机项目' },
    location: { en: 'Yangjiang, Guangdong', zh: '广东阳江' },
    productType: { en: 'Steel Workshop', zh: '钢结构车间' },
    note: { en: 'Winner of the China Steel Structure Gold Award (14th series, batch 2)', zh: '荣获第十四届第二批中国钢结构金奖' },
  },
  'ref-nscr': {
    name: { en: 'NSCR North-South Commuter Railway Stations (Malolos–Tutuban)', zh: '菲律宾南北通勤铁路车站（Malolos–Tutuban 段）' },
    location: { en: 'Guiguinto & Balagtas, Philippines', zh: '菲律宾 Guiguinto / Balagtas 车站' },
    productType: { en: 'Metro & Rail Structures', zh: '轨道交通钢结构' },
  },
};

// ============ FAQ 双语内容 ============
export interface FaqBilingualEntry {
  question: Bilingual;
  answer: Bilingual;
}

export const FAQ_BILINGUAL: Record<string, FaqBilingualEntry> = {
  '1': {
    question: { en: 'What is your production capacity and factory scale?', zh: '你们的产能与工厂规模如何？' },
    answer: {
      en: 'We run two production bases in Dongguan and Huizhou with 100,000 sqm of modern workshops, 300+ skilled workers and an annual capacity of 100,000 tons.',
      zh: '我们在东莞与惠州设有两大生产基地，拥有 10 万平方米现代化厂房、300 余名熟练工人，年产能达 10 万吨。',
    },
  },
  '2': {
    question: { en: 'How fast can you deliver a steel building?', zh: '钢结构建筑交货周期多快？' },
    answer: {
      en: 'Standard lead time is 20 days. For urgent projects we can coordinate production and deliver in as fast as 7 days.',
      zh: '常规订单标准交期 20 天。紧急项目可协调生产，最快 7 天交付。',
    },
  },
  '3': {
    question: { en: 'Do you provide one-stop export service?', zh: '你们提供一站式出口服务吗？' },
    answer: {
      en: 'Yes. We handle the whole chain: drawing deepening, fabrication, accessories supply, container loading, customs declaration, sea freight, clearance documents and remote installation guidance.',
      zh: '是的。我们提供全流程服务：图纸深化、生产、配套供应、装柜、报关、海运、清关资料与远程安装指导。',
    },
  },
  '4': {
    question: { en: 'How do you ensure quality for export projects?', zh: '如何保证出口项目质量？' },
    answer: {
      en: 'Q355B steel, 1mm CNC cutting precision, 99.9% weld flaw detection pass rate and three-level quality inspection. All buildings are engineered to GB / ASTM / EN standards.',
      zh: '采用 Q355B 钢材、1mm 精度数控下料、99.9% 焊缝探伤合格率与三级质检体系。所有建筑符合 GB / ASTM / EN 标准。',
    },
  },
  '5': {
    question: { en: 'Which countries do you export to?', zh: '你们出口到哪些国家？' },
    answer: {
      en: 'We have exported to 40+ countries, with core markets in Southeast Asia, the Middle East, Africa and Latin America. In 2025 alone we shipped over 700 standard containers.',
      zh: '我们已出口至 60 多个国家，核心市场覆盖东南亚、中东、非洲与拉美。仅 2025 年就出口超 700 个标准箱。',
    },
  },
  '6': {
    question: { en: 'Is installation difficult for overseas buyers?', zh: '海外买家安装困难吗？' },
    answer: {
      en: 'Not at all. All components are pre-numbered with detailed drawings — like building blocks. Local workers can erect them easily, with 24h WeChat support from our Chinese-speaking team.',
      zh: '不困难。所有构件预编号并配详细图纸——像搭积木一样，当地普通工人即可组装，全中文团队提供 24 小时微信支持。',
    },
  },
};

// ============ 核心卖点双语内容 ============
export interface SellingPointBilingualEntry {
  title: Bilingual;
  description: Bilingual;
}

export const SELLING_POINT_BILINGUAL: Record<string, SellingPointBilingualEntry> = {
  '1': {
    title: { en: 'Source Factory', zh: '源头工厂' },
    description: { en: 'Dual bases in Dongguan & Huizhou, 100,000 sqm workshops, 300+ workers, 100,000t annual capacity.', zh: '东莞惠州双基地，10 万平车间，300+ 工人，年产能 10 万吨。' },
  },
  '2': {
    title: { en: 'Fast Delivery', zh: '交期快' },
    description: { en: 'Standard 20-day delivery; urgent orders deliverable in as fast as 7 days.', zh: '常规 20 天交货，急单 7 天可协调。' },
  },
  '3': {
    title: { en: 'Superior Quality', zh: '质量好' },
    description: { en: 'Q355B steel, 1mm CNC precision, 99.9% weld pass rate, three-level inspection.', zh: 'Q355B 优质钢材，数控下料精度 1mm，焊缝探伤 99.9% 合格率，三级质检。' },
  },
  '4': {
    title: { en: 'Export-Grade Anti-Corrosion', zh: '出口级防腐' },
    description: { en: '1,000+ hours salt-spray tested — built for coastal, desert and chemical environments.', zh: '盐雾测试超 1000 小时，适应沿海高温高湿、沙漠与化工腐蚀环境。' },
  },
  '5': {
    title: { en: 'Professional Loading', zh: '专业装柜' },
    description: { en: '20% higher container utilization than peers — save ocean freight costs.', zh: '货柜利用率比同行高 20%，节省远洋运费。' },
  },
  '6': {
    title: { en: 'Full Accessories Supply', zh: '全品类配套' },
    description: { en: 'Steel frame + panels + doors/windows + purlins + bolts + sealant + ventilators — all from one supplier.', zh: '钢结构主体 + 彩钢瓦 + 门窗 + 檩条 + 螺栓 + 防水胶 + 通风气楼一家配齐。' },
  },
  '7': {
    title: { en: 'Complete Certifications', zh: '资质齐全' },
    description: { en: 'ISO 9001 + CIDB + independent customs declaration — clearance passed in one go.', zh: 'ISO 9001 + CIDB + 自主报关权，清关验收一次过。' },
  },
  '8': {
    title: { en: 'One-Stop Service', zh: '一条龙服务' },
    description: { en: 'Drawings → fabrication → accessories → loading → customs → freight → clearance → installation guidance.', zh: '图纸深化→生产→配套→装柜→报关→海运→清关资料→安装指导。' },
  },
  '9': {
    title: { en: 'Easy Installation', zh: '安装简单' },
    description: { en: 'Numbered components with drawings — erected like building blocks by local workers, with 24h WeChat guidance.', zh: '构件编号图纸，像搭积木，当地普通工人就能装，24 小时微信指导。' },
  },
  '10': {
    title: { en: 'Fully Chinese-Speaking Team', zh: '全中文团队' },
    description: { en: 'WeChat & phone 24h online — zero communication barrier.', zh: '微信电话 24 小时在线，沟通零障碍。' },
  },
};

// ============ 发展历程双语内容 ============
export const TIMELINE_BILINGUAL: Record<string, Bilingual> = {
  '2003': { en: 'Company founded, entering steel structure fabrication', zh: '公司创立，进入钢结构制造领域' },
  '2010': { en: 'ISO 9001 certified, capacity expansion completed', zh: '通过 ISO 9001 认证，完成产能扩建' },
  '2016': { en: 'First exports to Southeast Asia', zh: '首次出口东南亚市场' },
  '2020': { en: 'CIDB certified, entering the Malaysian market', zh: '取得 CIDB 认证，进入马来西亚市场' },
  '2025': { en: '700+ containers exported, sales exceeding $15M', zh: '出口超 700 个标准箱，出口销售额突破亿元' },
};

// ============ 团队双语内容 ============
export interface TeamBilingualEntry {
  role: Bilingual;
  description: Bilingual;
}

export const TEAM_BILINGUAL: Record<string, TeamBilingualEntry> = {
  '1': { role: { en: 'Class-1 Registered Builders', zh: '一级注册建造师' }, description: { en: 'Senior structural engineers', zh: '资深结构工程师' } },
  '2': { role: { en: 'International Standard Designers', zh: '外标设计师' }, description: { en: 'GB / ASTM / EN standards', zh: 'GB / ASTM / EN 标准' } },
  '3': { role: { en: 'Export Service Team', zh: '出口服务团队' }, description: { en: '24h fully Chinese-speaking support', zh: '24 小时全中文支持' } },
};

// ============ 认证双语内容 ============
export interface CertBilingualEntry {
  icon: 'iso' | 'cidb' | 'customs' | 'standards';
  title: Bilingual;
  description: Bilingual;
}

export const CERTS_BILINGUAL: CertBilingualEntry[] = [
  { icon: 'iso', title: { en: 'ISO 9001 Certified', zh: 'ISO 9001 认证' }, description: { en: 'Quality management system covering design, fabrication and export', zh: '覆盖设计、生产与出口的质量管理体系' } },
  { icon: 'cidb', title: { en: 'CIDB Malaysia', zh: '马来西亚 CIDB 认证' }, description: { en: 'Certified for Malaysian construction market acceptance', zh: '获得马来西亚建筑市场准入认证' } },
  { icon: 'customs', title: { en: 'Customs Declaration Right', zh: '自主报关权' }, description: { en: 'Independent export declaration, clearance once-pass', zh: '自主出口报关，清关验收一次过' } },
  { icon: 'standards', title: { en: 'GB / ASTM / EN Standards', zh: 'GB / ASTM / EN 标准' }, description: { en: 'Design and fabrication to Chinese, American and European standards', zh: '按中国、美国与欧洲标准设计与制造' } },
];

// ============ 工厂地址双语内容 ============
export interface AddressBilingualEntry {
  city: Bilingual;
  address: Bilingual;
  isOffice?: boolean;
}

export const COMPANY_ADDRESSES_BILINGUAL: AddressBilingualEntry[] = [
  { city: { en: 'Shenzhen (Office)', zh: '深圳（办公室）' }, address: { en: 'Room 801, Building C, Qianhai Financial Center, No. 6 Yihai Road, Qianhai Shenzhen-Hong Kong Cooperation Zone, Shenzhen', zh: '深圳市前海深港合作区怡海大道 6 号前海金融中心 C 栋 801 室' }, isOffice: true },
  { city: { en: 'Dongguan', zh: '东莞' }, address: { en: 'Modern production base, Dongguan, Guangdong, China', zh: '中国广东省东莞现代化生产基地' } },
  { city: { en: 'Huizhou', zh: '惠州' }, address: { en: 'Production base, Huizhou, Guangdong, China', zh: '中国广东省惠州生产基地' } },
];

// ============ 数据实力统计 ============
export interface AboutStatEntry {
  value: string;
  unit?: Bilingual;
  label: Bilingual;
}

export const ABOUT_STATS: AboutStatEntry[] = [
  { value: '100,000', unit: { en: 'sqm', zh: '㎡' }, label: { en: 'Dual Production Bases (Dongguan + Huizhou)', zh: '双生产基地（东莞+惠州）' } },
  { value: '300+', label: { en: 'Skilled Production Workers', zh: '车间一线生产工人' } },
  { value: '100,000', unit: { en: 'tons', zh: '吨' }, label: { en: 'Annual Production Capacity', zh: '年产能' } },
  { value: '700+', label: { en: 'Containers Exported in 2025', zh: '2025 年出口标准箱' } },
  { value: '$15M+', label: { en: 'Annual Export Sales', zh: '年出口销售额' } },
  { value: '40+', label: { en: 'Export Countries', zh: '出口国家' } },
];

// ============ 地区标签 ============
export const REGION_LABELS: Record<ProjectRegion | 'all', Bilingual> = {
  all: { en: 'All Regions', zh: '全部地区' },
  'southeast-asia': { en: 'Southeast Asia', zh: '东南亚' },
  'greater-china': { en: 'Greater China', zh: '大中华区' },
  'middle-east': { en: 'Middle East', zh: '中东' },
  africa: { en: 'Africa', zh: '非洲' },
  'latin-america': { en: 'Latin America', zh: '拉美' },
};
