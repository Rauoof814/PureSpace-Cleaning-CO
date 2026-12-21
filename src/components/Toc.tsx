'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/** Sticky in-page contents; the section currently being read is marked. */
export function Toc({ items }: { items: { id: string; title: string }[] }) {
    const [active, setActive] = useState(items[0]?.id);
    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-30% 0px -60% 0px' },
        );
        items.forEach((it) => {
            const el = document.getElementById(it.id);
            if (el) io.observe(el);
        });
        return () => io.disconnect();
    }, [items]);

    return (
        <nav aria-label="On this page">
            <p className="text-sm font-semibold text-ink">On this page</p>
            <ul className="relative mt-4 border-l border-line">
                {items.map((it) => (
                    <li key={it.id} className="relative">
                        {active === it.id && <motion.span layoutId="toc-mark" className="absolute -left-px top-0 h-full w-[2px] bg-copper-500" transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} />}
                        <a
                            href={`#${it.id}`}
                            aria-current={active === it.id ? 'location' : undefined}
                            className="block py-1.5 pl-4 text-[15px] text-muted no-underline transition-colors hover:text-ink aria-[current=location]:font-medium aria-[current=location]:text-ink"
                        >
                            {it.title}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
