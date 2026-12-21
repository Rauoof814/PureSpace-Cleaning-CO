'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { FACILITIES, buildScope, scopeText } from '@/content/scope';
import { track } from '@/lib/track';

export const SCOPE_KEY = 'ps:scope';

export function ScopeBuilder() {
    const router = useRouter();
    const [facilityId, setFacilityId] = useState(FACILITIES[0].id);
    const facility = FACILITIES.find((f) => f.id === facilityId)!;
    const [freqId, setFreqId] = useState(facility.frequencies[facility.frequencies.length > 2 ? 2 : 0].id);
    const [areas, setAreas] = useState<string[]>(facility.defaults);
    const [removed, setRemoved] = useState<string[]>([]);

    const freq = facility.frequencies.find((f) => f.id === freqId) ?? facility.frequencies[0];
    const lines = useMemo(() => buildScope(facility, freq.id, areas), [facility, freq.id, areas]);
    const kept = lines.filter((l) => !removed.includes(l.area + l.task));
    const byArea = lines.reduce<Record<string, typeof lines>>((acc, l) => ((acc[l.area] ??= []).push(l), acc), {});

    function pickFacility(id: string) {
        const f = FACILITIES.find((x) => x.id === id)!;
        setFacilityId(id);
        setFreqId(f.frequencies[f.frequencies.length > 2 ? 2 : 0].id);
        setAreas(f.defaults);
        setRemoved([]);
    }

    function useInRequest() {
        sessionStorage.setItem(
            SCOPE_KEY,
            JSON.stringify({ text: scopeText(facility, freq.label, kept), facility: facility.facilityType, service: facility.serviceName, kind: facility.kind }),
        );
        track('scope_built', { facility: facility.id, frequency: freq.id, tasks: kept.length });
        router.push('/contact#request');
    }

    return (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <form className="space-y-7 no-print" onSubmit={(e) => e.preventDefault()} aria-label="Build a sample scope">
                <fieldset>
                    <legend className="field-label">1. Facility</legend>
                    <div className="mt-3 grid gap-2">
                        {FACILITIES.map((f) => (
                            <label key={f.id} className="flex cursor-pointer items-center gap-3 rounded-md border border-line bg-white px-3 py-2.5 has-[:checked]:border-pine-700 has-[:checked]:bg-pine-200/40">
                                <input type="radio" name="facility" value={f.id} checked={facilityId === f.id} onChange={() => pickFacility(f.id)} className="h-4 w-4 accent-pine-800" />
                                <span>{f.label}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset>
                    <legend className="field-label">2. Priority areas</legend>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {facility.areas.map((a) => (
                            <label key={a.id} className="flex cursor-pointer items-center gap-3 rounded-md border border-line bg-white px-3 py-2.5 has-[:checked]:border-pine-700">
                                <input
                                    type="checkbox"
                                    checked={areas.includes(a.id)}
                                    onChange={(e) => setAreas((cur) => (e.target.checked ? [...cur, a.id] : cur.filter((x) => x !== a.id)))}
                                    className="h-4 w-4 accent-pine-800"
                                />
                                <span>{a.label}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset>
                    <legend className="field-label">3. {facility.kind === 'project' ? 'Phases' : 'Frequency'}</legend>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {facility.frequencies.map((f) => (
                            <label key={f.id} className="flex cursor-pointer items-center gap-3 rounded-md border border-line bg-white px-3 py-2.5 has-[:checked]:border-pine-700">
                                <input type="radio" name="frequency" value={f.id} checked={freq.id === f.id} onChange={() => setFreqId(f.id)} className="h-4 w-4 accent-pine-800" />
                                <span>{f.label}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>
            </form>

            <section aria-labelledby="scope-title" className="rounded-lg border border-line bg-white p-5 sm:p-7">
                <p className="eyebrow">Sample scope, not a quote</p>
                <h3 id="scope-title" className="mt-2 text-xl">
                    {facility.label} · {freq.label}
                </h3>
                <p className="mt-1 text-sm text-muted" role="status">
                    {kept.length} tasks across {Object.keys(byArea).length} areas. Untick anything you don’t need.
                </p>

                {lines.length === 0 ? (
                    <p className="mt-6 text-muted">Choose at least one area to see sample tasks.</p>
                ) : (
                    <div className="mt-5 space-y-5">
                        {Object.entries(byArea).map(([area, items]) => (
                            <fieldset key={area}>
                                <legend className="text-sm font-semibold uppercase tracking-wide text-pine-700">{area}</legend>
                                <ul className="mt-2 divide-y divide-line border-y border-line">
                                    {items.map((l) => {
                                        const id = l.area + l.task;
                                        const on = !removed.includes(id);
                                        return (
                                            <li key={id} className={on ? '' : 'print:hidden'}>
                                                <label className="flex cursor-pointer items-start gap-3 py-2.5">
                                                    <input
                                                        type="checkbox"
                                                        checked={on}
                                                        onChange={() => setRemoved((cur) => (on ? [...cur, id] : cur.filter((x) => x !== id)))}
                                                        className="mt-1 h-4 w-4 accent-pine-800 no-print"
                                                    />
                                                    <span className={`flex-1 ${on ? '' : 'text-muted line-through'}`}>{l.task}</span>
                                                    <span className="shrink-0 text-right text-sm text-muted">{l.when}</span>
                                                </label>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </fieldset>
                        ))}
                    </div>
                )}

                <p className="mt-6 text-sm text-muted">
                    Price is written after a walkthrough, once we have seen the space. Full task list:{' '}
                    <Link href={`/services/${facility.service}`} className="link">
                        {facility.serviceName}
                    </Link>
                    .
                </p>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row no-print">
                    <button type="button" className="btn btn-primary" onClick={useInRequest} disabled={kept.length === 0}>
                        Use this in a bid request
                    </button>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                            track('scope_printed', { facility: facility.id });
                            document.body.dataset.print = 'scope';
                            window.addEventListener('afterprint', () => delete document.body.dataset.print, { once: true });
                            window.print();
                        }}
                    >
                        Print this scope
                    </button>
                </div>
            </section>
        </div>
    );
}
