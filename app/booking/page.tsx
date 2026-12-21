import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE, AREA_LIST } from '@/lib/config';
import { CalendarEmbed } from '@/components/CalendarEmbed';
import { TrackedLink } from '@/components/TrackedLink';

export const metadata: Metadata = {
    title: 'Request a Walkthrough',
    description: `Book a ${SITE.booking.minutes}-minute on-site walkthrough of your facility in ${AREA_LIST}. We use it to write your cleaning scope and price.`,
    alternates: { canonical: '/booking' },
};

export default function BookingPage() {
    return (
        <div className="container py-10 lg:py-14">
            <h1 className="text-4xl sm:text-5xl">Request a walkthrough</h1>
            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div>
                    <p className="lede max-w-prose">
                        This books a {SITE.booking.minutes}-minute visit at your facility, in Pacific time. We walk the space with you and note rooms, floors, access
                        and the hours we can work. It does not book or confirm any cleaning. Your written scope and price follow the visit.
                    </p>
                    <ul className="mt-6 space-y-2 text-[17px]">
                        <li className="border-l-2 border-copper-500 pl-4">The booking page asks for your site address so we know where to meet you.</li>
                        <li className="border-l-2 border-copper-500 pl-4">Cal.com emails your confirmation as soon as you book. Check spam if it doesn’t arrive.</li>
                        <li className="border-l-2 border-copper-500 pl-4">Need to change it? Use the link in that email, or call us.</li>
                    </ul>
                    <p className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <TrackedLink event="walkthrough_click" href={SITE.booking.url} className="btn btn-primary" target="_blank" rel="noopener">
                            Open the booking page<span className="sr-only"> (opens Cal.com in a new tab)</span>
                        </TrackedLink>
                        <Link href="/contact" className="btn btn-secondary">
                            Send a bid request instead
                        </Link>
                    </p>
                    <p className="mt-6 text-[15px] text-muted">
                        Can’t find a time that works? Call{' '}
                        <TrackedLink event="call_click" href={SITE.telHref} className="link">
                            {SITE.phone}
                        </TrackedLink>{' '}
                        during office hours and we’ll arrange one.
                    </p>
                </div>
                <CalendarEmbed url={SITE.booking.url} />
            </div>
        </div>
    );
}
