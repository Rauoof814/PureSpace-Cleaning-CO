// Old or duplicate URLs -> the one canonical page that serves the same intent. All permanent (308);
// Next.js carries query strings through automatically. Keep in sync with tests/seo.test.ts.
export const REDIRECTS = [
    // Duplicate service URLs from the old dynamic + static routes
    ['/services/office-janitorial', '/services/commercial-janitorial'],
    ['/services/office-janitorial-dailyweekly', '/services/commercial-janitorial'],
    ['/services/day-porter', '/services/commercial-janitorial'],
    ['/services/disinfection', '/services/commercial-janitorial'],
    ['/services/medical-dental', '/services/medical-facility-cleaning'],
    ['/services/post-construction', '/services/construction-cleanup'],
    ['/services/airbnb-str', '/services/airbnb-str-turnovers'],
    ['/services/windows', '/services/window-cleaning'],
    ['/services/floor-care', '/services/floor-stripping-waxing'],
    ['/services/carpet-extraction', '/services/carpet-upholstery'],
    ['/services/retail-showroom', '/industries'],
    ['/services/schools-gyms', '/industries'],
    // Services not offered or not verified: send buyers to the hub rather than a dead end
    ['/services/junk-removal', '/services'],
    ['/services/residential', '/services'],
    ['/emergency-services', '/contact'],
    ['/green-cleaning', '/services'],
    // Retired pages with unverified claims or placeholder content
    ['/company', '/about'],
    ['/carreers', '/about'],
    ['/careers', '/about'],
    ['/case-studies', '/about'],
    ['/testemonials', '/about'],
    ['/testimonials', '/about'],
    ['/certifications', '/about'],
    ['/gallery', '/'],
    ['/blog', '/'],
    ['/faq', '/services'],
    ['/site-map', '/services'],
];

const noindex = process.env.SITE_NOINDEX === '1' || ['preview', 'development'].includes(process.env.VERCEL_ENV ?? '');

/** @type {import('next').NextConfig} */
const nextConfig = {
    poweredByHeader: false,
    images: { formats: ['image/avif', 'image/webp'] },
    async redirects() {
        return [
            // Canonical host. Vercel's domain settings currently answer www with a 307; this makes it permanent if that rule is removed.
            { source: '/:path*', has: [{ type: 'host', value: 'www.purespace.space' }], destination: 'https://purespace.space/:path*', permanent: true },
            ...REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true })),
        ];
    },
    async headers() {
        const base = [
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ];
        return [{ source: '/:path*', headers: noindex ? [...base, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : base }];
    },
};

export default nextConfig;
