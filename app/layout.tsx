import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import { SITE, isNoindexEnv } from '@/lib/config';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { JsonLd, ORG_ID, areaServed } from '@/components/JsonLd';

// One variable family: the width axis gives an expanded, architectural display cut for headings.
const sans = Archivo({ subsets: ['latin'], display: 'swap', variable: '--font-sans', axes: ['wdth'] });

export const metadata: Metadata = {
    metadataBase: new URL(SITE.url),
    title: { default: 'Commercial Cleaning Seattle, Bellevue, Tacoma & Auburn | PureSpace', template: `%s | ${SITE.name}` },
    description: SITE.description,
    applicationName: SITE.name,
    icons: { icon: '/icon.png', apple: '/apple-touch-icon.png' },
    openGraph: { type: 'website', siteName: SITE.name, locale: 'en_US' },
    twitter: { card: 'summary_large_image' },
    robots: isNoindexEnv() ? { index: false, follow: false } : { index: true, follow: true },
    formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#06120e', width: 'device-width', initialScale: 1 };

const orgLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Organization',
            '@id': ORG_ID,
            name: SITE.name,
            url: SITE.url,
            logo: `${SITE.url}/brand/mark-96.png`,
            telephone: SITE.telHref.slice(4),
            email: SITE.email,
            areaServed,
            contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'sales',
                telephone: SITE.telHref.slice(4),
                email: SITE.email,
                areaServed: 'US-WA',
                availableLanguage: 'en',
                hoursAvailable: SITE.officeHours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
            },
        },
        { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { '@id': ORG_ID } },
    ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en-US" className={sans.variable}>
            <body className="flex min-h-screen flex-col font-sans">
                <JsonLd data={orgLd} />
                <MotionProvider>
                    <Header />
                    <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
                        {children}
                    </main>
                    <Footer />
                </MotionProvider>
            </body>
        </html>
    );
}
