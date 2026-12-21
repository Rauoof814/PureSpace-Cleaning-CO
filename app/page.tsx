import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE, AREA_LIST } from '@/lib/config';
import { RECURRING, PROJECTS, OFFICE_CHECKLIST } from '@/content/services';
import { ScopeBuilder } from '@/components/ScopeBuilder';
import { PlanLine } from '@/components/PlanLine';
import { FloorPlan } from '@/components/FloorPlan';
import { TrackedLink } from '@/components/TrackedLink';
import { CtaBand } from '@/components/CtaBand';

export const metadata: Metadata = {
    title: { absolute: 'Commercial Cleaning Seattle, Bellevue, Tacoma & Auburn | PureSpace' },
    description:
        'Recurring janitorial and one-time project cleaning for offices, commercial buildings and property common areas. We walk your facility and put tasks, frequency and price in writing.',
    alternates: { canonical: '/' },
    openGraph: { url: '/' },
};

const STEPS = [
    {
        title: 'Walkthrough',
        text: `A ${SITE.booking.minutes}-minute visit at your facility. We note rooms, floor types, traffic, access and the hours we can work.`,
    },
    { title: 'Written scope and price', text: 'Every task, how often it happens and the price, in writing. Periodic tasks are listed with the month they happen.' },
    { title: 'Start of service', text: 'Keys, alarm procedure and a named contact on each side are agreed before the first clean.' },
    { title: 'Quality checks', text: 'We score the checklist with you, and the scope states how quickly anything missed is corrected.' },
];

export default function Home() {
    return (
        <>
            {/* Hero */}
            <section className="hero relative overflow-hidden bg-pine-950 text-paper">
                <div className="container grid items-center gap-10 py-12 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:py-16">
                    <div className="hero-copy">
                        <p className="text-[15px] text-copper-300">{AREA_LIST}, WA</p>
                        <h1 className="mt-4 text-[2.4rem] leading-[1.04] tracking-[-0.02em] text-paper sm:text-5xl lg:text-[3.6rem]">
                            Commercial cleaning for Seattle-area offices and buildings.
                        </h1>
                        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-paper/80">
                            Tell us which spaces need attention and when we can work. We’ll walk your facility and put the tasks, frequency and price in writing.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <TrackedLink event="walkthrough_click" href="/booking" className="btn btn-light">
                                Request a walkthrough
                            </TrackedLink>
                            <Link href="/contact" className="btn btn-ghost-light">
                                Send a bid request
                            </Link>
                        </div>
                        <p className="mt-6 text-[15px] text-paper/70">
                            Or call{' '}
                            <TrackedLink event="call_click" href={SITE.telHref} className="font-semibold text-paper underline decoration-copper-300 decoration-2 underline-offset-2">
                                {SITE.phone}
                            </TrackedLink>
                            . Office hours Mon–Fri 8–6, Sat–Sun 9–4 Pacific. Cleaning is scheduled around your hours.
                        </p>
                    </div>
                    <FloorPlan />
                </div>
            </section>

            <figure className="relative h-[44vh] min-h-[280px] overflow-hidden bg-pine-900 lg:h-[62vh]">
                <Image
                    src="/images/hero-office.jpg"
                    alt="A bright, tidy private office with a standing desk, two leather chairs and floor-to-ceiling windows."
                    fill
                    sizes="100vw"
                    className="photo-band object-cover"
                />
                <figcaption className="absolute bottom-3 right-4 rounded bg-pine-950/75 px-2 py-1 text-xs text-paper">Illustrative photo, not a client site.</figcaption>
            </figure>

            {/* Two paths */}
            <section aria-labelledby="paths" className="border-b border-line bg-stone">
                <div className="container py-16 lg:py-20">
                    <h2 id="paths" className="max-w-2xl text-3xl sm:text-4xl">
                        Two ways to work with us
                    </h2>
                    <div className="mt-10 grid gap-12 lg:grid-cols-2">
                        <div>
                            <h3 className="text-xl">Recurring cleaning</h3>
                            <p className="mt-2 text-muted">A monthly agreement with a fixed task list and schedule. Priced per month after a walkthrough.</p>
                            <ul className="mt-5 divide-y divide-line border-y border-line">
                                {RECURRING.map((s) => (
                                    <li key={s.slug}>
                                        <Link href={`/services/${s.slug}`} className="flex items-baseline justify-between gap-4 py-3.5 font-medium text-ink no-underline hover:text-pine-700">
                                            {s.name}
                                            <span aria-hidden className="text-copper-500">→</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl">One-time project</h3>
                            <p className="mt-2 text-muted">A defined job with a finish date, such as a construction handoff or unit turn. Priced per project or phase.</p>
                            <ul className="mt-5 divide-y divide-line border-y border-line">
                                {PROJECTS.map((s) => (
                                    <li key={s.slug}>
                                        <Link href={`/services/${s.slug}`} className="flex items-baseline justify-between gap-4 py-3.5 font-medium text-ink no-underline hover:text-pine-700">
                                            {s.name}
                                            <span aria-hidden className="text-copper-500">→</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Example scope */}
            <section id="scope" aria-labelledby="scope-h" className="border-b border-line">
                <div className="container py-16 lg:py-20">
                    <p className="eyebrow">Example scope</p>
                    <h2 id="scope-h" className="mt-3 max-w-2xl text-3xl sm:text-4xl">
                        See what gets cleaned, and when
                    </h2>
                    <p className="lede mt-4 max-w-2xl">
                        Choose a facility, the areas that matter most and how often. You get a sample task list you can edit, print or send with your bid request.
                    </p>
                    <div className="mt-10">
                        <ScopeBuilder />
                    </div>
                </div>
            </section>

            {/* Process */}
            <section aria-labelledby="process" className="border-b border-line bg-stone">
                <div className="container py-16 lg:py-20">
                    <p className="eyebrow">How it works</p>
                    <h2 id="process" className="mt-3 max-w-2xl text-3xl sm:text-4xl">
                        From walkthrough to quality checks
                    </h2>
                    <div className="mt-12">
                        <PlanLine steps={STEPS} />
                    </div>
                </div>
            </section>

            {/* Evidence */}
            <section aria-labelledby="evidence" className="border-b border-line">
                <div className="container grid gap-12 py-16 lg:grid-cols-2 lg:py-20">
                    <div>
                        <p className="eyebrow">What you can check before you hire</p>
                        <h2 id="evidence" className="mt-3 text-3xl sm:text-4xl">
                            Judge us on the paperwork
                        </h2>
                        <p className="lede mt-4">
                            We don’t publish client names, logos or reviews without permission. What we can show you is how the work is defined and checked.
                        </p>
                        <ul className="mt-6 space-y-3 text-[17px]">
                            <li className="border-l-2 border-copper-500 pl-4">A written scope that lists every task and its frequency.</li>
                            <li className="border-l-2 border-copper-500 pl-4">The inspection checklist we score with you, agreed before the first clean.</li>
                            <li className="border-l-2 border-copper-500 pl-4">
                                Vendor documents your property requires, such as a certificate of insurance or W-9. Ask in your request and we’ll tell you what we can
                                provide before the walkthrough.
                            </li>
                        </ul>
                    </div>
                    <div className="rounded-lg border border-line bg-white p-6 sm:p-8">
                        <h3 className="text-xl">{OFFICE_CHECKLIST.title}</h3>
                        <p className="mt-2 text-sm text-muted">Template excerpt, not a completed client inspection.</p>
                        {OFFICE_CHECKLIST.groups.slice(0, 2).map((g) => (
                            <div key={g.heading} className="mt-5">
                                <h4 className="text-sm font-semibold uppercase tracking-wide text-pine-700">{g.heading}</h4>
                                <ul className="mt-2 space-y-1.5 text-[15px]">
                                    {g.items.map((it) => (
                                        <li key={it} className="flex gap-2">
                                            <span aria-hidden className="mt-[7px] h-2.5 w-2.5 shrink-0 rounded-sm border border-pine-700" />
                                            {it}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                        <p className="mt-6 text-[15px]">
                            <Link href="/services/commercial-janitorial#checklist" className="link">
                                See the full office checklist
                            </Link>{' '}
                            or the{' '}
                            <Link href="/services/airbnb-str-turnovers#checklist" className="link">
                                rental turnover checklist
                            </Link>
                            .
                        </p>
                    </div>
                </div>
            </section>

            {/* Local coverage */}
            <section aria-labelledby="coverage" className="border-b border-line bg-stone">
                <div className="container py-16 lg:py-20">
                    <h2 id="coverage" className="text-3xl sm:text-4xl">
                        Where we work
                    </h2>
                    <p className="lede mt-4 max-w-2xl">
                        We come to you in {AREA_LIST}. There is no walk-in office; walkthroughs and cleaning happen at your site.
                    </p>
                    <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-2xl font-semibold text-pine-800">
                        {SITE.areas.map((a) => (
                            <li key={a}>{a}</li>
                        ))}
                    </ul>
                    <p className="mt-8">
                        <Link href="/service-area" className="link">
                            Service area details and travel notes
                        </Link>
                    </p>
                </div>
            </section>

            <CtaBand />
        </>
    );
}
