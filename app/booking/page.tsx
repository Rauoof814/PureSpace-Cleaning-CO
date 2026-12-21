import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE, AREA_LIST } from '@/lib/config';
import { CalendarEmbed } from '@/components/CalendarEmbed';
import { TrackedLink } from '@/components/TrackedLink';
import { PageHero } from '@/components/PageHero';
import { JsonLd, breadcrumbLd } from '@/components/JsonLd';
import { Magnetic } from '@/components/motion/Magnetic';
import { Reveal, Stagger, RevealItem } from '@/components/motion/Reveal';

export const metadata: Metadata = {
    title: 'Request a Walkthrough',
    description: `Book a ${SITE.booking.minutes}-minute on-site walkthrough of your facility in ${AREA_LIST}. We use it to write your cleaning scope and price.`,
    alternates: { canonical: '/booking' },
};

export default function BookingPage() {
    const crumbs = [
        { name: 'Home', path: '/' },
        { name: 'Request a walkthrough', path: '/booking' },
    ];
    const notes = [
        'The booking page asks for your site address so we know where to meet you.',
        'Cal.com emails your confirmation as soon as you book. Check spam if it doesn’t arrive.',
        'Need to change it? Use the link in that email, or call us.',
    ];
    return (
        <>
            <JsonLd data={breadcrumbLd(crumbs)} />
            <PageHero
                crumbs={crumbs}
                kicker={`${SITE.booking.minutes}-minute site visit`}
                title="Request a walkthrough"
                image={{ src: '/images/lobby-elevators.jpg', alt: 'A building lobby with wood-paneled walls and a bank of elevators.' }}
                lede={
                    <p>
                        This books a {SITE.booking.minutes}-minute visit at your facility, in Pacific time. We walk the space with you and note rooms, floors, access
                        and the hours we can work. It does not book or confirm any cleaning. Your written scope and price follow the visit.
                    </p>
                }
            >
                <p className="flex flex-col gap-3 sm:flex-row">
                    <Magnetic>
                        <TrackedLink event="walkthrough_click" href={SITE.booking.url} className="btn btn-light btn-arrow w-full sm:w-auto" target="_blank" rel="noopener">
                            Open the booking page<span className="sr-only"> (opens Cal.com in a new tab)</span>
                        </TrackedLink>
                    </Magnetic>
                    <Magnetic>
                        <Link href="/contact" className="btn btn-ghost-light w-full sm:w-auto">
                            Send a bid request instead
                        </Link>
                    </Magnetic>
                </p>
            </PageHero>
            <div className="bg-stone">
                <div className="container grid gap-12 py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-28">
                    <div>
                        <p className="kicker">How booking works</p>
                        <Stagger as="ol" className="mt-8 space-y-4">
                            {notes.map((n, i) => (
                                <RevealItem as="li" key={n} className="flex gap-5 rounded-2xl border border-line bg-paper p-6">
                                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pine-800 font-semibold text-paper">{i + 1}</span>
                                    <span className="pt-1.5 text-[17px] leading-relaxed">{n}</span>
                                </RevealItem>
                            ))}
                        </Stagger>
                        <p className="mt-8 text-[15px] text-muted">
                            Can’t find a time that works? Call{' '}
                            <TrackedLink event="call_click" href={SITE.telHref} className="link">
                                {SITE.phone}
                            </TrackedLink>{' '}
                            during office hours and we’ll arrange one.
                        </p>
                    </div>
                    <Reveal delay={0.1} className="rounded-2xl border border-line bg-paper p-4 shadow-[0_30px_80px_-40px_rgba(6,18,14,.45)] sm:p-6">
                        <CalendarEmbed url={SITE.booking.url} />
                    </Reveal>
                </div>
            </div>
        </>
    );
}
