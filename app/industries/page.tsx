import Link from 'next/link';
import type { Metadata } from 'next';
import { getService } from '@/content/services';
import Image from 'next/image';
import { PageHero } from '@/components/PageHero';
import { ImageWipe } from '@/components/motion/Parallax';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Reveal } from '@/components/motion/Reveal';
import { JsonLd, breadcrumbLd } from '@/components/JsonLd';
import { CtaBand } from '@/components/CtaBand';

export const metadata: Metadata = {
    title: 'Cleaning by Industry',
    description: 'What goes into a cleaning scope for offices, property managers, medical and dental offices, contractors and rental hosts, and what to ask any vendor.',
    alternates: { canonical: '/industries' },
};

const INDUSTRIES = [
    {
        id: 'offices',
        img: '/images/office-floor.jpg',
        alt: 'An open office floor with long tables and suspended lighting.',
        name: 'Offices and commercial buildings',
        who: 'Office administrators and facility managers',
        scope: 'Nightly or weekly janitorial, day porter hours, periodic floor and carpet care.',
        ask: ['Who holds our keys and how are they returned?', 'What exactly happens on each visit, and what only happens monthly?', 'How quickly is a missed task corrected?'],
        services: ['commercial-janitorial', 'carpet-upholstery', 'floor-stripping-waxing', 'window-cleaning'],
    },
    {
        id: 'property',
        img: '/images/apartments.jpg',
        alt: 'A mid-rise apartment community with a pool and landscaped courtyard.',
        name: 'Property managers, apartments and HOAs',
        who: 'Property managers, apartment operators and HOA boards',
        scope: 'Common areas on a per-area schedule, unit turns, seasonal pressure washing and carpet care.',
        ask: ['Can lobbies and stairwells be on different schedules?', 'How will we know a visit happened?', 'Who do residents talk to if they have a question?'],
        services: ['property-common-areas', 'move-out-cleaning', 'pressure-washing', 'carpet-upholstery'],
    },
    {
        id: 'medical',
        img: '/images/glass-corridor.jpg',
        alt: 'A bright corridor lined with glass-walled rooms.',
        name: 'Medical and dental offices (non-clinical)',
        who: 'Practice managers',
        scope: 'Reception, waiting rooms, restrooms, staff areas and break rooms. Clinical surfaces, sharps and medical waste stay with your staff and licensed haulers.',
        ask: ['Which rooms are you cleaning, and which stay with our clinical staff?', 'How do cleaners avoid patient information?', 'Will you sign our confidentiality agreement?'],
        services: ['medical-facility-cleaning', 'floor-stripping-waxing'],
    },
    {
        id: 'contractors',
        img: '/images/open-floor.jpg',
        alt: 'A newly finished office floor with windows on two sides.',
        name: 'General contractors and tenant improvements',
        who: 'Project managers and superintendents',
        scope: 'Rough, final and touch-up cleaning priced by phase, with reach limits and haul-off agreed up front.',
        ask: ['What has to be finished before you start?', 'What height can you reach, and what is excluded?', 'Is the touch-up visit priced separately?'],
        services: ['construction-cleanup', 'window-cleaning', 'floor-stripping-waxing'],
    },
    {
        id: 'rentals',
        img: '/images/rental-unit.jpg',
        alt: 'A furnished living room with a sofa and television.',
        name: 'Short-term rental hosts',
        who: 'Hosts and rental managers',
        scope: 'Turnovers between checkout and check-in, restocking from your supply, reporting to the owner.',
        ask: ['What turnaround window do you need?', 'Whose linens and supplies are used?', 'How will I hear about damage or low supplies?'],
        services: ['airbnb-str-turnovers', 'move-out-cleaning'],
    },
];

export default function IndustriesPage() {
    const crumbs = [
        { name: 'Home', path: '/' },
        { name: 'Industries', path: '/industries' },
    ];
    return (
        <>
            <JsonLd data={breadcrumbLd(crumbs)} />
            <PageHero
                crumbs={crumbs}
                kicker="Industries"
                title="Cleaning by industry"
                lede={<p>What usually goes into a scope for each type of facility, and the questions worth asking any cleaning vendor before you sign, including us.</p>}
            >
                <nav aria-label="Industries on this page">
                    <ul className="flex flex-wrap gap-2">
                        {INDUSTRIES.map((i) => (
                            <li key={i.id}>
                                <a
                                    href={`#${i.id}`}
                                    className="inline-block rounded-full border border-paper/20 px-4 py-2 text-[15px] text-paper no-underline transition-colors duration-500 hover:border-copper-300 hover:bg-paper/5"
                                >
                                    {i.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </PageHero>
            <div className="container py-12 lg:py-20">
                {INDUSTRIES.map((i, n) => (
                    <section
                        key={i.id}
                        id={i.id}
                        aria-labelledby={`${i.id}-h`}
                        className="grid scroll-mt-24 gap-10 border-b border-line py-16 last:border-0 lg:grid-cols-2 lg:gap-16 lg:py-24"
                    >
                        <ImageWipe className={`aspect-[4/3] rounded-2xl lg:sticky lg:top-28 lg:self-start ${n % 2 ? 'lg:order-2' : ''}`}>
                            <Image src={i.img} alt={i.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                        </ImageWipe>
                        <div>
                            <p className="kicker">For {i.who.toLowerCase()}</p>
                            <SplitHeading id={`${i.id}-h`} text={i.name} className="mt-4 text-3xl leading-[1.05] sm:text-4xl lg:text-5xl" />
                            <Reveal delay={0.1}>
                                <h3 className="mt-10 text-lg">What usually goes in scope</h3>
                                <p className="mt-2 text-[17px] leading-relaxed text-muted">{i.scope}</p>
                                <h3 className="mt-10 text-lg">Questions to ask any vendor</h3>
                                <ol className="mt-4 space-y-3">
                                    {i.ask.map((q) => (
                                        <li key={q} className="flex gap-4 rounded-xl border border-line bg-white p-4 text-[16px] leading-relaxed">
                                            <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-copper-500" />
                                            {q}
                                        </li>
                                    ))}
                                </ol>
                                <h3 className="mt-10 text-lg">Related services</h3>
                                <ul className="mt-3 flex flex-wrap gap-2">
                                    {i.services.map((slug) => {
                                        const sv = getService(slug)!;
                                        return (
                                            <li key={slug}>
                                                <Link
                                                    href={`/services/${slug}`}
                                                    className="inline-block rounded-full border border-pine-800/30 px-4 py-2 text-[15px] font-medium text-pine-800 no-underline transition-colors duration-500 hover:bg-pine-800 hover:text-paper"
                                                >
                                                    {sv.h1}
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </Reveal>
                        </div>
                    </section>
                ))}
            </div>
            <CtaBand />
        </>
    );
}
