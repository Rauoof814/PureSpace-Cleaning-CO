'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { SECTORS } from '@/content/sectors';

function Card({ s, i }: { s: (typeof SECTORS)[number]; i: number }) {
    return (
        <Link
            href={s.href}
            className="group relative flex h-full w-[78vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-pine-900 text-paper no-underline ring-1 ring-paper/10 sm:w-[46vw] lg:w-[34vw] xl:w-[30vw]"
        >
            <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:flex-1">
                <Image src={s.img} alt={s.alt} fill sizes="(min-width: 1024px) 34vw, 80vw" className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.06]" />
                <div aria-hidden className="absolute inset-0 bg-night/20 transition-colors duration-700 group-hover:bg-night/0" />
                <span aria-hidden className="absolute left-5 top-5 rounded-full bg-night/60 px-3 py-1 text-xs font-medium text-paper backdrop-blur">
                    {String(i + 1).padStart(2, '0')} / {String(SECTORS.length).padStart(2, '0')}
                </span>
            </div>
            <div className="relative p-6 lg:p-7">
                <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-copper-300 transition-transform duration-700 ease-expo group-hover:scale-x-100" />
                <h3 className="text-2xl text-paper" style={{ fontStretch: '115%' }}>
                    {s.name}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-paper/70">{s.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-copper-300">
                    See the scope
                    <span aria-hidden className="transition-transform duration-500 ease-expo group-hover:translate-x-1.5">→</span>
                </span>
            </div>
        </Link>
    );
}

/** Pinned on large screens: scrolling down slides the row of sectors sideways. Swipeable row elsewhere. */
export function SectorRail({ heading }: { heading: React.ReactNode }) {
    const wrap = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const [dist, setDist] = useState(0);
    const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] });
    const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -dist]), { stiffness: 120, damping: 30, mass: 0.4 });
    const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

    useLayoutEffect(() => {
        const measure = () => setDist(track.current ? Math.max(0, track.current.scrollWidth - window.innerWidth + 48) : 0);
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, []);

    return (
        <>
            {/* Large screens: pinned horizontal scroll */}
            <div ref={wrap} className="relative hidden lg:block" style={{ height: `calc(100vh + ${dist}px)` }}>
                <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-14">
                    <div className="container flex items-end justify-between gap-10">
                        {heading}
                        <div className="mb-2 h-px w-48 shrink-0 bg-paper/15">
                            <motion.div className="h-px origin-left bg-copper-300" style={{ scaleX: bar }} />
                        </div>
                    </div>
                    <motion.div ref={track} style={{ x }} className="mt-12 flex h-[58vh] gap-6 pl-[max(2rem,calc((100vw-1240px)/2+2rem))]">
                        {SECTORS.map((s, i) => (
                            <Card key={s.name} s={s} i={i} />
                        ))}
                    </motion.div>
                </div>
            </div>
            {/* Small screens: swipe */}
            <div className="py-16 lg:hidden">
                <div className="container">{heading}</div>
                <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:px-8 [scrollbar-width:none]">
                    {SECTORS.map((s, i) => (
                        <Card key={s.name} s={s} i={i} />
                    ))}
                </div>
            </div>
        </>
    );
}
