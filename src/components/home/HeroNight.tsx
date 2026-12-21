'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { animate, motion, useMotionTemplate, useScroll, useSpring, useTransform } from 'framer-motion';
import { SITE, AREA_LIST } from '@/lib/config';
import { TrackedLink } from '../TrackedLink';
import { SplitHeading } from '../motion/SplitHeading';
import { Magnetic } from '../motion/Magnetic';

const EASE = [0.16, 1, 0.3, 1] as const;

const FACTS = [
    { k: 'Walkthrough', v: `${SITE.booking.minutes} minutes, on site` },
    { k: 'Scope', v: 'Every task and frequency in writing' },
    { k: 'Schedule', v: 'After hours, by arrangement' },
];

/** Night tower with a "flashlight" that follows the pointer: the crew working floor by floor after hours. */
export function HeroNight() {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
    const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
    const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    const mx = useSpring(62, { stiffness: 60, damping: 20 });
    const my = useSpring(38, { stiffness: 60, damping: 20 });
    // No mouse (phones, tablets): let the light drift slowly across the floors instead.
    useEffect(() => {
        if (window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const a = animate(mx, [62, 28, 70, 62], { duration: 18, repeat: Infinity, ease: 'easeInOut' });
        const b = animate(my, [38, 55, 22, 38], { duration: 14, repeat: Infinity, ease: 'easeInOut' });
        return () => {
            a.stop();
            b.stop();
        };
    }, [mx, my]);
    const mask = useMotionTemplate`radial-gradient(circle 24vmax at ${mx}% ${my}%, black 0%, rgba(0,0,0,.7) 35%, transparent 70%)`;

    return (
        <section
            ref={ref}
            className="surface-night grain relative flex min-h-[calc(100svh-64px)] flex-col overflow-hidden lg:min-h-[calc(100svh-76px)]"
            onPointerMove={(e) => {
                if (e.pointerType !== 'mouse') return;
                const r = e.currentTarget.getBoundingClientRect();
                mx.set(((e.clientX - r.left) / r.width) * 100);
                my.set(((e.clientY - r.top) / r.height) * 100);
            }}
        >
            {/* Base photo, dimmed */}
            <motion.div aria-hidden className="absolute inset-0 -z-20" style={{ scale, y }}>
                <Image src="/images/night-tower.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-[0.34] saturate-[0.85]" />
            </motion.div>
            {/* The same photo at full brightness, revealed only inside the light */}
            <motion.div aria-hidden className="hero-light absolute inset-0 -z-10" style={{ scale, y, WebkitMaskImage: mask, maskImage: mask }}>
                <Image src="/images/night-tower.jpg" alt="" fill sizes="100vw" className="object-cover brightness-[1.35] saturate-[1.15]" />
            </motion.div>
            <div aria-hidden className="absolute inset-0 -z-30 bg-night" />
            <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-full bg-night/50 lg:w-3/5" />
            <div aria-hidden className="bg-blueprint absolute inset-0 -z-10 opacity-60" />

            <motion.div style={{ opacity: fade }} className="container flex flex-1 flex-col justify-center pb-12 pt-14 lg:pt-8">
                <p className="kicker kicker-light hero-in" style={{ animationDelay: '0.05s' }}>
                    {AREA_LIST}, Washington
                </p>
                <SplitHeading
                    as="h1"
                    onLoad
                    delay={0.1}
                    text="Commercial cleaning for Seattle-area offices and buildings."
                    className="mt-6 max-w-[17ch] text-[2.6rem] leading-[0.98] text-paper sm:text-6xl lg:text-[4.9rem] xl:text-[5.4rem]"
                />
                <p className="hero-in mt-8 max-w-xl text-lg leading-relaxed text-paper/80 sm:text-xl" style={{ animationDelay: '0.55s' }}>
                    Recurring janitorial and one-time projects for property managers, owners and facility teams. We walk your building first, then put every task,
                    frequency and price in writing.
                </p>
                <div className="hero-in mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: '0.7s' }}>
                    <Magnetic>
                        <TrackedLink event="walkthrough_click" href="/booking" className="btn btn-light btn-arrow w-full sm:w-auto">
                            Request a walkthrough
                        </TrackedLink>
                    </Magnetic>
                    <Magnetic>
                        <Link href="/contact" className="btn btn-ghost-light w-full sm:w-auto">
                            Send a bid request
                        </Link>
                    </Magnetic>
                    <p className="text-[15px] text-paper/70 sm:ml-4">
                        or call{' '}
                        <TrackedLink event="call_click" href={SITE.telHref} className="font-semibold text-paper underline decoration-copper-300 decoration-2">
                            {SITE.phone}
                        </TrackedLink>
                    </p>
                </div>
            </motion.div>

            <div className="relative border-t border-paper/10 bg-night/40 backdrop-blur-md">
                <dl className="container grid divide-paper/10 sm:grid-cols-3 sm:divide-x">
                    {FACTS.map((f, i) => (
                        <motion.div
                            key={f.k}
                            className="py-4 sm:px-6 sm:py-6 sm:first:pl-0"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, ease: EASE, delay: 0.9 + i * 0.1 }}
                        >
                            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-copper-300">{f.k}</dt>
                            <dd className="mt-1 text-[15px] text-paper sm:text-base">{f.v}</dd>
                        </motion.div>
                    ))}
                </dl>
            </div>
            <p className="sr-only">Photo: an office tower at night with lit floors. Illustrative, not a client site.</p>
        </section>
    );
}
