import Link from 'next/link';

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
    return (
        <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
                {items.map((it, i) => (
                    <li key={it.path} className="flex items-center gap-2">
                        {i > 0 && <span aria-hidden>/</span>}
                        {i === items.length - 1 ? (
                            <span aria-current="page">{it.name}</span>
                        ) : (
                            <Link href={it.path} className="underline decoration-line hover:decoration-copper-500">
                                {it.name}
                            </Link>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
