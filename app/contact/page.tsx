import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE, AREA_LIST } from '@/lib/config';
import { LeadForm } from '@/components/LeadForm';
import { TrackedLink } from '@/components/TrackedLink';

export const metadata: Metadata = {
    title: 'Send a Bid Request',
    description: `Request a cleaning proposal for recurring service or a one-time project in ${AREA_LIST}. Short form, or call ${SITE.phone}.`,
    alternates: { canonical: '/contact' },
};

export default function ContactPage() {
    return (
        <div className="container grid gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-14">
            <div>
                <h1 className="text-4xl sm:text-5xl">Send a bid request</h1>
                <p className="lede mt-4 max-w-prose">
                    Tell us what needs cleaning and when we can work. Only a few fields are required, and “not sure” is a fine answer. We reply to set up a
                    walkthrough; the written proposal follows.
                </p>
                <div id="request" className="mt-10 scroll-mt-24">
                    <LeadForm />
                </div>
            </div>

            <aside aria-label="Other ways to reach us" className="space-y-8 lg:pt-4">
                <div>
                    <h2 className="text-lg">Call or email</h2>
                    <p className="mt-2">
                        <TrackedLink event="call_click" href={SITE.telHref} className="link text-lg">
                            {SITE.phone}
                        </TrackedLink>
                    </p>
                    <p className="mt-1">
                        <TrackedLink event="email_click" href={`mailto:${SITE.email}`} className="link break-all">
                            {SITE.email}
                        </TrackedLink>
                    </p>
                </div>
                <div>
                    <h2 className="text-lg">Office hours (Pacific)</h2>
                    <dl className="mt-2 space-y-1 text-[15px]">
                        {SITE.officeHours.map((h) => (
                            <div key={h.label} className="flex justify-between gap-4">
                                <dt>{h.label}</dt>
                                <dd>{h.display}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-2 text-[15px] text-muted">These are the hours we answer. {SITE.afterHoursNote}</p>
                </div>
                <div>
                    <h2 className="text-lg">Rather pick a time?</h2>
                    <p className="mt-2 text-[15px] text-muted">Book a {SITE.booking.minutes}-minute walkthrough at your site directly.</p>
                    <Link href="/booking" className="btn btn-secondary mt-3">
                        Request a walkthrough
                    </Link>
                </div>
                <p className="text-[15px] text-muted">
                    We visit clients in {AREA_LIST}. There is no walk-in office.
                </p>
            </aside>
        </div>
    );
}
