import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE, AREA_LIST } from '@/lib/config';
import { PageHero } from '@/components/PageHero';
import { JsonLd, breadcrumbLd } from '@/components/JsonLd';
import { CtaBand } from '@/components/CtaBand';

export const metadata: Metadata = {
    title: 'About PureSpace Cleaning Co.',
    description: `PureSpace Cleaning Co. provides recurring and one-time commercial cleaning in ${AREA_LIST}. How we work and what we put in writing.`,
    alternates: { canonical: '/about' },
};

export default function AboutPage() {
    const crumbs = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
    ];
    return (
        <>
            <JsonLd data={breadcrumbLd(crumbs)} />
            <PageHero
                crumbs={crumbs}
                kicker="About us"
                title={`About ${SITE.name}`}
                image={{ src: '/images/glass-facade.jpg', alt: 'Looking up a glass high-rise against the sky.' }}
                lede={
                    <p>
                        We are a commercial cleaning company serving {AREA_LIST}, Washington. We clean offices, commercial buildings, property common areas and
                        non-clinical medical and dental offices on a recurring schedule, and take on one-time projects such as construction final cleans and unit turns.
                    </p>
                }
            />
            <div className="container max-w-4xl py-20 lg:py-28">

                <section aria-labelledby="how" className="mt-16 border-t border-line pt-12 first-of-type:mt-0 first-of-type:border-0 first-of-type:pt-0">
                    <h2 id="how" className="text-3xl sm:text-4xl">
                        How we work
                    </h2>
                    <ul className="mt-5 space-y-3 text-[17px]">
                        <li className="border-l-2 border-copper-500 pl-4">We see the space before we price it. Every proposal follows a walkthrough or a documented site review.</li>
                        <li className="border-l-2 border-copper-500 pl-4">Tasks, frequency and price are written down, including what is not included.</li>
                        <li className="border-l-2 border-copper-500 pl-4">Quality is checked against a checklist agreed with you before the first clean.</li>
                        <li className="border-l-2 border-copper-500 pl-4">We say no to work outside our safe reach or capability, such as high-rise windows or clinical cleaning.</li>
                    </ul>
                </section>

                <section aria-labelledby="claims" className="mt-16 border-t border-line pt-12 first-of-type:mt-0 first-of-type:border-0 first-of-type:pt-0">
                    <h2 id="claims" className="text-3xl sm:text-4xl">
                        What we publish
                    </h2>
                    <p className="mt-5 max-w-prose leading-relaxed">
                        We publish only facts we can back up. We don’t show client names, logos, photos or reviews without written permission, and we don’t quote
                        numbers we can’t document. If your property needs vendor documents, ask in your request and we’ll tell you what we can provide before the
                        walkthrough.
                    </p>
                    <p className="mt-5">
                        <Link href="/contact" className="link">Ask us a question</Link>
                    </p>
                </section>
            </div>
            <CtaBand />
        </>
    );
}
