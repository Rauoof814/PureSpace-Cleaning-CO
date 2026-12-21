import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SITE, AREA_LIST } from '@/lib/config';
import { SERVICES, getService } from '@/content/services';
import { JsonLd, ORG_ID, areaServed, breadcrumbLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { TrackedLink } from '@/components/TrackedLink';
import { CtaBand } from '@/components/CtaBand';

export const dynamicParams = false; // unknown slugs are real 404s

export function generateStaticParams() {
    return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const svc = getService((await params).slug);
    if (!svc) return {};
    const path = `/services/${svc.slug}`;
    return {
        title: { absolute: `${svc.metaTitle} | PureSpace` },
        description: svc.description,
        alternates: { canonical: path },
        openGraph: { title: svc.h1, description: svc.description, url: path },
    };
}

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
    return (
        <section id={id} aria-labelledby={`${id ?? title}-h`} className="border-t border-line py-10">
            <h2 id={`${id ?? title}-h`} className="text-2xl">
                {title}
            </h2>
            <div className="mt-5">{children}</div>
        </section>
    );
}

const List = ({ items }: { items: string[] }) => (
    <ul className="space-y-2 text-[17px]">
        {items.map((it) => (
            <li key={it} className="flex gap-3">
                <span aria-hidden className="mt-[11px] h-[2px] w-3 shrink-0 bg-copper-500" />
                {it}
            </li>
        ))}
    </ul>
);

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
    const svc = getService((await params).slug);
    if (!svc) notFound();
    const path = `/services/${svc.slug}`;
    const related = svc.related.map(getService).filter((s): s is NonNullable<typeof s> => Boolean(s));
    const crumbs = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: svc.name, path },
    ];

    return (
        <>
            <JsonLd
                data={[
                    breadcrumbLd(crumbs),
                    {
                        '@context': 'https://schema.org',
                        '@type': 'Service',
                        '@id': `${SITE.url}${path}#service`,
                        name: svc.h1,
                        serviceType: svc.name,
                        description: svc.description,
                        url: `${SITE.url}${path}`,
                        provider: { '@id': ORG_ID },
                        areaServed,
                    },
                ]}
            />
            <div className="border-b border-line">
                <div className="container py-10 lg:py-14">
                    <Breadcrumbs items={crumbs} />
                    <p className="eyebrow mt-6">{svc.kind === 'recurring' ? 'Recurring cleaning' : 'One-time project'}</p>
                    <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">{svc.h1}</h1>
                    <p className="lede mt-5 max-w-prose">{svc.lead}</p>
                    <p className="mt-3 max-w-prose text-[15px] text-muted">
                        For {svc.forWho.charAt(0).toLowerCase() + svc.forWho.slice(1)} Serving {AREA_LIST}.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <TrackedLink event="walkthrough_click" href="/booking" className="btn btn-primary">
                            Request a walkthrough
                        </TrackedLink>
                        <Link href={`/contact?service=${svc.slug}`} className="btn btn-secondary">
                            Send a bid request
                        </Link>
                    </div>
                </div>
            </div>

            <div className="container grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
                <article className="min-w-0 pb-8">
                    <Section title="What’s included">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
                                <caption className="sr-only">Tasks by area and when they happen</caption>
                                <thead>
                                    <tr className="border-b-2 border-pine-800">
                                        <th scope="col" className="py-2 pr-4 font-semibold">Area</th>
                                        <th scope="col" className="py-2 pr-4 font-semibold">Tasks</th>
                                        <th scope="col" className="py-2 font-semibold">When</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {svc.areas.map((a) => (
                                        <tr key={a.area} className="border-b border-line align-top">
                                            <th scope="row" className="py-3 pr-4 font-semibold">{a.area}</th>
                                            <td className="py-3 pr-4">
                                                <ul className="space-y-1">
                                                    {a.tasks.map((t) => <li key={t}>{t}</li>)}
                                                </ul>
                                            </td>
                                            <td className="py-3 text-muted">{a.when}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-4 text-sm text-muted">Your scope is written after the walkthrough and can add or remove any of these.</p>
                    </Section>

                    <Section title={svc.kind === 'recurring' ? 'Frequency options' : 'Phases and scheduling'}>
                        <List items={svc.frequency} />
                    </Section>

                    <Section title="Access and coordination">
                        <dl className="grid gap-5 sm:grid-cols-2">
                            {svc.access.map((a) => (
                                <div key={a.label}>
                                    <dt className="font-semibold">{a.label}</dt>
                                    <dd className="mt-1 text-[15px] leading-relaxed text-muted">{a.text}</dd>
                                </div>
                            ))}
                        </dl>
                    </Section>

                    <Section title="How quality is checked">
                        <List items={svc.quality} />
                    </Section>

                    {svc.checklist && (
                        <Section id="checklist" title={svc.checklist.title}>
                            <p className="text-muted">{svc.checklist.intro}</p>
                            <div className="mt-6 grid gap-6 sm:grid-cols-2">
                                {svc.checklist.groups.map((g) => (
                                    <div key={g.heading}>
                                        <h3 className="text-sm font-semibold uppercase tracking-wide text-pine-700">{g.heading}</h3>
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
                            </div>
                        </Section>
                    )}

                    <Section title="Not included">
                        <List items={svc.exclusions} />
                    </Section>

                    <Section title="What affects the price">
                        <List items={svc.costDrivers} />
                        <p className="mt-4 text-[15px] text-muted">We don’t publish prices. They are written after a walkthrough, once we have seen the space.</p>
                    </Section>

                    <Section title="What we need for a proposal">
                        <List items={svc.proposalNeeds} />
                        <p className="mt-5">
                            <Link href={`/contact?service=${svc.slug}`} className="link">
                                Send these details in a bid request
                            </Link>
                        </p>
                    </Section>

                    <Section title="Questions buyers ask">
                        <div className="space-y-6">
                            {svc.faqs.map((f) => (
                                <div key={f.q}>
                                    <h3 className="text-lg">{f.q}</h3>
                                    <p className="mt-1.5 max-w-prose leading-relaxed text-muted">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </Section>
                </article>

                <aside aria-label="Related services" className="pb-10 lg:pt-10">
                    <div className="lg:sticky lg:top-24">
                        <h2 className="text-base font-semibold">Often paired with</h2>
                        <ul className="mt-3 divide-y divide-line border-y border-line">
                            {related.map((r) => (
                                <li key={r.slug}>
                                    <Link href={`/services/${r.slug}`} className="block py-3 text-[15px] font-medium text-pine-700 hover:underline">
                                        {r.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 text-[15px]">
                            <Link href="/industries" className="link">Cleaning by industry</Link>
                        </p>
                        <p className="mt-2 text-[15px]">
                            <Link href="/service-area" className="link">Service area</Link>
                        </p>
                    </div>
                </aside>
            </div>

            <CtaBand />
        </>
    );
}
