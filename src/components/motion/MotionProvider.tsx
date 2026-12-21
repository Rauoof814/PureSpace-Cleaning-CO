'use client';

import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';

// Smooth, inertial scrolling plus one switch that honors the visitor's reduced-motion setting everywhere.
export function MotionProvider({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const lenis = new Lenis({ autoRaf: true, anchors: { offset: -88 }, lerp: 0.11 });
        return () => lenis.destroy();
    }, []);
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
