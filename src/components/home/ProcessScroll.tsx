'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

type Step = { title: string; text: string };

const EASE = [0.16, 1, 0.3, 1] as const;

/** Heading stays pinned while the four steps scroll past; a copper line fills with progress. */
export function ProcessScroll({ steps, heading }: { steps: Step[]; heading: React.ReactNode }) {
    const ref = useRef<HTMLOListElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
    const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

    return (
        <div className="container grid gap-12 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:py-36">
            <div className="lg:sticky lg:top-32 lg:self-start">{heading}</div>
            <ol ref={ref} className="relative">
                <span aria-hidden className="absolute bottom-0 left-[27px] top-0 w-px bg-ink/10" />
                <motion.span aria-hidden className="absolute bottom-0 left-[27px] top-0 w-px origin-top bg-copper-500" style={{ scaleY: fill }} />
                {steps.map((s, i) => (
                    <li key={s.title} className="relative grid grid-cols-[56px_minmax(0,1fr)] gap-6 pb-16 last:pb-0 lg:pb-24">
                        <motion.span
                            className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-copper-500 text-lg font-semibold"
                            initial={{ backgroundColor: '#f6f6f3', color: '#8f4d28' }}
                            whileInView={{ backgroundColor: '#8f4d28', color: '#f6f6f3' }}
                            viewport={{ margin: '-40% 0px -50% 0px' }}
                            transition={{ duration: 0.5, ease: EASE }}
                        >
                            {i + 1}
                        </motion.span>
                        <div className="pt-2">
                            <h3 className="text-2xl sm:text-3xl" style={{ fontStretch: '112%' }}>
                                {s.title}
                            </h3>
                            <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted">{s.text}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    );
}
