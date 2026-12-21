'use client';

import { useEffect, useRef, useState } from 'react';
import { FACILITY_TYPES, SERVICE_OPTIONS, leadSchema, fieldErrors, type LeadInput } from '@/lib/lead';
import { SERVICES } from '@/content/services';
import { SITE, HOURS_TEXT } from '@/lib/config';
import { track } from '@/lib/track';
import { SCOPE_KEY } from './ScopeBuilder';

type Values = Omit<LeadInput, 'requestId'>;

const EMPTY: Values = {
    kind: '' as Values['kind'],
    name: '',
    company: '',
    contactMethod: 'email',
    email: '',
    phone: '',
    location: '',
    facility: '' as Values['facility'],
    service: '',
    size: '',
    schedule: '',
    start: '',
    deadline: '',
    constraints: '',
    scope: '',
    website: '',
};

const LABELS: Record<string, string> = {
    kind: 'Type of request',
    name: 'Your name',
    contactMethod: 'Preferred contact method',
    email: 'Email',
    phone: 'Phone',
    location: 'City or ZIP code',
    facility: 'Facility type',
    service: 'Service',
};

const newId = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

export function LeadForm() {
    const [v, setV] = useState<Values>(EMPTY);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
    const [serverError, setServerError] = useState('');
    const requestId = useRef(newId());
    const started = useRef(false);
    const summaryRef = useRef<HTMLDivElement>(null);
    const doneRef = useRef<HTMLHeadingElement>(null);

    // Prefill from the scope builder or from a service page link (?service=slug). Never put form content in the URL.
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const svc = SERVICES.find((s) => s.slug === params.get('service'));
        const saved = sessionStorage.getItem(SCOPE_KEY);
        const scope = saved ? (JSON.parse(saved) as { text: string; facility: string; service: string; kind: Values['kind'] }) : null;
        setV((cur) => ({
            ...cur,
            ...(svc ? { service: svc.name, kind: svc.kind } : {}),
            ...(scope ? { scope: scope.text, facility: scope.facility as Values['facility'], service: scope.service, kind: scope.kind } : {}),
        }));
    }, []);

    useEffect(() => {
        if (status === 'sent') doneRef.current?.focus();
    }, [status]);

    const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (!started.current) {
            started.current = true;
            track('quote_start');
        }
        setV((cur) => ({ ...cur, [k]: e.target.value }));
    };

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        if (status === 'sending') return;
        setServerError('');
        const parsed = leadSchema.safeParse({ ...v, requestId: requestId.current });
        if (!parsed.success) {
            const errs = fieldErrors(parsed.error);
            setErrors(errs);
            track('quote_error', { fields: Object.keys(errs).join(',') });
            requestAnimationFrame(() => summaryRef.current?.focus());
            return;
        }
        setErrors({});
        setStatus('sending');
        try {
            const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(parsed.data) });
            const data = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string>; error?: string };
            if (res.ok && data.ok) {
                setStatus('sent');
                sessionStorage.removeItem(SCOPE_KEY);
                track('quote_sent', { kind: parsed.data.kind, service: parsed.data.service });
                return;
            }
            if (data.errors) setErrors(data.errors);
            throw new Error(data.error || 'Please check the highlighted fields.');
        } catch (err) {
            setStatus('failed');
            setServerError(err instanceof Error && err.message !== 'Failed to fetch' ? err.message : 'We could not reach the server. Nothing was sent.');
            track('quote_error', { fields: 'server' });
            requestAnimationFrame(() => summaryRef.current?.focus());
        }
    }

    if (status === 'sent') {
        return (
            <div className="rounded-lg border border-pine-700 bg-white p-6 sm:p-8">
                <h2 ref={doneRef} tabIndex={-1} className="text-2xl focus:outline-none">
                    Request received. Thank you, {v.name.split(' ')[0]}.
                </h2>
                <p className="mt-3 text-muted">
                    It reached our inbox. We reply by {v.contactMethod === 'phone' ? 'phone' : 'email'} during office hours ({HOURS_TEXT}) to set up a
                    walkthrough or ask follow-up questions. A proposal comes after we have seen the space.
                </p>
                <p className="mt-3 text-muted">
                    Need us sooner? Call{' '}
                    <a href={SITE.telHref} className="link">
                        {SITE.phone}
                    </a>
                    .
                </p>
            </div>
        );
    }

    const errorList = Object.entries(errors);
    const err = (k: string) => errors[k];
    const aria = (k: string) => ({ 'aria-invalid': err(k) ? true : undefined, 'aria-describedby': err(k) ? `${k}-error` : undefined });
    const Err = ({ k }: { k: string }) => (err(k) ? <p id={`${k}-error`} className="field-error">{err(k)}</p> : null);

    return (
        <form onSubmit={submit} noValidate className="space-y-6" aria-describedby="form-privacy">
            <div ref={summaryRef} tabIndex={-1} className="focus:outline-none" aria-live="assertive">
                {(errorList.length > 0 || serverError) && (
                    <div className="rounded-md border-2 border-[#a3261b] bg-white p-4">
                        <p className="font-semibold text-[#a3261b]">{serverError || 'Please fix the following:'}</p>
                        {errorList.length > 0 && (
                            <ul className="mt-2 list-disc pl-5 text-[15px]">
                                {errorList.map(([k, msg]) => (
                                    <li key={k}>
                                        <a href={`#f-${k}`} className="link">
                                            {LABELS[k] ?? k}: {msg}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {serverError && (
                            <p className="mt-2 text-[15px]">
                                Your answers are still here. You can try again, call <a href={SITE.telHref} className="link">{SITE.phone}</a> or email{' '}
                                <a href={`mailto:${SITE.email}`} className="link">{SITE.email}</a>.
                            </p>
                        )}
                    </div>
                )}
            </div>

            <fieldset>
                <legend className="field-label">What do you need? <span className="font-normal text-muted">(required)</span></legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-3" id="f-kind">
                    {[
                        ['recurring', 'Recurring cleaning'],
                        ['project', 'One-time project'],
                        ['unsure', 'Not sure yet'],
                    ].map(([val, label]) => (
                        <label key={val} className="flex cursor-pointer items-center gap-3 rounded-md border border-line bg-white px-3 py-3 has-[:checked]:border-pine-700">
                            <input type="radio" name="kind" value={val} checked={v.kind === val} onChange={set('kind')} className="h-4 w-4 accent-pine-800" {...aria('kind')} />
                            {label}
                        </label>
                    ))}
                </div>
                <Err k="kind" />
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="f-name" className="field-label">Your name <span className="font-normal text-muted">(required)</span></label>
                    <input id="f-name" className="field" autoComplete="name" value={v.name} onChange={set('name')} {...aria('name')} />
                    <Err k="name" />
                </div>
                <div>
                    <label htmlFor="f-company" className="field-label">Company <span className="font-normal text-muted">(if applicable)</span></label>
                    <input id="f-company" className="field" autoComplete="organization" value={v.company} onChange={set('company')} />
                </div>
            </div>

            <fieldset>
                <legend className="field-label">How should we reach you? <span className="font-normal text-muted">(required)</span></legend>
                <div className="mt-2 flex gap-6" id="f-contactMethod">
                    {(['email', 'phone'] as const).map((m) => (
                        <label key={m} className="flex cursor-pointer items-center gap-2">
                            <input type="radio" name="contactMethod" value={m} checked={v.contactMethod === m} onChange={set('contactMethod')} className="h-4 w-4 accent-pine-800" />
                            {m === 'email' ? 'Email' : 'Phone'}
                        </label>
                    ))}
                </div>
                <div className="mt-3 max-w-md">
                    {v.contactMethod === 'email' ? (
                        <>
                            <label htmlFor="f-email" className="field-label">Email <span className="font-normal text-muted">(required)</span></label>
                            <input id="f-email" type="email" inputMode="email" autoComplete="email" className="field" value={v.email} onChange={set('email')} {...aria('email')} />
                            <Err k="email" />
                        </>
                    ) : (
                        <>
                            <label htmlFor="f-phone" className="field-label">Phone <span className="font-normal text-muted">(required)</span></label>
                            <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" className="field" value={v.phone} onChange={set('phone')} {...aria('phone')} />
                            <Err k="phone" />
                        </>
                    )}
                </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-3">
                <div>
                    <label htmlFor="f-location" className="field-label">City or ZIP code <span className="font-normal text-muted">(required)</span></label>
                    <input id="f-location" className="field" autoComplete="postal-code" value={v.location} onChange={set('location')} {...aria('location')} />
                    <Err k="location" />
                </div>
                <div>
                    <label htmlFor="f-facility" className="field-label">Facility type <span className="font-normal text-muted">(required)</span></label>
                    <select id="f-facility" className="field" value={v.facility} onChange={set('facility')} {...aria('facility')}>
                        <option value="">Choose…</option>
                        {FACILITY_TYPES.map((f) => <option key={f}>{f}</option>)}
                    </select>
                    <Err k="facility" />
                </div>
                <div>
                    <label htmlFor="f-service" className="field-label">Service <span className="font-normal text-muted">(required)</span></label>
                    <select id="f-service" className="field" value={v.service} onChange={set('service')} {...aria('service')}>
                        <option value="">Choose…</option>
                        {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <Err k="service" />
                </div>
            </div>

            <details className="rounded-md border border-line bg-white p-4" open={Boolean(v.scope)}>
                <summary className="cursor-pointer font-semibold">More detail (optional, helps us prepare)</summary>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                    <div>
                        <label htmlFor="f-size" className="field-label">Approximate size or areas</label>
                        <input id="f-size" className="field" placeholder="e.g. 6,000 sq ft, 2 floors" value={v.size} onChange={set('size')} />
                    </div>
                    <div>
                        <label htmlFor="f-schedule" className="field-label">Schedule or frequency</label>
                        <input id="f-schedule" className="field" placeholder="e.g. 3 nights a week after 6 PM" value={v.schedule} onChange={set('schedule')} />
                    </div>
                    <div>
                        <label htmlFor="f-start" className="field-label">Desired start</label>
                        <input id="f-start" className="field" placeholder="e.g. early March" value={v.start} onChange={set('start')} />
                    </div>
                    <div>
                        <label htmlFor="f-deadline" className="field-label">Bid deadline, if any</label>
                        <input id="f-deadline" className="field" value={v.deadline} onChange={set('deadline')} />
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="f-constraints" className="field-label">Access, timing or other constraints</label>
                        <textarea id="f-constraints" rows={3} className="field" value={v.constraints} onChange={set('constraints')} />
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="f-scope" className="field-label">Scope notes</label>
                        <p id="f-scope-hint" className="field-hint">If you built a sample scope, it appears here. Edit it freely.</p>
                        <textarea id="f-scope" rows={8} className="field font-mono text-sm" aria-describedby="f-scope-hint" value={v.scope} onChange={set('scope')} />
                    </div>
                </div>
            </details>

            {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="f-website">Website</label>
                <input id="f-website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} />
            </div>

            <p id="form-privacy" className="text-sm text-muted">
                Please don’t include door or alarm codes, patient information or confidential documents. We share those details in person after the walkthrough.
            </p>

            <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'sending'} aria-disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send bid request'}
            </button>
        </form>
    );
}
