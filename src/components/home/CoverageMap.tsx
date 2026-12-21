'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

// Stylized diagram, not a survey map: cities sit in their true relative positions, joined like the highways between them.
const CITIES = [
    { name: 'Seattle', x: 228, y: 120, lx: -16, anchor: 'end' as const, link: 'I-5 north end' },
    { name: 'Bellevue', x: 418, y: 132, lx: 16, anchor: 'start' as const, link: 'Across Lake Washington on I-90 and SR 520' },
    { name: 'Auburn', x: 372, y: 362, lx: 16, anchor: 'start' as const, link: 'Valley floor on SR 167 and SR 18' },
    { name: 'Tacoma', x: 196, y: 430, lx: -16, anchor: 'end' as const, link: 'I-5 south end' },
];
const ROUTES = [
    'M228 120 C 240 220, 205 330, 196 430', // I-5
    'M228 120 C 300 112, 350 140, 418 132', // I-90 / 520
    'M418 132 C 420 220, 380 290, 372 362', // I-405 / SR 167
    'M372 362 C 320 400, 260 420, 196 430', // SR 18 / I-5
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function CoverageMap() {
    const [active, setActive] = useState('Seattle');
    const city = CITIES.find((c) => c.name === active)!;

    return (
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center">
            <motion.svg viewBox="0 0 600 520" className="w-full" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-15% 0px' }} role="group" aria-label="Service area diagram">
                {/* Water: Puget Sound to the west, Lake Washington between Seattle and Bellevue */}
                <path aria-hidden d="M0 0 H150 C 170 90, 130 160, 165 240 C 190 300, 120 360, 140 440 C 150 480, 110 500, 100 520 H0 Z" fill="rgba(169,189,179,.08)" />
                <path aria-hidden d="M318 40 C 340 80, 345 150, 330 215 C 322 240, 300 240, 302 205 C 306 150, 300 90, 318 40 Z" fill="rgba(169,189,179,.08)" />
                <g aria-hidden fill="none" stroke="rgba(250,247,242,.14)" strokeWidth="1">
                    {ROUTES.map((d) => (
                        <path key={d + 'b'} d={d} />
                    ))}
                </g>
                <g aria-hidden fill="none" stroke="#e0a27c" strokeWidth="2.5" strokeLinecap="round">
                    {ROUTES.map((d, i) => (
                        <motion.path
                            key={d}
                            d={d}
                            variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.4, ease: EASE, delay: 0.2 + i * 0.25 } } }}
                        />
                    ))}
                </g>
                {CITIES.map((c, i) => {
                    const on = c.name === active;
                    return (
                        <motion.g
                            key={c.name}
                            role="button"
                            tabIndex={0}
                            aria-pressed={on}
                            aria-label={c.name}
                            className="cursor-pointer outline-none [&:focus-visible_circle.ring]:stroke-paper"
                            onMouseEnter={() => setActive(c.name)}
                            onFocus={() => setActive(c.name)}
                            onClick={() => setActive(c.name)}
                            variants={{ hidden: { opacity: 0, scale: 0.4 }, show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE, delay: 0.5 + i * 0.25 } } }}
                            style={{ transformOrigin: `${c.x}px ${c.y}px` }}
                        >
                            <circle cx={c.x} cy={c.y} r="34" fill="transparent" />
                            {on && <circle cx={c.x} cy={c.y} r="10" className="map-pulse" fill="none" stroke="#e0a27c" strokeWidth="1.5" />}
                            <circle className="ring" cx={c.x} cy={c.y} r="11" fill="#06120e" stroke={on ? '#e0a27c' : 'rgba(250,247,242,.5)'} strokeWidth="2" />
                            <circle cx={c.x} cy={c.y} r="4.5" fill={on ? '#e0a27c' : '#faf7f2'} />
                            <text
                                x={c.x + c.lx}
                                y={c.y + 6}
                                textAnchor={c.anchor}
                                fill={on ? '#faf7f2' : 'rgba(250,247,242,.7)'}
                                style={{ fontSize: 22, fontWeight: 600, fontStretch: '115%' }}
                            >
                                {c.name}
                            </text>
                        </motion.g>
                    );
                })}
            </motion.svg>

            <div aria-live="polite" className="rounded-2xl border border-paper/10 bg-paper/[0.04] p-7 backdrop-blur lg:p-9">
                <p className="text-sm text-copper-300">{city.link}</p>
                <p className="mt-2 text-4xl font-semibold text-paper" style={{ fontStretch: '118%' }}>
                    {city.name}, WA
                </p>
                <p className="mt-4 leading-relaxed text-paper/75">
                    Walkthroughs, cleaning and inspections happen at your site. There is no walk-in office. Tell us about parking, loading and after-hours entry
                    for your building, and we’ll plan the crew around it.
                </p>
            </div>
        </div>
    );
}
