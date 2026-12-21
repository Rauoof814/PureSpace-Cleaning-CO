import type { Metadata } from 'next';
import { AREA_LIST } from '@/lib/config';
import { RECURRING, PROJECTS, type Service } from '@/content/services';
import { PageHero } from '@/components/PageHero';
import { ServiceIndex } from '@/components/ServiceIndex';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Reveal } from '@/components/motion/Reveal';
import { JsonLd, breadcrumbLd } from '@/components/JsonLd';
import { CtaBand } from '@/components/CtaBand';

export const metadata: Metadata = {
    title: 'Commercial Cleaning Services',
    description: `Recurring janitorial and common-area cleaning plus one-time construction, move-out, window, carpet, floor and pressure washing projects in ${AREA_LIST}.`,
    alternates: { canonical: '/services' },
};

function Group({ title, intro, items }: { title: string; intro: string; items: Service[] }) {
    const id = title.toLowerCase().replace(/\W+/g, '-');
    return (
        <section aria-labelledby={id} className="py-16 lg:py-24">
            <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
                <SplitHeading id={id} text={title} className="text-4xl leading-[1.02] sm:text-5xl lg:text-6xl" />
                <Reveal delay={0.1}>
                    <p className="lede max-w-md lg:justify-self-end">{intro}</p>
                </Reveal>
            </div>
            <div className="mt-12">
                <ServiceIndex items={items.map(({ slug, h1, lead }) => ({ slug, h1, lead }))} />
            </div>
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
            <PageHero
                crumbs={crumbs}
                kicker="Services"
                title="Commercial cleaning services"
                image={{ src: '/images/office-floor.jpg', alt: 'An open office floor with long tables, task chairs and suspended lighting.' }}
                lede={
                    <p>
                        Choose recurring cleaning for a fixed monthly program, or a one-time project with a finish date. Every service page lists the tasks, what is
                        excluded, what affects price and what we need to write a proposal.
                    </p>
                }
            />
            <div className="container">
                <Group title="Recurring cleaning" intro="Monthly agreements with a set task list, schedule and inspection checklist." items={RECURRING} />
                <Group title="One-time projects" intro="Defined jobs priced per project, phase or unit." items={PROJECTS} />
            </div>
            <CtaBand />
        </>
    );
}
