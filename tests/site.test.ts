import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { SITE, HOURS_TEXT } from '@/lib/config';

const ROOTS = ['app', 'src'];
const files = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => {
        const p = join(dir, f);
        return statSync(p).isDirectory() ? files(p) : /\.(tsx?|json)$/.test(f) ? [p] : [];
    });
const SOURCES = ROOTS.flatMap(files).map((p) => ({ p: p.replace(/\\/g, '/'), s: readFileSync(p, 'utf8') }));

describe('business facts', () => {
    it('phone and tel link agree', () => {
        expect(SITE.telHref).toBe('tel:+1' + SITE.phone.replace(/\D/g, ''));
    });

    it('office hours are the approved schedule', () => {
        expect(HOURS_TEXT).toBe('Monday–Friday 8 AM–6 PM · Saturday–Sunday 9 AM–4 PM (Pacific)');
        expect(SITE.areas).toEqual(['Auburn', 'Seattle', 'Bellevue', 'Tacoma']);
    });

    it('canonical site URL is the https apex', () => {
        expect(SITE.url).toBe('https://purespace.space');
    });
});

describe('no stray or unverified copy in source', () => {
    const BANNED: [RegExp, string][] = [
        [/500\+/, 'client-count claim / editing tip'],
        [/(?<![\d.-])15%/, 'unsupported productivity statistic'],
        [/this week/i, 'hard-coded availability'],
        [/Des Moines/i, 'old location line'],
        [/7am|7 AM–7 PM|Mon–Sat/i, 'old conflicting hours'],
        [/Fortune 500/i, 'unverified client claim'],
        [/HIPAA compliant|OSHA|ISSA|EPA Safer Choice|(?<!HIPAA )certified/i, 'unverified certification'],
        [/24\/7/, 'unverified availability'],
        [/Years Experience|testimonial/i, 'unverified social proof'],
        [/purespacec\.space|purespace-cleaning\.co/, 'wrong domain'],
        [/\.\.(?![./])\s/, 'double punctuation'],
    ];
    for (const [re, why] of BANNED) {
        it(`no "${re.source}" (${why})`, () => {
            const hits = SOURCES.filter(({ s }) => re.test(s.replace(/\/\/.*$/gm, ''))).map((f) => f.p);
            expect(hits).toEqual([]);
        });
    }

    it('phone number and inbox are not hard-coded outside config and the server route', () => {
        const allowed = ['src/lib/config.ts', 'app/api/lead/route.ts'];
        const hits = SOURCES.filter(({ p, s }) => !allowed.includes(p) && /360-523-0312|3605230312|gmail\.com/.test(s)).map((f) => f.p);
        expect(hits).toEqual([]);
    });

    it('no street address or geo coordinates anywhere', () => {
        const hits = SOURCES.filter(({ s }) => /streetAddress|"geo"|latitude|postalCode/.test(s)).map((f) => f.p);
        expect(hits).toEqual([]);
    });
});
