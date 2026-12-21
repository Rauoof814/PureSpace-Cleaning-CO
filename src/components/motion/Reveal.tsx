'use client';

import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

/** Rises into place the first time it scrolls into view. */
export function Reveal({ children, delay = 0, y = 36, className, as = 'div' }: { children: React.ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'li' | 'section' }) {
    const M = motion[as];
    return (
        <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 0.9, ease: EASE, delay }}>
            {children}
        </M>
    );
}

/** Children rise one after another. Each direct child should be a RevealItem. */
export function Stagger({ children, className, as = 'div', gap = 0.08 }: { children: React.ReactNode; className?: string; as?: 'div' | 'ul' | 'ol'; gap?: number }) {
    const M = motion[as];
    return (
        <M className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ staggerChildren: gap }}>
            {children}
        </M>
    );
}

export function RevealItem({ children, className, as = 'div' }: { children: React.ReactNode; className?: string; as?: 'div' | 'li' }) {
    const M = motion[as];
    return (
        <M className={className} variants={{ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}>
            {children}
        </M>
    );
}
