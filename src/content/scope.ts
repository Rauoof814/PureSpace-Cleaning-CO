// Sample-scope data for the scope builder. Illustrative tasks only: the real scope is written after a walkthrough.

export type When = 'visit' | 'weekly' | 'monthly' | 'quarterly' | 'rough' | 'final' | 'touchup' | 'turn' | 'deep';

export type Frequency = { id: string; label: string; visitLabel: string; phases?: When[]; weeklyIsVisit?: boolean };

export type Facility = {
    id: string;
    label: string;
    service: string; // service slug to link to
    serviceName: string; // must match a SERVICES name (used to preselect the form)
    facilityType: string; // must match FACILITY_TYPES
    kind: 'recurring' | 'project';
    frequencies: Frequency[];
    areas: { id: string; label: string; tasks: { task: string; when: When }[] }[];
    defaults: string[];
};

export const FACILITIES: Facility[] = [
    {
        id: 'office',
        label: 'Office',
        service: 'commercial-janitorial',
        serviceName: 'Office & building janitorial',
        facilityType: 'Office',
        kind: 'recurring',
        frequencies: [
            { id: 'weekly', label: 'Once a week', visitLabel: 'Each weekly visit', weeklyIsVisit: true },
            { id: '3x', label: '3 nights a week', visitLabel: 'Each visit (3 nights a week)' },
            { id: 'nightly', label: 'Nightly, Mon–Fri', visitLabel: 'Each night, Mon–Fri' },
            { id: 'porter', label: 'Nightly + day porter', visitLabel: 'Each night, plus daytime porter checks' },
        ],
        areas: [
            { id: 'entry', label: 'Entry and lobby', tasks: [{ task: 'Spot-clean entry glass', when: 'visit' }, { task: 'Vacuum mats, mop hard floors', when: 'visit' }, { task: 'Dust ledges and signage', when: 'monthly' }] },
            { id: 'restrooms', label: 'Restrooms', tasks: [{ task: 'Clean and disinfect fixtures', when: 'visit' }, { task: 'Refill paper and soap', when: 'visit' }, { task: 'Detail partitions and wall tile', when: 'monthly' }] },
            { id: 'desks', label: 'Workstations', tasks: [{ task: 'Empty trash and recycling', when: 'visit' }, { task: 'Wipe cleared desk surfaces', when: 'weekly' }, { task: 'Vacuum all carpet edge to edge', when: 'weekly' }] },
            { id: 'kitchen', label: 'Break room', tasks: [{ task: 'Wipe counters, sink and tables', when: 'visit' }, { task: 'Clean microwave interior', when: 'weekly' }, { task: 'Refrigerator clean-out', when: 'monthly' }] },
            { id: 'meeting', label: 'Conference rooms', tasks: [{ task: 'Wipe tables and whiteboard trays', when: 'visit' }, { task: 'Reset chairs', when: 'visit' }] },
            { id: 'touch', label: 'High-touch points', tasks: [{ task: 'Handles, switches, elevator buttons', when: 'visit' }, { task: 'High dusting and vents', when: 'quarterly' }] },
        ],
        defaults: ['restrooms', 'desks', 'kitchen'],
    },
    {
        id: 'property',
        label: 'Apartment or HOA common areas',
        service: 'property-common-areas',
        serviceName: 'Apartment & HOA common areas',
        facilityType: 'Apartment community or HOA',
        kind: 'recurring',
        frequencies: [
            { id: 'weekly', label: 'Once a week', visitLabel: 'Each weekly visit', weeklyIsVisit: true },
            { id: '3x', label: '3 days a week', visitLabel: 'Each visit (3 days a week)' },
            { id: 'daily', label: 'Daily', visitLabel: 'Each day' },
        ],
        areas: [
            { id: 'lobby', label: 'Lobby and entries', tasks: [{ task: 'Entry glass and door hardware', when: 'visit' }, { task: 'Mats and floors', when: 'visit' }, { task: 'Litter pick-up at entrance', when: 'visit' }] },
            { id: 'elevators', label: 'Elevators', tasks: [{ task: 'Buttons and panels', when: 'visit' }, { task: 'Door tracks', when: 'weekly' }] },
            { id: 'halls', label: 'Corridors and stairs', tasks: [{ task: 'Vacuum or sweep and mop', when: 'weekly' }, { task: 'Handrails', when: 'weekly' }, { task: 'Spot-clean walls and doors', when: 'monthly' }] },
            { id: 'mail', label: 'Mail and package room', tasks: [{ task: 'Remove packaging debris', when: 'visit' }, { task: 'Wipe counters and lockers', when: 'weekly' }] },
            { id: 'amenity', label: 'Amenity and fitness rooms', tasks: [{ task: 'Wipe equipment touch surfaces', when: 'visit' }, { task: 'Kitchenette and restroom', when: 'visit' }] },
            { id: 'trash', label: 'Trash and laundry rooms', tasks: [{ task: 'Sweep and mop floors', when: 'weekly' }, { task: 'Wipe machine exteriors', when: 'weekly' }] },
        ],
        defaults: ['lobby', 'elevators', 'halls'],
    },
    {
        id: 'medical',
        label: 'Medical or dental office (non-clinical)',
        service: 'medical-facility-cleaning',
        serviceName: 'Medical & dental offices (non-clinical)',
        facilityType: 'Medical or dental office (non-clinical areas)',
        kind: 'recurring',
        frequencies: [
            { id: '3x', label: '3 nights a week', visitLabel: 'Each visit (3 nights a week)' },
            { id: 'nightly', label: 'Nightly, Mon–Fri', visitLabel: 'Each night after the last patient' },
        ],
        areas: [
            { id: 'reception', label: 'Reception and waiting', tasks: [{ task: 'Chairs, counters and check-in surfaces', when: 'visit' }, { task: 'Floors vacuumed and mopped', when: 'visit' }] },
            { id: 'restrooms', label: 'Restrooms', tasks: [{ task: 'Clean and disinfect fixtures', when: 'visit' }, { task: 'Refill paper and soap', when: 'visit' }] },
            { id: 'staff', label: 'Staff offices and break room', tasks: [{ task: 'Trash and cleared surfaces', when: 'visit' }, { task: 'Break room counters and sink', when: 'visit' }] },
            { id: 'treatment', label: 'Treatment-room floors (written approval)', tasks: [{ task: 'Floors and ordinary trash only', when: 'visit' }, { task: 'Clinical surfaces stay with your staff', when: 'visit' }] },
        ],
        defaults: ['reception', 'restrooms', 'staff'],
    },
    {
        id: 'construction',
        label: 'Construction or tenant improvement',
        service: 'construction-cleanup',
        serviceName: 'Post-construction & TI cleaning',
        facilityType: 'Construction or tenant improvement site',
        kind: 'project',
        frequencies: [
            { id: 'final', label: 'Final clean only', visitLabel: 'Final clean', phases: ['final'] },
            { id: 'rf', label: 'Rough + final', visitLabel: 'Rough and final', phases: ['rough', 'final'] },
            { id: 'rft', label: 'Rough + final + touch-up', visitLabel: 'All phases', phases: ['rough', 'final', 'touchup'] },
        ],
        areas: [
            { id: 'dust', label: 'Dust', tasks: [{ task: 'Bulk dust and debris from floors', when: 'rough' }, { task: 'Ledges, sills, frames and millwork', when: 'final' }, { task: 'Re-dust after punch work', when: 'touchup' }] },
            { id: 'glass', label: 'Glass and labels', tasks: [{ task: 'Labels, stickers and film removed', when: 'final' }, { task: 'Interior glass cleaned', when: 'final' }] },
            { id: 'fixtures', label: 'Fixtures and cabinetry', tasks: [{ task: 'Restrooms and sinks', when: 'final' }, { task: 'Cabinets inside and out', when: 'final' }] },
            { id: 'floors', label: 'Floors', tasks: [{ task: 'Sweep and HEPA vacuum', when: 'rough' }, { task: 'Damp-mop hard floors', when: 'final' }, { task: 'Final pass before owner walk', when: 'touchup' }] },
        ],
        defaults: ['dust', 'glass', 'floors'],
    },
    {
        id: 'str',
        label: 'Short-term rental',
        service: 'airbnb-str-turnovers',
        serviceName: 'Short-term rental turnovers',
        facilityType: 'Short-term rental',
        kind: 'recurring',
        frequencies: [
            { id: 'turn', label: 'Every turnover', visitLabel: 'Every turnover' },
            { id: 'turn-deep', label: 'Every turnover + monthly deep clean', visitLabel: 'Every turnover' },
        ],
        areas: [
            { id: 'reset', label: 'Beds and reset', tasks: [{ task: 'Strip and remake beds', when: 'turn' }, { task: 'Dishes, trash and recycling', when: 'turn' }] },
            { id: 'kitchen', label: 'Kitchen', tasks: [{ task: 'Surfaces and appliances', when: 'turn' }, { task: 'Inside oven and fridge', when: 'deep' }] },
            { id: 'bath', label: 'Bathroom', tasks: [{ task: 'Shower, toilet and vanity', when: 'turn' }, { task: 'Grout and exhaust fan cover', when: 'deep' }] },
            { id: 'restock', label: 'Restock and report', tasks: [{ task: 'Restock from your on-site supply', when: 'turn' }, { task: 'Report damage or low supplies', when: 'turn' }] },
        ],
        defaults: ['reset', 'kitchen', 'bath'],
    },
];

const LABEL: Record<When, string> = {
    visit: '',
    weekly: 'Weekly',
    monthly: 'Monthly',
    quarterly: 'Quarterly',
    rough: 'Rough clean',
    final: 'Final clean',
    touchup: 'Touch-up visit',
    turn: 'Every turnover',
    deep: 'Monthly deep clean',
};

/** When a task happens for the chosen frequency; null = not part of this frequency. */
export function whenFor(when: When, f: Frequency): string | null {
    if (f.phases) return f.phases.includes(when) ? LABEL[when] : null;
    if (when === 'deep') return f.id === 'turn-deep' ? LABEL.deep : null;
    if (when === 'visit' || when === 'turn' || (when === 'weekly' && f.weeklyIsVisit)) return f.visitLabel;
    return LABEL[when];
}

export type ScopeLine = { area: string; task: string; when: string };

export function buildScope(f: Facility, freqId: string, areaIds: string[]): ScopeLine[] {
    const freq = f.frequencies.find((x) => x.id === freqId) ?? f.frequencies[0];
    return f.areas
        .filter((a) => areaIds.includes(a.id))
        .flatMap((a) =>
            a.tasks.flatMap((t) => {
                const w = whenFor(t.when, freq);
                return w ? [{ area: a.label, task: t.task, when: w }] : [];
            }),
        );
}

export function scopeText(f: Facility, freqLabel: string, lines: ScopeLine[]): string {
    return [`Sample scope: ${f.label}, ${freqLabel}`, ...lines.map((l) => `- ${l.area}: ${l.task} (${l.when})`)].join('\n');
}
