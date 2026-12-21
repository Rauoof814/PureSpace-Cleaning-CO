import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE } from '@/lib/config';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
    return (
        <div className="container max-w-2xl py-20">
            <p className="eyebrow">404</p>
            <h1 className="mt-3 text-4xl">This page doesn’t exist</h1>
            <p className="lede mt-4">It may have moved when we reorganized the site.</p>
            <ul className="mt-8 space-y-2">
                <li><Link href="/services" className="link">All services</Link></li>
                <li><Link href="/contact" className="link">Send a bid request</Link></li>
                <li>Or call <a href={SITE.telHref} className="link">{SITE.phone}</a></li>
            </ul>
        </div>
    );
}
