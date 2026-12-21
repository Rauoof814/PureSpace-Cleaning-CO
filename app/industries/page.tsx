import Link from 'next/link';
import type { Metadata } from 'next';
import { getService } from '@/content/services';
import { Breadcrumbs } from '@/components/Breadcrumbs';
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
        name: 'Offices and commercial buildings',
        who: 'Office administrators and facility managers',
        scope: 'Nightly or weekly janitorial, day porter hours, periodic floor and carpet care.',
        ask: ['Who holds our keys and how are they returned?', 'What exactly happens on each visit, and what only happens monthly?', 'How quickly is a missed task corrected?'],
        services: ['commercial-janitorial', 'carpet-upholstery', 'floor-stripping-waxing', 'window-cleaning'],
    },
    {
        id: 'property',
        name: 'Property managers, apartments and HOAs',
        who: 'Property managers, apartment operators and HOA boards',
        scope: 'Common areas on a per-area schedule, unit turns, seasonal pressure washing and carpet care.',
        ask: ['Can lobbies and stairwells be on different schedules?', 'How will we know a visit happened?', 'Who do residents talk to if they have a question?'],
        services: ['property-common-areas', 'move-out-cleaning', 'pressure-washing', 'carpet-upholstery'],
    },
    {
        id: 'medical',
        name: 'Medical and dental offices (non-clinical)',
        who: 'Practice managers',
        scope: 'Reception, waiting rooms, restrooms, staff areas and break rooms. Clinical surfaces, sharps and medical waste stay with your staff and licensed haulers.',
        ask: ['Which rooms are you cleaning, and which stay with our clinical staff?', 'How do cleaners avoid patient information?', 'Will you sign our confidentiality agreement?'],
        services: ['medical-facility-cleaning', 'floor-stripping-waxing'],
    },
    {
        id: 'contractors',
        name: 'General contractors and tenant improvements',
        who: 'Project managers and superintendents',
        scope: 'Rough, final and touch-up cleaning priced by phase, with reach limits and haul-off agreed up front.',
        ask: ['What has to be finished before you start?', 'What height can you reach, and what is excluded?', 'Is the touch-up visit priced separately?'],
        services: ['construction-cleanup', 'window-cleaning', 'floor-stripping-waxing'],
    },
    {
        id: 'rentals',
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
            <div className="container py-10 lg:py-14">
                <Breadcrumbs items={crumbs} />
                <h1 className="mt-6 max-w-3xl text-4xl sm:text-5xl">Cleaning by industry</h1>
                <p className="lede mt-5 max-w-prose">
                    What usually goes into a scope for each type of facility, and the questions worth asking any cleaning vendor before you sign, including us.
                </p>
                <nav aria-label="Industries on this page" className="mt-8">
                    <ul className="flex flex-wrap gap-2">
                        {INDUSTRIES.map((i) => (
                            <li key={i.id}>
                                <a href={`#${i.id}`} className="inline-block rounded border border-line bg-white px-3 py-1.5 text-[15px] no-underline hover:border-pine-700">
                                    {i.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                {INDUSTRIES.map((i) => (
                    <section key={i.id} id={i.id} aria-labelledby={`${i.id}-h`} className="mt-12 scroll-mt-24 border-t border-line pt-10">
                        <h2 id={`${i.id}-h`} className="text-3xl">
                            {i.name}
                        </h2>
                        <p className="mt-2 text-muted">For {i.who.toLowerCase()}.</p>
                        <div className="mt-6 grid gap-10 lg:grid-cols-3">
                            <div>
                                <h3 className="text-lg">What usually goes in scope</h3>
                                <p className="mt-2 leading-relaxed">{i.scope}</p>
                            </div>
                            <div>
                                <h3 className="text-lg">Questions to ask any vendor</h3>
                                <ul className="mt-2 space-y-2">
                                    {i.ask.map((q) => (
                                        <li key={q} className="border-l-2 border-copper-500 pl-3">{q}</li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-lg">Related services</h3>
                                <ul className="mt-2 space-y-2">
                                    {i.services.map((slug) => {
                                        const s = getService(slug)!;
                                        return (
                                            <li key={slug}>
                                                <Link href={`/services/${slug}`} className="link">{s.h1}</Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </div>
                    </section>
                ))}
            </div>
            <CtaBand />
        </>
    );
}
