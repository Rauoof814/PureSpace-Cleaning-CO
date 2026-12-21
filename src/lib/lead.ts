import { z } from 'zod';
import { SERVICES } from '@/content/services';

// Shared by the request form (client) and /api/lead (server) so both validate the same rules.

export const FACILITY_TYPES = [
    'Office',
    'Multi-tenant commercial building',
    'Apartment community or HOA',
    'Medical or dental office (non-clinical areas)',
    'Construction or tenant improvement site',
    'Short-term rental',
    'Retail or other',
    'Unsure',
] as const;

export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.name), 'Unsure'] as const;

const text = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters.`);
const optional = (max: number) => text(max).optional().default('');

export const leadSchema = z
    .object({
        kind: z.enum(['recurring', 'project', 'unsure'], { errorMap: () => ({ message: 'Choose recurring, one-time, or unsure.' }) }),
        name: text(80).min(2, 'Enter your name.'),
        company: optional(120),
        contactMethod: z.enum(['email', 'phone'], { errorMap: () => ({ message: 'Choose how we should reach you.' }) }),
        email: optional(160),
        phone: optional(40),
        location: text(80).min(2, 'Enter a city or ZIP code.'),
        facility: z.enum(FACILITY_TYPES, { errorMap: () => ({ message: 'Choose a facility type, or Unsure.' }) }),
        service: z.string().refine((v) => (SERVICE_OPTIONS as readonly string[]).includes(v), 'Choose a service, or Unsure.'),
        size: optional(120),
        schedule: optional(200),
        start: optional(60),
        deadline: optional(60),
        constraints: optional(1000),
        scope: optional(3000),
        // Anti-abuse fields: a honeypot real people never see, and a client-made id for duplicate detection.
        website: optional(200),
        requestId: text(64).min(8),
    })
    .superRefine((v, ctx) => {
        if (v.contactMethod === 'email' && !z.string().email().safeParse(v.email).success) {
            ctx.addIssue({ code: 'custom', path: ['email'], message: 'Enter an email address like name@company.com.' });
        }
        if (v.contactMethod === 'phone' && v.phone.replace(/\D/g, '').length < 10) {
            ctx.addIssue({ code: 'custom', path: ['phone'], message: 'Enter a 10-digit phone number.' });
        }
    });

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
    const out: Record<string, string> = {};
    for (const issue of error.issues) {
        const key = String(issue.path[0] ?? 'form');
        out[key] ??= issue.message;
    }
    return out;
}

/** Plain-text summary for the owner's notification email. */
export function leadSummary(l: Lead): string {
    const kind = l.kind === 'recurring' ? 'Recurring service' : l.kind === 'project' ? 'One-time project' : 'Unsure';
    return [
        `Request type: ${kind}`,
        `Name: ${l.name}`,
        l.company && `Company: ${l.company}`,
        `Preferred contact: ${l.contactMethod === 'email' ? `Email ${l.email}` : `Phone ${l.phone}`}`,
        `City/ZIP: ${l.location}`,
        `Facility: ${l.facility}`,
        `Service: ${l.service}`,
        l.size && `Size/areas: ${l.size}`,
        l.schedule && `Schedule/frequency: ${l.schedule}`,
        l.start && `Desired start: ${l.start}`,
        l.deadline && `Bid deadline: ${l.deadline}`,
        l.constraints && `Access/constraints: ${l.constraints}`,
        l.scope && `Scope notes:\n${l.scope}`,
    ]
        .filter(Boolean)
        .join('\n');
}
