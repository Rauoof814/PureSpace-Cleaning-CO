'use client';

import { useState } from 'react';
import { FACILITIES, whenFor } from '@/content/scope';

// Hero signature: a sample office floor plan. Rooms draw in on load; picking a room shows its sample tasks.
const office = FACILITIES[0];

type Room = { id: string; x: number; y: number; w: number; h: number; label: string; lx: number; ly: number };
const ROOMS: Room[] = [
    { id: 'restrooms', x: 20, y: 20, w: 150, h: 110, label: 'Restrooms', lx: 95, ly: 80 },
    { id: 'meeting', x: 20, y: 130, w: 150, h: 150, label: 'Conference', lx: 95, ly: 210 },
    { id: 'entry', x: 20, y: 280, w: 150, h: 100, label: 'Lobby', lx: 95, ly: 335 },
    { id: 'desks', x: 170, y: 20, w: 330, h: 240, label: 'Open office', lx: 335, ly: 236 },
    { id: 'kitchen', x: 330, y: 260, w: 170, h: 120, label: 'Break room', lx: 415, ly: 325 },
];
// Door handles, switches and buttons: the "high-touch points" area.
const TOUCH = [
    [170, 75],
    [170, 205],
    [170, 330],
    [330, 300],
    [250, 260],
    [140, 380],
];
const DESKS = Array.from({ length: 8 }, (_, i) => [200 + (i % 4) * 72, 50 + Math.floor(i / 4) * 80]);

export function FloorPlan() {
    const [freqId, setFreqId] = useState('nightly');
    const [roomId, setRoomId] = useState('desks');
    const freq = office.frequencies.find((f) => f.id === freqId) ?? office.frequencies[0];
    const area = office.areas.find((a) => a.id === roomId)!;
    const lines = area.tasks.map((t) => ({ task: t.task, when: whenFor(t.when, freq) })).filter((l) => l.when);

    const roomProps = (id: string, label: string) => ({
        role: 'button',
        tabIndex: 0,
        'aria-pressed': roomId === id,
        'aria-label': label,
        onClick: () => setRoomId(id),
        onMouseEnter: () => setRoomId(id),
        onFocus: () => setRoomId(id),
        onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setRoomId(id);
            }
        },
    });

    return (
        <div className="floorplan rounded-xl border border-paper/15 bg-pine-900/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-paper">Sample office plan</p>
                <fieldset className="flex flex-wrap gap-1" aria-label="Cleaning frequency">
                    {office.frequencies.map((f) => (
                        <label key={f.id} className="fp-chip">
                            <input type="radio" name="fp-freq" value={f.id} checked={freqId === f.id} onChange={() => setFreqId(f.id)} className="sr-only" />
                            {f.label}
                        </label>
                    ))}
                </fieldset>
            </div>

            <svg viewBox="0 0 520 400" className="mt-4 w-full" role="group" aria-label="Office floor plan. Choose a room to see its sample tasks.">
                <path className="fp-route" pathLength={1} d="M140 392 V345 H250 V300 H415 M250 300 V140 H420 M250 205 H150 M250 75 H150" />
                {ROOMS.map((r, i) => (
                    <g key={r.id} {...roomProps(r.id, r.label)} className="fp-room" data-active={roomId === r.id} style={{ ['--i' as string]: i }}>
                        <rect x={r.x} y={r.y} width={r.w} height={r.h} pathLength={1} />
                        <text x={r.lx} y={r.ly} textAnchor="middle">
                            {r.label}
                        </text>
                    </g>
                ))}
                <g aria-hidden className="fp-furniture">
                    {DESKS.map(([x, y], i) => (
                        <rect key={i} x={x} y={y} width="52" height="30" rx="3" />
                    ))}
                    <rect x="50" y="170" width="90" height="60" rx="30" />
                    <rect x="350" y="275" width="130" height="18" rx="3" />
                    <line x1="95" y1="20" x2="95" y2="80" />
                    <line x1="58" y1="20" x2="58" y2="50" />
                    <line x1="132" y1="20" x2="132" y2="50" />
                </g>
                <g {...roomProps('touch', 'High-touch points')} className="fp-touch" data-active={roomId === 'touch'}>
                    {TOUCH.map(([x, y], i) => (
                        <circle key={i} cx={x} cy={y} r="6" />
                    ))}
                </g>
            </svg>

            <div className="mt-4 border-t border-paper/15 pt-4" aria-live="polite">
                <p className="font-semibold text-paper">{ROOMS.find((r) => r.id === roomId)?.label ?? area.label}</p>
                <ul className="mt-2 space-y-1.5 text-[15px]">
                    {lines.map((l) => (
                        <li key={l.task} className="flex flex-wrap justify-between gap-x-4 text-paper/85">
                            <span>{l.task}</span>
                            <span className="text-copper-300">{l.when}</span>
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-xs text-paper/60">Sample tasks. Your scope is written after the walkthrough. Copper dots mark high-touch points.</p>
            </div>
        </div>
    );
}
