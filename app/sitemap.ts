import type { MetadataRoute } from 'next';
import { services, caseStudies } from '@/lib/content';

const base = 'https://stormborne.org';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ['', '/services', '/work', '/process', '/about', '/insights', '/contact'];
  const legalPaths = ['/privacy', '/legal/privacy', '/legal/terms', '/legal/cookies'];

  const entries: MetadataRoute.Sitemap = [
    ...staticPaths.map((p) => ({
      url: `${base}${p}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: p === '' ? 1 : 0.8
    })),
    ...services.map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7
    })),
    ...caseStudies.map((c) => ({
      url: `${base}/work/${c.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7
    })),
    ...legalPaths.map((p) => ({
      url: `${base}${p}`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.2
    }))
  ];

  return entries;
}
