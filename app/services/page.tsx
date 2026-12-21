import Link from 'next/link';
import type { Metadata } from 'next';
import { AREA_LIST } from '@/lib/config';
import { RECURRING, PROJECTS, type Service } from '@/content/services';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd, breadcrumbLd } from '@/components/JsonLd';
import { CtaBand } from '@/components/CtaBand';

export const metadata: Metadata = {
    title: 'Commercial Cleaning Services',
    description: `Recurring janitorial and common-area cleaning plus one-time construction, move-out, window, carpet, floor and pressure washing projects in ${AREA_LIST}.`,
    alternates: { canonical: '/services' },
};

function Group({ title, intro, items }: { title: string; intro: string; items: Service[] }) {
    return (
        <section aria-labelledby={title} className="border-t border-line py-12">
            <h2 id={title} className="text-3xl">
                {title}
            </h2>
            <p className="lede mt-3 max-w-2xl">{intro}</p>
            <ul className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
                {items.map((s) => (
                    <li key={s.slug}>
                        <h3 className="text-xl">
                            <Link href={`/services/${s.slug}`} className="text-ink underline decoration-copper-500/50 decoration-2 hover:decoration-copper-500">
                                {s.h1}
                            </Link>
                        </h3>
                        <p className="mt-2 leading-relaxed text-muted">{s.lead}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function ServicesPage() {
    const crumbs = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
    ];
    return (
        <>
            <JsonLd data={breadcrumbLd(crumbs)} />
            <div className="container py-10 lg:py-14">
                <Breadcrumbs items={crumbs} />
                <h1 className="mt-6 max-w-3xl text-4xl sm:text-5xl">Commercial cleaning services</h1>
                <p className="lede mt-5 max-w-prose">
                    Choose recurring cleaning for a fixed monthly program, or a one-time project with a finish date. Every service page lists the tasks, what is
                    excluded, what affects price and what we need to write a proposal.
                </p>
                <Group title="Recurring cleaning" intro="Monthly agreements with a set task list, schedule and inspection checklist." items={RECURRING} />
                <Group title="One-time projects" intro="Defined jobs priced per project, phase or unit." items={PROJECTS} />
            </div>
            <CtaBand />
        </>
    );
}
