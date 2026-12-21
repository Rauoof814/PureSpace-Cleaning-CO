'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/** Leans toward the pointer while hovered, then springs back. Pointer-only; keyboard and touch are unaffected. */
export function Magnetic({ children, strength = 0.28 }: { children: React.ReactNode; strength?: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
    const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
    return (
        <motion.span
            ref={ref}
            className="inline-flex"
            style={{ x, y }}
            onPointerMove={(e) => {
                if (e.pointerType !== 'mouse' || !ref.current) return;
                const r = ref.current.getBoundingClientRect();
                x.set((e.clientX - r.left - r.width / 2) * strength);
                y.set((e.clientY - r.top - r.height / 2) * strength);
            }}
            onPointerLeave={() => {
                x.set(0);
                y.set(0);
            }}
        >
            {children}
        </motion.span>
    );
}
