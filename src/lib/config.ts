// Single source of public business facts. Every page, the footer, metadata and JSON-LD read from here.
// Never add a street address: PureSpace visits clients and has no public office.

export const SITE = {
    name: 'PureSpace Cleaning Co.',
    url: 'https://purespace.space',
    phone: '360-523-0312',
    telHref: 'tel:+13605230312',
    // Currently published inbox. Switch to 'admin@purespace.space' only after the owner confirms
    // Cloudflare Email Routing delivers it and a reply path is tested.
    email: 'purespacecowa@gmail.com',
    areas: ['Auburn', 'Seattle', 'Bellevue', 'Tacoma'] as const,
    region: 'Washington',
    timeZone: 'America/Los_Angeles',
    // Office hours = when we answer phones and email. Cleaning itself is scheduled separately.
    officeHours: [
        { label: 'Monday–Friday', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00', display: '8 AM–6 PM' },
        { label: 'Saturday–Sunday', days: ['Saturday', 'Sunday'], opens: '09:00', closes: '16:00', display: '9 AM–4 PM' },
    ],
    afterHoursNote: 'Cleaning can be scheduled before or after your business hours by arrangement.',
    // Verified 2026-12-20: 60-minute in-person walkthrough at the client's address, host time zone America/Los_Angeles,
    // confirmed automatically by Cal.com (no manual approval step).
    booking: {
        url: 'https://cal.com/purespcae/purespace-cleaning-co',
        minutes: 60,
    },
    description:
        'Recurring janitorial and one-time project cleaning for offices, commercial buildings, property common areas and construction handoffs in Auburn, Seattle, Bellevue and Tacoma, WA.',
} as const;

export const AREA_LIST = 'Auburn, Seattle, Bellevue and Tacoma';
export const HOURS_TEXT = SITE.officeHours.map((h) => `${h.label} ${h.display}`).join(' · ') + ' (Pacific)';

// Previews must never be indexed; production must never be noindexed by accident (so no NODE_ENV check).
export const isNoindexEnv = () => process.env.SITE_NOINDEX === '1' || ['preview', 'development'].includes(process.env.VERCEL_ENV ?? '');
