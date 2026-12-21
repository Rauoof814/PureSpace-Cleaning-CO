'use client';

import { useId, useState } from 'react';
import { motion } from 'framer-motion';

export type QA = { q: string; a: string };

const EASE = [0.16, 1, 0.3, 1] as const;

export function Faq({ items }: { items: QA[] }) {
    const [open, setOpen] = useState<number | null>(0);
    const base = useId();
    return (
        <ul className="divide-y divide-line border-y border-line">
            {items.map((it, i) => {
                const on = open === i;
                return (
                    <li key={it.q}>
                        <h3>
                            <button
                                type="button"
                                id={`${base}-q${i}`}
                                aria-expanded={on}
                                aria-controls={`${base}-a${i}`}
                                onClick={() => setOpen(on ? null : i)}
                                className="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-ink sm:text-xl"
                            >
                                <span className="transition-colors duration-300 group-hover:text-copper-700">{it.q}</span>
                                <span aria-hidden className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-colors duration-500 group-hover:border-copper-500">
                                    <span className="absolute h-[2px] w-3.5 bg-current" />
                                    <motion.span className="absolute h-3.5 w-[2px] bg-current" animate={{ scaleY: on ? 0 : 1 }} transition={{ duration: 0.4, ease: EASE }} />
                                </span>
                            </button>
                        </h3>
                        {/* Answers stay in the HTML (crawlable); closed ones are collapsed and inert. */}
                        <motion.div
                            id={`${base}-a${i}`}
                            role="region"
                            aria-labelledby={`${base}-q${i}`}
                            initial={false}
                            animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className="overflow-hidden"
                            inert={!on}
                        >
                            <p className="max-w-3xl pb-7 text-[17px] leading-relaxed text-muted">{it.a}</p>
                        </motion.div>
                    </li>
                );
            })}
        </ul>
    );
}
