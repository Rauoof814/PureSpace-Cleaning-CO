'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { SERVICE_IMAGES } from '@/content/images';

type Item = { slug: string; h1: string; lead: string };

/** Large-type service list. On a mouse, the hovered service's photo floats beside the cursor. */
export function ServiceIndex({ items }: { items: Item[] }) {
    const [hover, setHover] = useState<string | null>(null);
    const x = useSpring(useMotionValue(0), { stiffness: 160, damping: 22 });
    const y = useSpring(useMotionValue(0), { stiffness: 160, damping: 22 });
    const img = hover ? SERVICE_IMAGES[hover] : null;

    return (
        <div
            className="relative"
            onPointerMove={(e) => {
                if (e.pointerType !== 'mouse') return;
                const r = e.currentTarget.getBoundingClientRect();
                x.set(e.clientX - r.left);
                y.set(e.clientY - r.top);
            }}
            onPointerLeave={() => setHover(null)}
        >
            <ul className="border-t border-line">
                {items.map((s) => (
                    <li key={s.slug} className="border-b border-line" onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(s.slug)}>
                        <Link href={`/services/${s.slug}`} className="group grid gap-3 py-8 no-underline lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-10 lg:py-10">
                            <h3 className="text-3xl text-ink transition-[color,transform] duration-700 ease-expo group-hover:translate-x-4 group-hover:text-copper-700 sm:text-4xl" style={{ fontStretch: '112%' }}>
                                {s.h1}
                            </h3>
                            <p className="max-w-md leading-relaxed text-muted">{s.lead}</p>
                        </Link>
                    </li>
                ))}
            </ul>
            <AnimatePresence>
                {img && (
                    <motion.div
                        aria-hidden
                        key={hover}
                        className="pointer-events-none absolute left-0 top-0 z-10 hidden h-56 w-80 overflow-hidden rounded-xl shadow-2xl lg:block"
                        style={{ x, y, translateX: '-110%', translateY: '-50%' }}
                        initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Image src={img.src} alt="" fill sizes="320px" className="object-cover" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
