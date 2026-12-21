import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SITE, AREA_LIST } from '@/lib/config';
import { SERVICES, getService } from '@/content/services';
import { JsonLd, ORG_ID, areaServed, breadcrumbLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { Faq } from '@/components/Faq';
import { Toc } from '@/components/Toc';
import { SERVICE_IMAGES } from '@/content/images';
import { Magnetic } from '@/components/motion/Magnetic';
import { Reveal } from '@/components/motion/Reveal';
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

const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
    const sid = id ?? slugify(title);
    return (
        <section id={sid} aria-labelledby={`${sid}-h`} className="scroll-mt-28 border-t border-line py-14 first:border-0 first:pt-4 lg:py-16">
            <Reveal y={24}>
                <h2 id={`${sid}-h`} className="text-3xl leading-[1.05] sm:text-4xl">
                    {title}
                </h2>
                <div className="mt-7">{children}</div>
            </Reveal>
        </section>
    );
}

const List = ({ items }: { items: string[] }) => (
    <ul className="grid gap-3 text-[17px]">
        {items.map((it) => (
            <li key={it} className="flex gap-4 rounded-xl border border-line bg-white px-5 py-4 leading-relaxed">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-copper-500" />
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
    const toc = [
        'What’s included',
        svc.kind === 'recurring' ? 'Frequency options' : 'Phases and scheduling',
        'Access and coordination',
        'How quality is checked',
        ...(svc.checklist ? ['checklist'] : []),
        'Not included',
        'What affects the price',
        'What we need for a proposal',
        'Questions buyers ask',
    ].map((t) => (t === 'checklist' ? { id: 'checklist', title: 'Checklist' } : { id: slugify(t), title: t }));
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
                    {
                        '@context': 'https://schema.org',
                        '@type': 'FAQPage',
                        mainEntity: svc.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
                    },
                ]}
            />
            <PageHero
                crumbs={crumbs}
                kicker={svc.kind === 'recurring' ? 'Recurring cleaning' : 'One-time project'}
                title={svc.h1}
                image={SERVICE_IMAGES[svc.slug]}
                lede={
                    <>
                        <p>{svc.lead}</p>
                        <p className="mt-3 text-base text-mist">
                            For {svc.forWho.charAt(0).toLowerCase() + svc.forWho.slice(1)} Serving {AREA_LIST}.
                        </p>
                    </>
                }
            >
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Magnetic>
                        <TrackedLink event="walkthrough_click" href="/booking" className="btn btn-light btn-arrow w-full sm:w-auto">
                            Request a walkthrough
                        </TrackedLink>
                    </Magnetic>
                    <Magnetic>
                        <Link href={`/contact?service=${svc.slug}`} className="btn btn-ghost-light w-full sm:w-auto">
                            Send a bid request
                        </Link>
                    </Magnetic>
                </div>
            </PageHero>

            <div className="container grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-20 lg:py-20">
                <article className="min-w-0 pb-8">
                    <Section title="What’s included">
                        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
                            <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
                                <caption className="sr-only">Tasks by area and when they happen</caption>
                                <thead>
                                    <tr className="bg-pine-950 text-paper">
                                        <th scope="col" className="px-5 py-3.5 font-semibold">Area</th>
                                        <th scope="col" className="px-5 py-3.5 font-semibold">Tasks</th>
                                        <th scope="col" className="px-5 py-3.5 font-semibold">When</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {svc.areas.map((a) => (
                                        <tr key={a.area} className="border-b border-line align-top transition-colors last:border-0 hover:bg-stone">
                                            <th scope="row" className="px-5 py-4 font-semibold">{a.area}</th>
                                            <td className="px-5 py-4">
                                                <ul className="space-y-1">
                                                    {a.tasks.map((t) => <li key={t}>{t}</li>)}
                                                </ul>
                                            </td>
                                            <td className="px-5 py-4 text-copper-700">{a.when}</td>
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
                        <dl className="grid gap-4 sm:grid-cols-2">
                            {svc.access.map((a) => (
                                <div key={a.label} className="rounded-2xl border border-line bg-white p-6">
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
                            <div className="relative mt-6 grid gap-8 overflow-hidden rounded-2xl bg-pine-950 p-7 text-paper sm:grid-cols-2 lg:p-9">
                                {svc.checklist.groups.map((g) => (
                                    <div key={g.heading}>
                                        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-mist">{g.heading}</h3>
                                        <ul className="mt-3 space-y-2 text-[15px] text-paper/85">
                                            {g.items.map((it) => (
                                                <li key={it} className="flex gap-2">
                                                    <span aria-hidden className="mt-[6px] h-3 w-3 shrink-0 rounded-[3px] border border-copper-300" />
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
                        <Faq items={svc.faqs} />
                    </Section>
                </article>

                <aside aria-label="Page navigation and related services" className="hidden lg:block">
                    <div className="sticky top-28 space-y-10">
                        <Toc items={toc} />
                        <div>
                            <h2 className="text-sm font-semibold text-ink">Often paired with</h2>
                            <ul className="mt-4 space-y-2">
                                {related.map((r) => (
                                    <li key={r.slug}>
                                        <Link
                                            href={`/services/${r.slug}`}
                                            className="block rounded-xl border border-line bg-white px-4 py-3 text-[15px] font-medium text-pine-800 no-underline transition-colors duration-500 hover:border-copper-500"
                                        >
                                            {r.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-6 space-x-4 text-[15px]">
                                <Link href="/industries" className="link">Industries</Link>
                                <Link href="/service-area" className="link">Service area</Link>
                            </p>
                        </div>
                    </div>
                </aside>
            </div>

            <CtaBand />
        </>
    );
}
