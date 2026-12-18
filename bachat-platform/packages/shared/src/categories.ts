export interface CategoryDefinition {
  slug: string;
  name: string;
  units: string[];
  requiresBatchCheck?: boolean;
}

export const BACHAT_CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'flooring-tiles',
    name: 'Flooring and Tiles',
    units: ['sq_ft', 'boxes', 'pieces', 'slabs'],
    requiresBatchCheck: true,
  },
  {
    slug: 'electrical-materials',
    name: 'Electrical Materials',
    units: ['meters', 'coils', 'pieces', 'boxes'],
  },
  {
    slug: 'plumbing-materials',
    name: 'Plumbing Materials',
    units: ['pieces', 'meters', 'sets', 'boxes'],
  },
  {
    slug: 'bathroom-sanitary',
    name: 'Bathroom and Sanitary Products',
    units: ['pieces', 'sets', 'boxes'],
  },
  {
    slug: 'doors-windows',
    name: 'Doors and Windows',
    units: ['pieces', 'frames', 'sets'],
  },
  {
    slug: 'construction-materials',
    name: 'Construction Materials',
    units: ['pieces', 'blocks', 'tons', 'bags', 'lots'],
  },
  {
    slug: 'interior-hardware',
    name: 'Interior and Hardware',
    units: ['pieces', 'sets', 'boxes', 'panels'],
  },
  {
    slug: 'paint-finishing',
    name: 'Paint and Finishing',
    units: ['liters', 'buckets', 'rolls', 'pieces'],
  },
];
