// EXPORTS: IProduct, MOCK_PRODUCTS
export interface IProduct {
  id: string
  name: string
  enName: string
  description: string
  span: string
  eaveHeight: string
  steelGrade: string
  load: string
  scenes: string
  advantages: string
  imageUrl: string
}

export const MOCK_PRODUCTS: IProduct[] = [
  {
    id: '1',
    name: '钢结构厂房/车间',
    enName: 'Steel Workshop / Factory Building',
    description: '承载5-50吨航车，单跨最大50米，Q355B优质钢材，支持特殊防腐耐高温设计',
    span: 'Max 50m',
    eaveHeight: '6-12m',
    steelGrade: 'Q355B',
    load: '5-50t crane',
    scenes: '工业制造、加工厂、装配厂',
    advantages: '数控下料精度1mm，焊缝探伤99.9%合格，三级质检',
    imageUrl: '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadlddyseduhw_ve_miaoda',
  },
  {
    id: '2',
    name: '钢结构仓库/物流园',
    enName: 'Steel Warehouse / Logistics Center',
    description: '层高12米以上，可做冷库保温夹芯板，多扇提升门与卸货平台设计',
    span: 'Max 50m',
    eaveHeight: '12m+',
    steelGrade: 'Q355B',
    load: 'Standard',
    scenes: '物流仓储、冷库、配送中心',
    advantages: '保温夹芯板可选，卸货平台一体化配套',
    imageUrl: '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd2imvyiw_ve_miaoda',
  },
  {
    id: '3',
    name: '钢结构飞机库',
    enName: 'Steel Hangar',
    description: '大跨度无柱设计，最大跨度50米以上，配备大型推拉门',
    span: 'Max 50m+',
    eaveHeight: '10-15m',
    steelGrade: 'Q355B',
    load: 'Sliding door',
    scenes: '飞机库、直升机库、维修机库',
    advantages: '无柱大空间，大型推拉门定制',
    imageUrl: '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd2rfe6qw_ve_miaoda',
  },
  {
    id: '4',
    name: '商业建筑',
    enName: 'Commercial Steel Building',
    description: '超市/商场/4S店/展厅，大空间无柱，玻璃幕墙采光顶，可做多层隔层',
    span: 'Max 50m',
    eaveHeight: '6-20m',
    steelGrade: 'Q355B',
    load: 'Multi-storey',
    scenes: '超市、商场、4S店、展厅',
    advantages: '玻璃幕墙采光顶，多层隔层设计',
    imageUrl: '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd3ly52mw_ve_miaoda',
  },
  {
    id: '5',
    name: '农业建筑',
    enName: 'Agricultural Steel Building',
    description: '养殖棚/温室/粮仓，特殊防腐耐氨气处理，通风保温系统，抗风雪设计',
    span: 'Max 50m',
    eaveHeight: '4-10m',
    steelGrade: 'Q355B',
    load: 'Anti-corrosion',
    scenes: '养殖棚、温室、粮仓、农产品加工',
    advantages: '耐氨气防腐，通风保温，抗风雪',
    imageUrl: '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd2imvylw_ve_miaoda',
  },
  {
    id: '6',
    name: '特殊建筑',
    enName: 'Special Steel Structure',
    description: '加油站/收费站/岗亭/临时建筑，异形定制，模块化可搬迁，防火防腐特殊处理',
    span: 'Custom',
    eaveHeight: '3-8m',
    steelGrade: 'Q355B',
    load: 'Modular',
    scenes: '加油站、收费站、岗亭、临时建筑',
    advantages: '异形定制，模块化可搬迁，防火防腐',
    imageUrl: '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadldd2nqnwes_ve_miaoda',
  },
]