import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/config';
import { SERVICES } from '@/content/services';

// Only indexable, canonical, 200 pages. Bump CONTENT_UPDATED when page content actually changes.
const CONTENT_UPDATED = new Date('2026-12-20');

export const STATIC_PATHS = ['/', '/services', '/industries', '/service-area', '/about', '/contact', '/booking', '/privacy-policy', '/terms-of-service'];

export default function sitemap(): MetadataRoute.Sitemap {
    return [...STATIC_PATHS, ...SERVICES.map((s) => `/services/${s.slug}`)].map((path) => ({
        url: path === '/' ? SITE.url : `${SITE.url}${path}`,
        lastModified: CONTENT_UPDATED,
    }));
}
