import { NextRequest, NextResponse } from 'next/server';
import { leadSchema, fieldErrors, leadSummary, type Lead } from '@/lib/lead';
import { supabaseAdmin } from '@/server/supabase';

export const runtime = 'edge';

// Existing Google Apps Script relay that emails/texts the owner. Production keeps using it unless
// LEAD_RELAY_URL overrides it. Outside production with no override, leads go to a local stub so tests
// never reach a real inbox.
const PRODUCTION_RELAY =
    'https://script.google.com/macros/s/AKfycbyEtxRgCiwXoitW3Yiw1af-rkbwfNFjVRo66VSC6g3PFruAI5vc0ksaiVsVeTuabxTWbQ/exec';
const relayUrl = () => process.env.LEAD_RELAY_URL || (process.env.NODE_ENV === 'production' ? PRODUCTION_RELAY : 'stub');
const notifyTo = () => ({
    emailTo: process.env.LEAD_NOTIFY_EMAIL || 'purespacecowa@gmail.com',
    smsTo: process.env.LEAD_NOTIFY_SMS || '3605230312@tmomail.net',
});

// shortcut: per-isolate memory, so limits reset on cold start and are not shared across regions.
// Upgrade to KV/Upstash if spam gets through.
const hits = new Map<string, number[]>();
const seen = new Map<string, number>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// The client IP header can be spoofed by anyone who bypasses Cloudflare and calls the Vercel origin directly,
// so a global cap bounds owner notifications no matter how the per-IP key is faked.
const MAX_GLOBAL_PER_WINDOW = 30;
const MAX_STORE_PER_WINDOW = 300; // separate ceiling so the database can't be flooded either
let globalHits: number[] = [];
let storeHits: number[] = [];

function ipLimited(ip: string, now: number) {
    if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] >= WINDOW_MS) hits.delete(k);
    if (seen.size > 5000) for (const [k, t] of seen) if (now - t >= WINDOW_MS) seen.delete(k);
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
    recent.push(now);
    hits.set(ip, recent);
    return recent.length > MAX_PER_WINDOW;
}

/** Takes one slot from a windowed budget; false once it is spent. Only charged for work about to happen. */
function takeSlot(list: number[], max: number, now: number): [boolean, number[]] {
    const recent = list.filter((t) => now - t < WINDOW_MS);
    if (recent.length >= max) return [false, recent];
    recent.push(now);
    return [true, recent];
}

async function relay(lead: Lead): Promise<boolean> {
    const url = relayUrl();
    if (url === 'stub') {
        console.info('[lead] stub relay accepted', lead.requestId);
        return true;
    }
    try {
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify({
                // Same flat "contact" shape the pre-2026 site sent: the Apps Script email template reads these
                // top-level fields, and a nested-only payload arrived as an empty email.
                type: 'contact',
                submittedAt: new Date().toISOString(),
                name: lead.name,
                email: lead.email ?? '',
                company: lead.company ?? '',
                phone: lead.phone ?? '',
                service: lead.service,
                message: leadSummary(lead),
                payload: { ...lead, message: leadSummary(lead) },
                notify: notifyTo(),
                // Verified in the Apps Script doPost once the owner sets the same Script Property.
                ...(process.env.LEAD_RELAY_SECRET ? { secret: process.env.LEAD_RELAY_SECRET } : {}),
            }),
        });
        return res.ok;
    } catch {
        return false;
    }
}

async function store(lead: Lead, notified: boolean): Promise<boolean> {
    if (!supabaseAdmin) return false;
    // `notified: false` marks leads saved while notifications were capped, so the owner can find them.
    const { error } = await supabaseAdmin.from('leads').insert({ source: 'web', status: 'new', payload: { ...lead, notified } });
    return !error;
}

export async function POST(req: NextRequest) {
    const now = Date.now();
    const ip = req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';

    const body = await req.json().catch(() => null);
    const parsed = leadSchema.safeParse(body ?? {});
    if (!parsed.success) {
        return NextResponse.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 400 });
    }
    const lead = parsed.data;

    // Honeypot filled: pretend success so bots learn nothing, but deliver nothing.
    if (lead.website) return NextResponse.json({ ok: true });

    // Same request id within 10 minutes = a double click or retry that already went through. Costs no budget.
    const prev = seen.get(lead.requestId);
    if (prev && now - prev < WINDOW_MS) return NextResponse.json({ ok: true, duplicate: true });

    const tooMany = NextResponse.json(
        { ok: false, error: 'Too many requests right now. Please call or email us instead.' },
        { status: 429 },
    );
    if (ipLimited(ip, now)) return tooMany;

    // Over the global notification cap, the lead is still stored if a database is configured.
    let notify: boolean, canStore: boolean;
    [notify, globalHits] = takeSlot(globalHits, MAX_GLOBAL_PER_WINDOW, now);
    [canStore, storeHits] = supabaseAdmin ? takeSlot(storeHits, MAX_STORE_PER_WINDOW, now) : [false, storeHits];
    if (!notify && !canStore) return tooMany;
    if (!notify) console.warn('[lead] notification cap reached; stored without notifying', lead.requestId);
    const [relayed, stored] = await Promise.all([
        notify ? relay(lead) : Promise.resolve(false),
        canStore ? store(lead, notify).catch(() => false) : Promise.resolve(false),
    ]);
    if (!notify && !stored) return tooMany;
    if (!relayed && !stored) {
        console.error('[lead] delivery failed', lead.requestId);
        return NextResponse.json(
            { ok: false, error: 'We could not deliver your request. Nothing was sent. Please try again, or call or email us.' },
            { status: 502 },
        );
    }

    seen.set(lead.requestId, now);
    return NextResponse.json({ ok: true });
}
