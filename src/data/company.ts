// EXPORTS: ICompany, ISellingPoint, ITimelineEvent, ITeamGroup, MOCK_COMPANY, MOCK_SELLING_POINTS, MOCK_TIMELINE, MOCK_TEAM

export interface ICompany {
  id: string
  name: string
  nameCn: string
  slogan: string
  intro: string
  yearsExp: number
  factoryArea: string
  capacity: string
  workers: number
  countries: number
  containersExported: number
  certifications: string[]
  standards: string[]
  whatsapp: string
  email: string
  phone: string
  wecomUrl: string // 企业微信添加链接 (work.weixin.qq.com 官方深链)
  addresses: { city: string; address: string }[]
}

export interface ISellingPoint {
  id: string
  title: string
  description: string
}

export interface ITimelineEvent {
  id: string
  year: string
  event: string
}

export interface ITeamGroup {
  id: string
  role: string
  count: number
  description: string
}

// WhatsApp 号码（2026-12-13 用户拍板：展示号与询盘跳转号统一为 B 号 8613192007378 / +86 131 9200 7378）
// INQUIRY_WHATSAPP 为 wa.me 用的纯数字形态，MOCK_COMPANY.whatsapp / phone 为展示形态
export const INQUIRY_WHATSAPP = '8613192007378';

export const MOCK_COMPANY: ICompany = {
  id: '1',
  name: 'ZhongSai Steel Structure',
  nameCn: '深圳市中赛钢结构进出口有限公司',
  slogan: '20 Years Steel Structure Manufacturer & Global Export Expert',
  intro:
    'Design, fabrication, processing, export and overseas installation guidance — one-stop steel structure supplier.',
  yearsExp: 20,
  factoryArea: '100,000 sqm',
  capacity: '100,000 tons/year',
  workers: 300,
  countries: 40,
  containersExported: 700,
  certifications: ['ISO 9001', 'CIDB Malaysia', 'Independent Customs Declaration'],
  standards: ['GB', 'ASTM', 'EN'],
  whatsapp: '+86 131 9200 7378',

  email: 'zb@zhongsai-steelstructure.com',
  phone: '+86 131 9200 7378',
  wecomUrl: 'https://work.weixin.qq.com/ca/cawcdecda029b5c',
  addresses: [
    { city: 'Shenzhen', address: 'Room 801, Building C, Qianhai Financial Center, No. 6 Yihai Road, Qianhai Shenzhen-Hong Kong Cooperation Zone, Shenzhen' },
    { city: 'Dongguan', address: 'Modern Factory Base, Dongguan, Guangdong, China' },
    { city: 'Huizhou', address: 'Production Base, Huizhou, Guangdong, China' },
  ],
}

export const MOCK_SELLING_POINTS: ISellingPoint[] = [
  { id: '1', title: 'Source Factory', description: 'Dual bases, 100,000 sqm, 300+ workers, 100,000 tons capacity' },
  { id: '2', title: 'Fast Delivery', description: '20 days standard, 7 days for urgent orders' },
  { id: '3', title: 'Superior Quality', description: 'Q355B steel, 1mm CNC precision, 99.9% weld pass rate' },
  { id: '4', title: 'Export-Grade Anti-Corrosion', description: '1000+ hours salt spray test for coastal & desert' },
  { id: '5', title: 'Professional Container Loading', description: '20% higher utilization, save ocean freight' },
  { id: '6', title: 'Full Category Supply', description: 'Steel frame, panels, doors, purlins, bolts all in one' },
  { id: '7', title: 'Complete Certificates', description: 'ISO 9001 + CIDB + customs right, clearance once-pass' },
  { id: '8', title: 'One-Stop Service', description: 'Drawing to fabrication to shipping to installation guide' },
  { id: '9', title: 'Easy Installation', description: 'Numbered parts, bolt-together like blocks, 24h guidance' },
  { id: '10', title: 'Chinese-Speaking Team', description: 'WeChat & phone 24h online, zero communication barrier' },
]

export const MOCK_TIMELINE: ITimelineEvent[] = [
  { id: '1', year: '2003', event: 'Founded, steel structure fabrication' },
  { id: '2', year: '2010', event: 'ISO 9001 certified, capacity expansion' },
  { id: '3', year: '2016', event: 'First export to Southeast Asia' },
  { id: '4', year: '2020', event: 'CIDB certified, entered Malaysia market' },
  { id: '5', year: '2025', event: '700+ containers exported, $15M+ sales' },
]

export const MOCK_TEAM: ITeamGroup[] = [
  { id: '1', role: 'Class-A Registered Constructors', count: 3, description: 'Senior structural engineers' },
  { id: '2', role: 'International Standard Designers', count: 2, description: 'GB / ASTM / EN standards' },
  { id: '3', role: 'Export Service Team', count: 15, description: '24h Chinese-speaking support' },
]