'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/** Moves its content slower than the page while the frame scrolls past, inside a clipped frame. */
export function Parallax({ children, className, amount = 12 }: { children: React.ReactNode; className?: string; amount?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
    return (
        <div ref={ref} className={`relative overflow-hidden ${className ?? ''}`}>
            <motion.div style={{ y }} className="absolute inset-[-14%_0]">
                {children}
            </motion.div>
        </div>
    );
}

/** A photo frame that wipes open from the bottom the first time it is seen. */
export function ImageWipe({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <motion.div
            className={`relative overflow-hidden ${className ?? ''}`}
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        >
            {children}
        </motion.div>
    );
}
