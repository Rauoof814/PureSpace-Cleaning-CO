import { describe, it, expect, afterEach } from 'vitest';
import sitemap, { STATIC_PATHS } from '../app/sitemap';
import robots from '../app/robots';
import { REDIRECTS } from '../next.config.mjs';
import { SERVICES } from '@/content/services';
import { SITE } from '@/lib/config';

const urls = sitemap().map((e) => e.url);
const paths = urls.map((u) => u.replace(SITE.url, '') || '/');

describe('sitemap', () => {
    it('lists every service page and no duplicates', () => {
        for (const s of SERVICES) expect(paths).toContain(`/services/${s.slug}`);
        expect(new Set(urls).size).toBe(urls.length);
    });

    it('only contains https apex URLs', () => {
        for (const u of urls) expect(u.startsWith('https://purespace.space')).toBe(true);
    });

    it('never lists a redirected URL', () => {
        const sources = REDIRECTS.map(([from]) => from);
        expect(paths.filter((p) => sources.includes(p))).toEqual([]);
    });

    it('uses a fixed content date, not build time', () => {
        const d = sitemap()[0].lastModified as Date;
        expect(d.toISOString().slice(0, 10)).toBe('2026-12-20');
    });
});

describe('redirects', () => {
    it('every destination is a canonical page in the sitemap (no chains, no 404s)', () => {
        for (const [, to] of REDIRECTS) expect(paths).toContain(to);
    });

    it('no source is also a destination', () => {
        const dests = new Set(REDIRECTS.map(([, to]) => to));
        expect(REDIRECTS.filter(([from]) => dests.has(from))).toEqual([]);
    });

    it('old footer and homepage service links resolve', () => {
        const map = Object.fromEntries(REDIRECTS);
        expect(map['/services/office-janitorial-dailyweekly']).toBe('/services/commercial-janitorial');
        expect(map['/services/airbnb-str']).toBe('/services/airbnb-str-turnovers');
        expect(map['/company']).toBe('/about');
    });
});

describe('robots', () => {
    const env = { ...process.env };
    afterEach(() => {
        process.env = { ...env };
    });

    it('production allows crawling and points at the absolute sitemap', () => {
        delete process.env.VERCEL_ENV;
        delete process.env.SITE_NOINDEX;
        const r = robots();
        expect(r.sitemap).toBe('https://purespace.space/sitemap.xml');
        expect(JSON.stringify(r.rules)).toContain('"allow":"/"');
    });

    it('preview deployments are blocked', () => {
        process.env.VERCEL_ENV = 'preview';
        expect(JSON.stringify(robots().rules)).toContain('"disallow":"/"');
    });
});

describe('static paths', () => {
    it('include the service-area hub', () => {
        expect(STATIC_PATHS).toContain('/service-area');
    });
});
