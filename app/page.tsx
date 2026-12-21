import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE, AREA_LIST } from '@/lib/config';
import { RECURRING, PROJECTS } from '@/content/services';
import { ScopeBuilder } from '@/components/ScopeBuilder';
import { FloorPlan } from '@/components/FloorPlan';
import { CtaBand } from '@/components/CtaBand';
import { Faq, type QA } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { HeroNight } from '@/components/home/HeroNight';
import { SectorRail } from '@/components/home/SectorRail';
import { SECTORS } from '@/content/sectors';
import { ProcessScroll } from '@/components/home/ProcessScroll';
import { Standards } from '@/components/home/Standards';
import { CoverageMap } from '@/components/home/CoverageMap';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Reveal, Stagger, RevealItem } from '@/components/motion/Reveal';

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

const FAQS: QA[] = [
    {
        q: 'How is the price set?',
        a: 'After a walkthrough. We price from the rooms, floor types, traffic and frequency we see on site, and the proposal lists every task, how often it happens and the monthly or project price. There is no price before we have seen the space.',
    },
    {
        q: 'Do you clean after hours?',
        a: 'Yes. Recurring cleaning is scheduled around your hours, usually evenings or nights when staff and tenants are gone. After-hours work is by arrangement and is written into the scope.',
    },
    {
        q: 'What happens at the walkthrough?',
        a: `We spend about ${SITE.booking.minutes} minutes on site with you, noting each area, floor types, access, keys and alarm procedure, and the hours we can work. The walkthrough books a visit only; it does not book or confirm cleaning.`,
    },
    {
        q: 'Which areas do you serve?',
        a: `${AREA_LIST}, Washington. If your building is nearby but outside these cities, send your ZIP code and we will tell you plainly whether we can serve it reliably.`,
    },
    {
        q: 'Do you clean medical and dental offices?',
        a: 'Non-clinical areas only: waiting rooms, offices, restrooms, break rooms and corridors. Clinical spaces such as operatories and procedure rooms stay with your clinical staff or a specialist vendor.',
    },
    {
        q: 'Can you provide a certificate of insurance or W-9?',
        a: 'Ask in your bid request and we will tell you what we can provide before the walkthrough, so your property manager can check vendor requirements early.',
    },
];

const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

function PathList({ title, text, items }: { title: string; text: string; items: { slug: string; name: string }[] }) {
    return (
        <Reveal className="rounded-2xl border border-line bg-white p-7 lg:p-10">
            <h3 className="text-2xl sm:text-3xl" style={{ fontStretch: '115%' }}>
                {title}
            </h3>
            <p className="mt-3 max-w-md leading-relaxed text-muted">{text}</p>
            <ul className="mt-8 border-t border-line">
                {items.map((s) => (
                    <li key={s.slug} className="border-b border-line">
                        <Link href={`/services/${s.slug}`} className="group relative flex items-center justify-between gap-4 overflow-hidden py-4 text-[17px] font-medium text-ink no-underline">
                            <span aria-hidden className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-stone transition-transform duration-500 ease-expo group-hover:scale-y-100" />
                            <span className="relative transition-transform duration-500 ease-expo group-hover:translate-x-3">{s.name}</span>
                            <span aria-hidden className="relative mr-3 text-copper-500 transition-transform duration-500 ease-expo group-hover:translate-x-1">
                                →
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </Reveal>
    );
}

export default function Home() {
    const ticker = [...SECTORS.map((s) => s.name), ...RECURRING.concat(PROJECTS).map((s) => s.name)];
    return (
        <>
            <JsonLd data={faqLd} />
            <HeroNight />

            {/* Sector ticker */}
            <div aria-hidden className="overflow-hidden border-y border-paper/10 bg-night py-5 text-paper">
                <div className="marquee">
                    {[...ticker, ...ticker].map((t, i) => (
                        <span key={i} className="flex items-center whitespace-nowrap px-6 text-lg font-medium text-paper/70" style={{ fontStretch: '115%' }}>
                            {t}
                            <span className="ml-12 inline-block h-1.5 w-1.5 rotate-45 bg-copper-300" />
                        </span>
                    ))}
                </div>
            </div>

            {/* Two paths */}
            <section aria-labelledby="paths" className="bg-stone">
                <div className="container py-24 lg:py-36">
                    <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
                        <div>
                            <p className="kicker">Two ways to work with us</p>
                            <SplitHeading id="paths" text="A standing contract, or a single job done right." className="mt-5 text-4xl leading-[1.02] sm:text-5xl lg:text-6xl" />
                        </div>
                        <Reveal delay={0.15}>
                            <p className="lede max-w-lg lg:justify-self-end">
                                Most buildings need both: a recurring scope that keeps the space right every week, and project work when floors, glass or a new
                                suite need more.
                            </p>
                        </Reveal>
                    </div>
                    <div className="mt-14 grid gap-6 lg:grid-cols-2">
                        <PathList title="Recurring cleaning" text="A monthly agreement with a fixed task list and schedule. Priced per month after a walkthrough." items={RECURRING} />
                        <PathList title="One-time project" text="A defined job with a finish date, such as a construction handoff or unit turn. Priced per project or phase." items={PROJECTS} />
                    </div>
                </div>
            </section>

            {/* Sectors */}
            <section aria-label="Buildings we clean" className="surface-night grain">
                <div aria-hidden className="bg-blueprint absolute inset-0 -z-10 opacity-60" />
                <SectorRail
                    heading={
                        <div className="max-w-2xl">
                            <p className="kicker kicker-light">Buildings we clean</p>
                            <h2 className="mt-5 text-4xl leading-[1.02] text-paper sm:text-5xl lg:text-6xl">Scoped to the building you manage.</h2>
                        </div>
                    }
                />
            </section>

            {/* Process */}
            <section aria-labelledby="process" className="bg-paper">
                <ProcessScroll
                    steps={STEPS}
                    heading={
                        <>
                            <p className="kicker">How it works</p>
                            <SplitHeading id="process" text="From walkthrough to quality checks." className="mt-5 text-4xl leading-[1.02] sm:text-5xl lg:text-6xl" />
                            <Reveal delay={0.15}>
                                <p className="lede mt-6 max-w-md">Four steps, the same for a 3,000 square foot suite or a full building. Cleaning starts after you approve the written scope.</p>
                            </Reveal>
                        </>
                    }
                />
            </section>

            {/* Floor plan */}
            <section aria-labelledby="plan" className="surface-night grain overflow-hidden">
                <div aria-hidden className="bg-blueprint absolute inset-0 -z-10" />
                <div className="container grid gap-12 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 lg:py-36">
                    <div>
                        <p className="kicker kicker-light">Explore a sample office</p>
                        <SplitHeading id="plan" text="Every room. Every frequency. In writing." className="mt-5 text-4xl leading-[1.02] text-paper sm:text-5xl lg:text-6xl" />
                        <Reveal delay={0.15}>
                            <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/75">
                                Pick a room on the plan and change how often we come. This is how your scope reads: each area, each task, and when it happens.
                            </p>
                            <p className="mt-8">
                                <a href="#scope" className="btn btn-ghost-light btn-arrow">
                                    Build a scope for your building
                                </a>
                            </p>
                        </Reveal>
                    </div>
                    <Reveal delay={0.1}>
                        <FloorPlan />
                    </Reveal>
                </div>
            </section>

            {/* Example scope */}
            <section id="scope" aria-labelledby="scope-h" className="scroll-mt-20 bg-stone">
                <div className="container py-24 lg:py-36">
                    <p className="kicker">Example scope</p>
                    <SplitHeading id="scope-h" text="See what gets cleaned, and when." className="mt-5 max-w-3xl text-4xl leading-[1.02] sm:text-5xl lg:text-6xl" />
                    <Reveal delay={0.15}>
                        <p className="lede mt-6 max-w-2xl">
                            Choose a facility, the areas that matter most and how often. You get a sample task list you can edit, print or send with your bid request.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1} className="mt-12">
                        <ScopeBuilder />
                    </Reveal>
                </div>
            </section>

            {/* Standards */}
            <section aria-labelledby="evidence" className="bg-paper">
                <Standards
                    heading={
                        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
                            <div>
                                <p className="kicker">What you can check before you hire</p>
                                <SplitHeading id="evidence" text="Judge us on the paperwork." className="mt-5 text-4xl leading-[1.02] sm:text-5xl lg:text-6xl" />
                            </div>
                            <Reveal delay={0.15}>
                                <p className="lede max-w-lg">
                                    We don’t publish client names, logos or reviews without permission. What we can show you is how the work is defined and checked.
                                </p>
                            </Reveal>
                        </div>
                    }
                />
            </section>

            {/* Coverage */}
            <section aria-labelledby="coverage" className="surface-night grain overflow-hidden">
                <div aria-hidden className="bg-blueprint absolute inset-0 -z-10" />
                <div className="container py-24 lg:py-36">
                    <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
                        <div>
                            <p className="kicker kicker-light">Where we work</p>
                            <SplitHeading id="coverage" text="Four cities, one standard." className="mt-5 text-4xl leading-[1.02] text-paper sm:text-5xl lg:text-6xl" />
                        </div>
                        <Reveal delay={0.15}>
                            <p className="max-w-lg text-lg leading-relaxed text-paper/75">
                                We come to you in {AREA_LIST}. Choose a city on the map.{' '}
                                <Link href="/service-area" className="font-semibold text-paper underline decoration-copper-300 decoration-2">
                                    Service area details
                                </Link>
                            </p>
                        </Reveal>
                    </div>
                    <div className="mt-14">
                        <CoverageMap />
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section aria-labelledby="faq" className="bg-paper">
                <div className="container grid gap-12 py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:py-36">
                    <div>
                        <p className="kicker">Questions buyers ask</p>
                        <SplitHeading id="faq" text="Before you book." className="mt-5 text-4xl leading-[1.02] sm:text-5xl lg:text-6xl" />
                    </div>
                    <Stagger>
                        <RevealItem>
                            <Faq items={FAQS} />
                        </RevealItem>
                    </Stagger>
                </div>
            </section>

            <CtaBand />
        </>
    );
}
