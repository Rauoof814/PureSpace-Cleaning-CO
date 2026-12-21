'use client';

import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

/** Heading whose words rise out of a mask, one after another. The full text stays in the DOM for search engines and screen readers. */
export function SplitHeading({ text, as = 'h2', id, className, delay = 0, onLoad = false }: { text: string; as?: 'h1' | 'h2' | 'h3'; id?: string; className?: string; delay?: number; onLoad?: boolean }) {
    const words = text.split(' ');
    if (onLoad) {
        // CSS-driven so it starts before hydration: the hero headline is the page's largest paint.
        const Plain = as;
        return (
            <Plain id={id} className={className} aria-label={text}>
                {words.map((w, i) => (
                    <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
                        <span className="word-rise inline-block" style={{ animationDelay: `${delay + i * 0.06}s` }}>
                            {w}
                        </span>
                        {i < words.length - 1 && '\u00a0'}
                    </span>
                ))}
            </Plain>
        );
    }
    const Tag = motion[as];
    const trigger = { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };
    return (
        <Tag id={id} className={className} initial="hidden" {...trigger} transition={{ staggerChildren: 0.06, delayChildren: delay }} aria-label={text}>
            {words.map((w, i) => (
                <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
                    <motion.span className="inline-block" variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 1, ease: EASE } } }}>
                        {w}
                    </motion.span>
                    {i < words.length - 1 && '\u00a0'}
                </span>
            ))}
        </Tag>
    );
}
