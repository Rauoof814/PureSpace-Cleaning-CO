import type { MetadataRoute } from 'next';
import { SITE, isNoindexEnv } from '@/lib/config';

export default function robots(): MetadataRoute.Robots {
    if (isNoindexEnv()) return { rules: { userAgent: '*', disallow: '/' } };
    return {
        rules: { userAgent: '*', allow: '/', disallow: '/api/' },
        sitemap: `${SITE.url}/sitemap.xml`,
        host: SITE.url,
    };
}
