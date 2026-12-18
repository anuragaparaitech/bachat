import { BACHAT_CATEGORIES } from '@bachat/shared';

export const CATEGORY_SLUGS = BACHAT_CATEGORIES.map((c) => c.slug);

export const PROHIBITED_MATERIAL_NOTES = [
  'Counterfeit branded products without verifiable invoice or origin',
  'Stolen or unverified bulk site inventory',
  'Expired paints, adhesives, or hazardous chemical products',
  'Damaged or unsafe electrical switchgear and wiring',
] as const;
