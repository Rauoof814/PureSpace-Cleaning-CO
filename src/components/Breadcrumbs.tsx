import Link from 'next/link';

export function Breadcrumbs({ items, tone = 'dark' }: { items: { name: string; path: string }[]; tone?: 'dark' | 'light' }) {
    const light = tone === 'light';
    return (
        <nav aria-label="Breadcrumb">
            <ol className={`flex flex-wrap items-center gap-x-2 text-sm ${light ? 'text-mist' : 'text-muted'}`}>
                {items.map((it, i) => (
                    <li key={it.path} className="flex items-center gap-2">
                        {i > 0 && <span aria-hidden>/</span>}
                        {i === items.length - 1 ? (
                            <span aria-current="page" className={light ? 'text-paper' : undefined}>
                                {it.name}
                            </span>
                        ) : (
                            <Link href={it.path} className={`underline ${light ? 'decoration-paper/30 hover:decoration-copper-300' : 'decoration-line hover:decoration-copper-500'}`}>
                                {it.name}
                            </Link>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
