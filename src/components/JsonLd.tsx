import { SITE } from '@/lib/config';

export const ORG_ID = `${SITE.url}/#organization`;

export function JsonLd({ data }: { data: object }) {
    // `<` escaped so content can never close the script tag.
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export const areaServed = SITE.areas.map((name) => ({ '@type': 'City', name: `${name}, WA` }));

export function breadcrumbLd(items: { name: string; path: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE.url}${it.path}` })),
    };
}
