import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import type { Metadata } from 'next';
import { SITE } from '@/lib/config';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
    return (
        <>
            <PageHero kicker="Error 404" title="This page doesn’t exist" lede={<p>It may have moved when we reorganized the site.</p>} />
            <div className="container max-w-2xl py-16">
                <ul className="space-y-3 text-lg">
                    <li>
                        <Link href="/services" className="link">
                            All services
                        </Link>
                    </li>
                    <li>
                        <Link href="/contact" className="link">
                            Send a bid request
                        </Link>
                    </li>
                    <li>
                        Or call{' '}
                        <a href={SITE.telHref} className="link">
                            {SITE.phone}
                        </a>
                    </li>
                </ul>
            </div>
        </>
    );
}
