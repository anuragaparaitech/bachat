// Phase 1 corridor. Keep in step with infra/scripts/pune-launch-zones.json
export const AREAS = [
  { slug: 'hinjawadi', name: 'Hinjawadi', pincode: '411057' },
  { slug: 'wakad', name: 'Wakad', pincode: '411057' },
  { slug: 'tathawade', name: 'Tathawade', pincode: '411033' },
  { slug: 'baner', name: 'Baner', pincode: '411045' },
  { slug: 'ravet', name: 'Ravet', pincode: '412101' },
] as const;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bachat.in';