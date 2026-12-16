// EXPORTS: ISolution, MOCK_SOLUTIONS
export interface ISolution {
  id: string
  industry: string
  icon: string
  painPoint: string
  solution: string
  recommendedProduct: string
  recommendedProductId: string
  caseRef: string
}

export const MOCK_SOLUTIONS: ISolution[] = [
  {
    id: '1',
    industry: 'Industrial Manufacturing',
    icon: '🏭',
    painPoint: 'Slow build, crane load limits',
    solution: 'Steel workshop with 5-50t crane support, 50m clear span',
    recommendedProduct: 'Steel Workshop',
    recommendedProductId: 'workshop',
    caseRef: '50m span plant, Malaysia',
  },
  {
    id: '2',
    industry: 'Logistics & Warehousing',
    icon: '📦',
    painPoint: 'Need high clearance & cold storage',
    solution: '12m+ height warehouse, insulated sandwich panels, dock doors',
    recommendedProduct: 'Steel Warehouse',
    recommendedProductId: 'warehouse',
    caseRef: 'Cold storage, Indonesia',
  },
  {
    id: '3',
    industry: 'Commercial Retail',
    icon: '🏬',
    painPoint: 'Large column-free space, daylight',
    solution: 'Multi-story steel building with glass curtain wall & skylights',
    recommendedProduct: 'Commercial Building',
    recommendedProductId: 'commercial',
    caseRef: 'Car showroom, Saudi Arabia',
  },
  {
    id: '4',
    industry: 'Public Buildings',
    icon: '🏛️',
    painPoint: 'Fast delivery, big span halls',
    solution: 'Prefab steel gym/school halls, quick assembly, EN standard',
    recommendedProduct: 'Steel Workshop',
    recommendedProductId: 'workshop',
    caseRef: 'School hall, Nigeria',
  },
  {
    id: '5',
    industry: 'Agriculture & Farming',
    icon: '🌾',
    painPoint: 'Ammonia corrosion, ventilation',
    solution: 'Anti-corrosion farm sheds with ventilation & insulation',
    recommendedProduct: 'Agricultural Building',
    recommendedProductId: 'agricultural',
    caseRef: 'Poultry shed, Kenya',
  },
  {
    id: '6',
    industry: 'Mining & Energy',
    icon: '⛏️',
    painPoint: 'Harsh environment, heavy loads',
    solution: 'Heavy-duty processing plants, pipe racks, corrosion coating',
    recommendedProduct: 'Steel Workshop',
    recommendedProductId: 'workshop',
    caseRef: 'Ore plant, Brazil',
  },
  {
    id: '7',
    industry: 'Automotive & Garage',
    icon: '🚗',
    painPoint: 'Fast build, flexible doors',
    solution: 'Steel garages and showrooms with roller doors, optional office mezzanine',
    recommendedProduct: 'Steel Garage',
    recommendedProductId: 'garage',
    caseRef: 'Steel garage, UAE',
  },
  {
    id: '8',
    industry: 'Special Purpose',
    icon: '⛽',
    painPoint: 'Custom shapes, relocatable',
    solution: 'Modular special buildings: gas stations, toll booths, sentry boxes',
    recommendedProduct: 'Special Steel Structure',
    recommendedProductId: 'special',
    caseRef: 'Gas station, Mexico',
  },
]