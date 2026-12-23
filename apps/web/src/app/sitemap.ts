import type { MetadataRoute } from 'next';
import { AREAS, SITE_URL } from '../lib/areas';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, ...AREAS.map((a) => ({ url: `${SITE_URL}/pune/${a.slug}` }))];
}