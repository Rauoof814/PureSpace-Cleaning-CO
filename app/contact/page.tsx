import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE, AREA_LIST } from '@/lib/config';
import { LeadForm } from '@/components/LeadForm';
import { TrackedLink } from '@/components/TrackedLink';
import { PageHero } from '@/components/PageHero';
import { JsonLd, breadcrumbLd } from '@/components/JsonLd';
import { Reveal } from '@/components/motion/Reveal';

export const metadata: Metadata = {
    title: 'Send a Bid Request',
    description: `Request a cleaning proposal for recurring service or a one-time project in ${AREA_LIST}. Short form, or call ${SITE.phone}.`,
    alternates: { canonical: '/contact' },
};

export default function ContactPage() {
    const crumbs = [
        { name: 'Home', path: '/' },
        { name: 'Send a bid request', path: '/contact' },
    ];
    return (
        <>
            <JsonLd data={breadcrumbLd(crumbs)} />
            <PageHero
                crumbs={crumbs}
                kicker="Bid request"
                title="Send a bid request"
                lede={
                    <p>
                        Tell us what needs cleaning and when we can work. Only a few fields are required, and “not sure” is a fine answer. We reply to set up a
                        walkthrough; the written proposal follows.
                    </p>
                }
            />
            <div className="bg-stone">
                <div className="container grid gap-8 pb-24 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
                    <Reveal className="-mt-10 rounded-2xl border border-line bg-paper p-6 shadow-[0_30px_80px_-40px_rgba(6,18,14,.45)] sm:p-10 lg:-mt-16">
                        <div id="request" className="scroll-mt-28">
                            <LeadForm />
                        </div>
                    </Reveal>

                    <aside aria-label="Other ways to reach us" className="lg:-mt-16">
                        <Reveal delay={0.1} className="surface-night overflow-hidden rounded-2xl p-7 lg:sticky lg:top-28">
                            <div aria-hidden className="bg-blueprint absolute inset-0 -z-10" />
                            <h2 className="text-lg text-paper">Call or email</h2>
                            <p className="mt-3">
                                <TrackedLink event="call_click" href={SITE.telHref} className="text-2xl font-semibold text-paper no-underline hover:text-copper-300">
                                    {SITE.phone}
                                </TrackedLink>
                            </p>
                            <p className="mt-1">
                                <TrackedLink event="email_click" href={`mailto:${SITE.email}`} className="break-all text-paper underline decoration-copper-300">
                                    {SITE.email}
                                </TrackedLink>
                            </p>
                            <h2 className="mt-8 text-lg text-paper">Office hours (Pacific)</h2>
                            <dl className="mt-3 space-y-1 text-[15px]">
                                {SITE.officeHours.map((h) => (
                                    <div key={h.label} className="flex justify-between gap-4">
                                        <dt className="text-mist">{h.label}</dt>
                                        <dd className="text-paper">{h.display}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="mt-3 text-[15px] text-mist">These are the hours we answer. {SITE.afterHoursNote}</p>
                            <h2 className="mt-8 text-lg text-paper">Rather pick a time?</h2>
                            <p className="mt-2 text-[15px] text-mist">Book a {SITE.booking.minutes}-minute walkthrough at your site directly.</p>
                            <Link href="/booking" className="btn btn-light btn-arrow mt-4 w-full">
                                Request a walkthrough
                            </Link>
                            <p className="mt-6 text-[15px] text-mist">We visit clients in {AREA_LIST}. There is no walk-in office.</p>
                        </Reveal>
                    </aside>
                </div>
            </div>
        </>
    );
}
