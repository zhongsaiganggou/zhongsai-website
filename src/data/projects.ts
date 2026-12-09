// EXPORTS: IProject, MOCK_PROJECTS
export type ProjectRegion = 'southeast-asia' | 'middle-east' | 'africa' | 'latin-america'

export interface IProject {
  id: string
  name: string
  region: ProjectRegion
  location: string
  productType: string
  area: string
  steelWeight: string
  duration: string
  rating: number
  testimonial: string
  imageUrl: string
}

export const MOCK_PROJECTS: IProject[] = [
  {
    id: '1',
    name: 'Steel Warehouse, Malaysia',
    region: 'southeast-asia',
    location: 'Kuala Lumpur, Malaysia',
    productType: 'Steel Warehouse',
    area: '8,000 m²',
    steelWeight: '620 tons',
    duration: '25 days',
    rating: 5,
    testimonial: 'CIDB certified, smooth customs clearance, delivered on time.',
    imageUrl: '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadlddyjxncfy_ve_miaoda',
  },
  {
    id: '2',
    name: 'Steel Workshop, UAE',
    region: 'middle-east',
    location: 'Dubai, UAE',
    productType: 'Steel Workshop',
    area: '5,500 m²',
    steelWeight: '480 tons',
    duration: '20 days',
    rating: 5,
    testimonial: 'High-temp anti-corrosion coating passed inspection in one go.',
    imageUrl: '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadlddzfn4cmw_ve_miaoda',
  },
  {
    id: '3',
    name: 'Processing Plant, Nigeria',
    region: 'africa',
    location: 'Lagos, Nigeria',
    productType: 'Steel Workshop',
    area: '6,200 m²',
    steelWeight: '540 tons',
    duration: '28 days',
    rating: 5,
    testimonial: 'Numbered parts made assembly easy for local workers.',
    imageUrl: '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadlddzw3fqfs_ve_miaoda',
  },
  {
    id: '4',
    name: 'Logistics Center, Brazil',
    region: 'latin-america',
    location: 'São Paulo, Brazil',
    productType: 'Steel Warehouse',
    area: '9,800 m²',
    steelWeight: '760 tons',
    duration: '30 days',
    rating: 5,
    testimonial: 'Full accessory package saved us weeks of local sourcing.',
    imageUrl: '/spark/app/app_17cj5rqdht1/runtime/api/v1/storage/object/bucket_aadkq7wpmlklo_static/static%2Faadlddz4g2ijy_ve_miaoda',
  },
]