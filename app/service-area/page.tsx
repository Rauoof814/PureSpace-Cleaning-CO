import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE, AREA_LIST } from '@/lib/config';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd, breadcrumbLd } from '@/components/JsonLd';
import { CtaBand } from '@/components/CtaBand';

export const metadata: Metadata = {
    title: { absolute: 'Service Area: Auburn, Seattle, Bellevue & Tacoma | PureSpace' },
    description: `We clean on site in ${AREA_LIST}, WA. How walkthroughs work and what to tell us about your building before we visit.`,
    alternates: { canonical: '/service-area' },
};

export default function ServiceAreaPage() {
    const crumbs = [
        { name: 'Home', path: '/' },
        { name: 'Service area', path: '/service-area' },
    ];
    return (
        <>
            <JsonLd data={breadcrumbLd(crumbs)} />
            <div className="container py-10 lg:py-14">
                <Breadcrumbs items={crumbs} />
                <h1 className="mt-6 max-w-3xl text-4xl sm:text-5xl">Where we work</h1>
                <p className="lede mt-5 max-w-prose">
                    We clean on site for clients in {AREA_LIST}, Washington. There is no walk-in office: walkthroughs, cleaning and inspections all happen at your
                    facility.
                </p>

                <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                    {SITE.areas.map((a) => (
                        <li key={a} className="bg-white p-6">
                            <span className="text-2xl font-semibold text-pine-800">{a}</span>
                            <span className="mt-1 block text-sm text-muted">Washington</span>
                        </li>
                    ))}
                </ul>

                <div className="mt-14 grid gap-12 lg:grid-cols-2">
                    <section aria-labelledby="tell-us">
                        <h2 id="tell-us" className="text-2xl">
                            What to tell us about your building
                        </h2>
                        <ul className="mt-5 space-y-3 text-[17px]">
                            <li className="border-l-2 border-copper-500 pl-4">Parking or loading access for a cleaning crew and equipment.</li>
                            <li className="border-l-2 border-copper-500 pl-4">
                                Building rules for vendors: sign-in, after-hours entry, elevator use, and any certificate of insurance or onboarding paperwork your
                                property manager requires.
                            </li>
                            <li className="border-l-2 border-copper-500 pl-4">Which areas belong to your suite and which are cleaned by the building’s own vendor.</li>
                        </ul>
                    </section>
                    <section aria-labelledby="outside">
                        <h2 id="outside" className="text-2xl">
                            Near, but not in, these cities?
                        </h2>
                        <p className="mt-5 leading-relaxed">
                            Call or send a request with your city or ZIP code. We will tell you plainly whether we can serve the site reliably before you spend time on
                            a walkthrough.
                        </p>
                        <p className="mt-5">
                            <Link href="/contact" className="link">Send a bid request</Link> or call{' '}
                            <a href={SITE.telHref} className="link">{SITE.phone}</a>.
                        </p>
                    </section>
                </div>
            </div>
            <CtaBand />
        </>
    );
}
