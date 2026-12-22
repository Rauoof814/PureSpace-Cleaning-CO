import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import { leadSchema, leadSummary } from '@/lib/lead';
import { FACILITIES } from '@/content/scope';
import { SERVICE_OPTIONS, FACILITY_TYPES } from '@/lib/lead';

const valid = () => ({
    kind: 'recurring',
    name: 'Pat Doe',
    company: '',
    contactMethod: 'email',
    email: 'pat@example.com',
    phone: '',
    location: 'Bellevue',
    facility: 'Office',
    service: 'Office & building janitorial',
    website: '',
    requestId: `test-${Math.random().toString(36).slice(2)}`,
});

let ipCounter = 0;
const post = async (body: unknown, ip = `10.0.0.${++ipCounter}`) => {
    vi.resetModules();
    const { POST } = await import('../app/api/lead/route');
    return POST(new NextRequest('http://localhost/api/lead', { method: 'POST', body: JSON.stringify(body), headers: { 'x-forwarded-for': ip } }));
};

describe('lead schema', () => {
    it('accepts a minimal request and "unsure" answers', () => {
        expect(leadSchema.safeParse(valid()).success).toBe(true);
        expect(leadSchema.safeParse({ ...valid(), kind: 'unsure', facility: 'Unsure', service: 'Unsure' }).success).toBe(true);
    });

    it('requires the chosen contact method', () => {
        const r = leadSchema.safeParse({ ...valid(), email: 'nope' });
        expect(r.success).toBe(false);
        const p = leadSchema.safeParse({ ...valid(), contactMethod: 'phone', email: '', phone: '253-555-01' });
        expect(p.success).toBe(false);
        expect(leadSchema.safeParse({ ...valid(), contactMethod: 'phone', email: '', phone: '(253) 555-0100' }).success).toBe(true);
    });

    it('rejects missing name, location and unknown service', () => {
        const r = leadSchema.safeParse({ ...valid(), name: '', location: '', service: 'Rocket polishing' });
        expect(r.success).toBe(false);
        const keys = r.success ? [] : r.error.issues.map((i) => i.path[0]);
        expect(keys).toEqual(expect.arrayContaining(['name', 'location', 'service']));
    });

    it('summary includes only what was given', () => {
        const s = leadSummary(leadSchema.parse(valid()));
        expect(s).toContain('Recurring service');
        expect(s).not.toContain('Company:');
    });

    it('scope builder presets match real form options', () => {
        for (const f of FACILITIES) {
            expect(SERVICE_OPTIONS).toContain(f.serviceName);
            expect(FACILITY_TYPES).toContain(f.facilityType);
        }
    });
});

describe('POST /api/lead', () => {
    const env = { ...process.env };
    beforeEach(() => {
        delete process.env.LEAD_RELAY_URL;
        vi.stubEnv('NODE_ENV', 'test');
    });
    afterEach(() => {
        vi.unstubAllEnvs();
        vi.unstubAllGlobals();
        process.env = { ...env };
    });

    it('accepts a valid lead via the local stub (no real inbox)', async () => {
        const fetchSpy = vi.fn();
        vi.stubGlobal('fetch', fetchSpy);
        const res = await post(valid());
        expect(res.status).toBe(200);
        expect(await res.json()).toEqual({ ok: true });
        expect(fetchSpy).not.toHaveBeenCalled();
    });

    it('returns field errors for bad input', async () => {
        const res = await post({ ...valid(), name: '' });
        expect(res.status).toBe(400);
        expect((await res.json()).errors.name).toBeTruthy();
    });

    it('never reports success when delivery fails', async () => {
        process.env.LEAD_RELAY_URL = 'https://relay.invalid/hook';
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('down', { status: 500 })));
        const res = await post(valid());
        expect(res.status).toBe(502);
        expect((await res.json()).ok).toBe(false);
    });

    it('relays to the configured URL with the owner notification shape', async () => {
        process.env.LEAD_RELAY_URL = 'https://relay.invalid/hook';
        const fetchSpy = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
        vi.stubGlobal('fetch', fetchSpy);
        const res = await post(valid());
        expect(res.status).toBe(200);
        const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
        expect(body.payload.message).toContain('Bellevue');
        expect(body.type).toBe('contact');
        expect(body.name).toBeTruthy();
        expect(body.message).toContain('Bellevue');
        expect(body.notify.emailTo).toBeTruthy();
    });

    it('swallows honeypot submissions without delivering', async () => {
        process.env.LEAD_RELAY_URL = 'https://relay.invalid/hook';
        const fetchSpy = vi.fn();
        vi.stubGlobal('fetch', fetchSpy);
        const res = await post({ ...valid(), website: 'http://spam.example' });
        expect(res.status).toBe(200);
        expect(fetchSpy).not.toHaveBeenCalled();
    });

    it('treats a repeated request id as a duplicate and rate-limits floods', async () => {
        vi.resetModules();
        const { POST } = await import('../app/api/lead/route');
        const send = (b: unknown) =>
            POST(new NextRequest('http://localhost/api/lead', { method: 'POST', body: JSON.stringify(b), headers: { 'x-forwarded-for': '10.9.9.9' } }));
        const lead = valid();
        expect(await (await send(lead)).json()).toEqual({ ok: true });
        expect(await (await send(lead)).json()).toEqual({ ok: true, duplicate: true });
        // The duplicate was free, so this IP has used 1 of 5; four more are accepted, the sixth is blocked.
        for (let i = 0; i < 4; i++) expect((await send(valid())).status).toBe(200);
        expect((await send(valid())).status).toBe(429);
    });
});

describe('lead relay hardening', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        delete process.env.LEAD_RELAY_URL;
        delete process.env.LEAD_RELAY_SECRET;
    });

    it('caps total deliveries even when every request claims a new IP', async () => {
        vi.resetModules();
        const { POST } = await import('../app/api/lead/route');
        let last = 0;
        for (let i = 0; i < 31; i++) {
            const res = await POST(new NextRequest('http://localhost/api/lead', { method: 'POST', body: JSON.stringify(valid()), headers: { 'cf-connecting-ip': `203.0.113.${i}` } }));
            last = res.status;
        }
        expect(last).toBe(429);
    });

    it('sends the shared secret only when configured', async () => {
        process.env.LEAD_RELAY_URL = 'https://relay.invalid/hook';
        process.env.LEAD_RELAY_SECRET = 's3cret';
        const fetchSpy = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
        vi.stubGlobal('fetch', fetchSpy);
        await post(valid());
        expect(JSON.parse(fetchSpy.mock.calls[0][1].body).secret).toBe('s3cret');
    });
});

describe('global cap fairness', () => {
    it('requests blocked per-IP do not use up the shared budget', async () => {
        vi.resetModules();
        const { POST } = await import('../app/api/lead/route');
        const send = (ip: string) =>
            POST(new NextRequest('http://localhost/api/lead', { method: 'POST', body: JSON.stringify(valid()), headers: { 'cf-connecting-ip': ip } }));
        for (let i = 0; i < 100; i++) await send('198.51.100.1'); // one noisy sender: 5 accepted, 95 blocked
        expect((await send('198.51.100.2')).status).toBe(200); // a real buyer still gets through
    });

    it('duplicate retries do not use up the shared budget', async () => {
        vi.resetModules();
        const { POST } = await import('../app/api/lead/route');
        const lead = valid();
        for (let i = 0; i < 40; i++)
            await POST(new NextRequest('http://localhost/api/lead', { method: 'POST', body: JSON.stringify(lead), headers: { 'cf-connecting-ip': '198.51.100.9' } }));
        const res = await POST(new NextRequest('http://localhost/api/lead', { method: 'POST', body: JSON.stringify(valid()), headers: { 'cf-connecting-ip': '198.51.100.10' } }));
        expect(res.status).toBe(200);
    });
});

describe('database fallback when notifications are capped', () => {
    afterEach(() => vi.doUnmock('@/server/supabase'));

    it('stores over-cap leads flagged as not notified, and caps stores too', async () => {
        vi.resetModules();
        const inserted: { payload: { notified: boolean } }[] = [];
        vi.doMock('@/server/supabase', () => ({
            supabaseAdmin: { from: () => ({ insert: async (row: { payload: { notified: boolean } }) => (inserted.push(row), { error: null }) }) },
        }));
        const { POST } = await import('../app/api/lead/route');
        const statuses: number[] = [];
        for (let i = 0; i < 301; i++) {
            const res = await POST(new NextRequest('http://localhost/api/lead', { method: 'POST', body: JSON.stringify(valid()), headers: { 'cf-connecting-ip': `192.0.2.${i % 250}-${i}` } }));
            statuses.push(res.status);
        }
        expect(inserted.filter((r) => r.payload.notified).length).toBe(30);
        expect(inserted.filter((r) => !r.payload.notified).length).toBe(270);
        expect(statuses.at(-1)).toBe(429);
    });
});
