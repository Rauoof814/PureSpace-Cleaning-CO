'use client';

import { useEffect, useRef, useState } from 'react';

// A thin floor-plan route that links the four process steps. Drawn once when it scrolls into view.
export function PlanLine({ steps }: { steps: { title: string; text: string }[] }) {
    const ref = useRef<HTMLOListElement>(null);
    const [drawn, setDrawn] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || !('IntersectionObserver' in window)) return setDrawn(true);
        const io = new IntersectionObserver(([e]) => e.isIntersecting && (setDrawn(true), io.disconnect()), { threshold: 0.3 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div className="relative">
            {/* Desktop: route runs left to right through each "room"; mobile: straight down the left edge. */}
            <svg aria-hidden className={`plan-line pointer-events-none absolute inset-x-0 top-[22px] hidden h-6 w-full lg:block ${drawn ? 'is-drawn' : ''}`} viewBox="0 0 1000 24" preserveAspectRatio="none">
                <path pathLength={1} d="M10 8 H232 V20 H252 V8 H487 V20 H507 V8 H742 V20 H762 V8 H995" fill="none" stroke="#b0643a" strokeWidth="1.5" />
            </svg>
            <svg aria-hidden className={`plan-line pointer-events-none absolute left-[11px] top-3 h-[calc(100%-3rem)] w-4 lg:hidden ${drawn ? 'is-drawn' : ''}`} viewBox="0 0 10 100" preserveAspectRatio="none">
                <path pathLength={1} d="M5 0 V100" fill="none" stroke="#b0643a" strokeWidth="1" />
            </svg>
            <ol ref={ref} className="relative grid gap-8 lg:grid-cols-4 lg:gap-6">
                {steps.map((s, i) => (
                    <li key={s.title} className="relative pl-10 lg:pl-0 lg:pt-14">
                        <span className="absolute left-0 flex h-6 w-6 items-center justify-center rounded-full border border-copper-500 bg-paper text-xs font-semibold text-copper-700 lg:static lg:mb-3 lg:-mt-[38px]">
                            {i + 1}
                        </span>
                        <h3 className="text-lg">{s.title}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
                    </li>
                ))}
            </ol>
        </div>
    );
}
