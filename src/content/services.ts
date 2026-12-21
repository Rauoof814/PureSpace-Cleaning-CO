// Service pages are generated from this file. Copy rules: describe tasks and how scope is agreed;
// never claim licences, insurance, certifications, years, client counts or clinical capability here.

export type Checklist = {
    title: string;
    intro: string;
    groups: { heading: string; items: string[] }[];
};

export type Service = {
    slug: string;
    name: string; // short label for menus and cards
    h1: string;
    metaTitle: string;
    description: string;
    kind: 'recurring' | 'project';
    lead: string;
    forWho: string;
    areas: { area: string; when: string; tasks: string[] }[];
    frequency: string[];
    access: { label: string; text: string }[];
    quality: string[];
    exclusions: string[];
    costDrivers: string[];
    proposalNeeds: string[];
    faqs: { q: string; a: string }[];
    related: string[];
    checklist?: Checklist;
};

export const OFFICE_CHECKLIST: Checklist = {
    title: 'Sample office inspection checklist',
    intro:
        'An example of the checklist we score with you at the start of service. It is a template, not a record of a client inspection. Your version lists your rooms and the frequency in your scope.',
    groups: [
        {
            heading: 'Entry and lobby',
            items: [
                'Entry glass free of handprints at adult and child height',
                'Mats vacuumed, edges flat, no grit under them',
                'Hard floor has no dust line along walls or behind doors',
            ],
        },
        {
            heading: 'Restrooms',
            items: [
                'Fixtures clean on the underside of seats and behind faucets',
                'Paper, soap and liners stocked to the agreed level',
                'Floor clean at the base of fixtures and partitions; no odor',
            ],
        },
        {
            heading: 'Work areas',
            items: [
                'All bins emptied and relined; recycling kept separate',
                'Cleared desk surfaces wiped; papers and equipment untouched',
                'Carpet traffic lanes vacuumed, including under reachable desks',
            ],
        },
        {
            heading: 'Break room',
            items: [
                'Counters, sink and faucet clean and dry',
                'Microwave interior and appliance handles wiped',
                'Tables and chair seats wiped; floor clean under tables',
            ],
        },
        {
            heading: 'Close-out',
            items: [
                'Lights, doors and alarm left as specified in the access notes',
                'Anything unusual (leaks, damage, propped doors) reported to your contact',
            ],
        },
    ],
};

export const TURNOVER_CHECKLIST: Checklist = {
    title: 'Sample short-term rental turnover checklist',
    intro:
        'A template for a one-bedroom unit. It is not a record of a completed job. Your version follows your listing, your linen setup and your house rules.',
    groups: [
        {
            heading: 'Arrival check',
            items: [
                'Note anything broken, missing or left behind before cleaning starts',
                'Strip beds and bag used linens and towels',
                'Start dishwasher or wash remaining dishes',
            ],
        },
        {
            heading: 'Kitchen',
            items: [
                'Counters, backsplash, sink and faucet cleaned',
                'Fridge emptied of guest food; shelves wiped',
                'Microwave, stovetop and coffee maker cleaned; filters replaced',
            ],
        },
        {
            heading: 'Bathroom',
            items: [
                'Shower, tub, toilet and vanity cleaned; hair removed from drains',
                'Fresh towels set to your layout; toiletries restocked from your supply',
            ],
        },
        {
            heading: 'Bedroom and living',
            items: [
                'Beds made with fresh linens to your photo standard',
                'Surfaces dusted, remote and switches wiped, floors vacuumed and mopped',
            ],
        },
        {
            heading: 'Hand-off',
            items: [
                'Thermostat, lights and locks set as specified',
                'Short completion note sent to the owner, with photos only if you asked for them',
            ],
        },
    ],
};

export const SERVICES: Service[] = [
    {
        slug: 'commercial-janitorial',
        name: 'Office & building janitorial',
        h1: 'Office and commercial building janitorial',
        metaTitle: 'Office & Commercial Janitorial | Seattle Area',
        description:
            'Recurring janitorial and day porter cleaning for offices and commercial buildings in Seattle, Bellevue, Tacoma and Auburn. Written scope, frequency and inspection checklist.',
        kind: 'recurring',
        lead: 'Nightly, weekly or day porter cleaning for offices and multi-tenant buildings. We walk the space with you, then put each task, how often it happens and the monthly price in writing.',
        forWho: 'Office managers, facility managers and property managers who need a dependable recurring vendor.',
        areas: [
            {
                area: 'Entry and lobby',
                when: 'Every visit',
                tasks: ['Spot-clean entry glass and sidelights', 'Vacuum mats', 'Dust-mop and damp-mop hard floors'],
            },
            {
                area: 'Offices and workstations',
                when: 'Every visit; full vacuum weekly',
                tasks: [
                    'Empty trash and recycling, replace liners',
                    'Wipe cleared desk surfaces (papers and equipment are left alone)',
                    'Vacuum carpet traffic lanes',
                ],
            },
            {
                area: 'Restrooms',
                when: 'Every visit',
                tasks: [
                    'Clean and disinfect toilets, urinals and sinks',
                    'Clean mirrors; spot-clean partitions',
                    'Refill paper and soap; mop floors',
                ],
            },
            {
                area: 'Break rooms',
                when: 'Every visit',
                tasks: ['Wipe counters, sink, tables and appliance fronts', 'Wipe microwave interior', 'Mop floors'],
            },
            {
                area: 'High-touch points',
                when: 'Every visit',
                tasks: ['Door handles and push plates', 'Light switches and elevator buttons', 'Handrails and shared equipment surfaces'],
            },
            {
                area: 'Periodic tasks',
                when: 'Monthly or quarterly',
                tasks: ['High dusting and vents', 'Baseboards and interior partitions', 'Refrigerator clean-out on a day you choose'],
            },
        ],
        frequency: [
            'Janitorial visits from one to five nights a week, at a start and finish window you set.',
            'Day porter hours during the business day: restroom checks, lobby upkeep, spill response and meeting-room resets.',
            'Periodic tasks are listed separately with the month they happen, so nothing hides inside an “as needed” line.',
        ],
        access: [
            { label: 'Keys and fobs', text: 'We agree how many are issued, who holds them and how they are returned at the end of service.' },
            { label: 'Alarms', text: 'You decide whether we arm and disarm. The procedure and who to call if the alarm trips are written into the scope.' },
            { label: 'After-hours entry', text: 'Start and finish windows are fixed in writing so your building knows when to expect us.' },
            {
                label: 'Shared facilities',
                text: 'In multi-tenant buildings we confirm with property management which restrooms, corridors and trash rooms are yours and which belong to the building’s vendor.',
            },
            { label: 'Escalation', text: 'One named contact on each side. How quickly a reported miss is corrected is agreed in the scope.' },
            { label: 'Adding locations', text: 'Each new site gets its own walkthrough, checklist and line on the same agreement.' },
        ],
        quality: [
            'We score the sample checklist with you at the start of service, so “clean” means the same thing to both of us.',
            'Inspections are part of the written scope: who inspects, how often and what counts as a miss.',
            'Anything unusual we notice, such as a leak, damage or a propped door, goes to your contact.',
        ],
        exclusions: [
            'Clinical areas, sharps and regulated medical waste',
            'Biohazard or bodily-fluid cleanup beyond routine restroom cleaning',
            'Exterior windows out of safe reach (see window cleaning)',
            'Moving heavy furniture or IT equipment',
            'Pest, mold or water-damage remediation',
        ],
        costDrivers: [
            'Cleanable square footage and floor types',
            'Number of restrooms and fixtures',
            'Visits per week and the time window',
            'Occupancy and foot traffic',
            'Whether we or you supply paper, soap and liners',
            'Periodic tasks included in the monthly price',
        ],
        proposalNeeds: [
            'Facility type and approximate square footage',
            'Floors or suites in scope',
            'Number of restrooms',
            'Preferred days and time window',
            'Who supplies consumables',
            'Target start date and any bid deadline',
            'Vendor documents your property requires (for example a certificate of insurance or W-9)',
        ],
        faqs: [
            {
                q: 'Can you clean while our staff are working?',
                a: 'That is what day porter hours are for. Nightly janitorial is usually scheduled after staff leave so floors can dry and desks are clear. Many offices combine both.',
            },
            {
                q: 'Who supplies paper towels, soap and liners?',
                a: 'Either of us. The proposal shows consumables as their own line, so you can compare it with what you pay now.',
            },
            {
                q: 'What do you do with desks covered in papers?',
                a: 'We wipe cleared surfaces only. Papers, monitors and personal items are not moved unless you ask in writing.',
            },
            {
                q: 'Can we add a second location later?',
                a: 'Yes. Each location gets its own walkthrough and checklist, and is added as a separate line so costs stay clear.',
            },
            {
                q: 'What happens when something is missed?',
                a: 'Tell your named contact. The scope states how quickly misses are corrected, and repeated misses are reviewed against the checklist with you.',
            },
        ],
        related: ['property-common-areas', 'medical-facility-cleaning', 'carpet-upholstery', 'floor-stripping-waxing', 'window-cleaning'],
        checklist: OFFICE_CHECKLIST,
    },
    {
        slug: 'property-common-areas',
        name: 'Apartment & HOA common areas',
        h1: 'Apartment, HOA and property common-area cleaning',
        metaTitle: 'Apartment & HOA Common Area Cleaning',
        description:
            'Recurring cleaning of lobbies, corridors, elevators, mail rooms, amenity spaces and trash rooms for apartment communities, HOAs and managed buildings in the Seattle area.',
        kind: 'recurring',
        lead: 'Scheduled cleaning of the shared spaces residents and prospects see every day. The scope lists each area, the days it is cleaned and how visits are logged for your on-site team.',
        forWho: 'Property managers, apartment operators and HOA boards.',
        areas: [
            { area: 'Lobbies and entries', when: 'Every visit', tasks: ['Entry glass and door hardware', 'Mats vacuumed, floors mopped', 'Litter picked up at the entrance'] },
            { area: 'Corridors and stairwells', when: 'Weekly or as scheduled', tasks: ['Vacuum or sweep and mop', 'Handrails wiped', 'Spot-clean walls and doors'] },
            { area: 'Elevators', when: 'Every visit', tasks: ['Buttons and panels wiped', 'Interior walls and doors spot-cleaned', 'Floor and door tracks cleaned'] },
            { area: 'Mail and package rooms', when: 'Every visit', tasks: ['Counters and lockers wiped', 'Packaging debris removed', 'Floors cleaned'] },
            { area: 'Amenity and fitness rooms', when: 'As scheduled', tasks: ['Touch surfaces on equipment wiped', 'Kitchenette and restroom cleaned', 'Floors cleaned'] },
            { area: 'Trash and laundry rooms', when: 'Weekly or as scheduled', tasks: ['Floors swept and mopped', 'Loose debris bagged', 'Machine exteriors wiped'] },
        ],
        frequency: [
            'From one visit a week to daily service, set per area. A lobby can be daily while stairwells are weekly.',
            'Seasonal add-ons such as carpet extraction or entry pressure washing are scheduled on a calendar in the proposal.',
        ],
        access: [
            { label: 'Keys and fobs', text: 'Issued and returned through the on-site manager; who holds them is recorded.' },
            { label: 'Residents', text: 'Our cleaners do not let anyone into the building or units. Resident questions are passed to your office.' },
            { label: 'Quiet hours', text: 'Visit windows follow your community rules on noise and equipment use.' },
            { label: 'Escalation', text: 'Leaks, damage, graffiti or safety issues we notice are reported to the manager the same day.' },
        ],
        quality: [
            'Each visit is logged with date, time and areas covered, so you can show a board or owner what was done.',
            'Completion photos of common areas only if you request them, and never with residents in frame.',
            'A joint walk of the property with your manager on a schedule you choose.',
        ],
        exclusions: ['Inside occupied units', 'Dumpster hauling or bulk-item removal', 'Biohazard cleanup', 'Pest control', 'Graffiti removal from exterior surfaces'],
        costDrivers: ['Number of buildings, floors and elevators', 'Visit frequency per area', 'Amenity spaces included', 'Seasonal add-ons', 'Distance between buildings on the property'],
        proposalNeeds: [
            'Property type and number of buildings and floors',
            'Which common areas are in scope',
            'Current cleaning frequency, if any',
            'Community rules on hours and noise',
            'Target start date and any bid deadline',
        ],
        faqs: [
            {
                q: 'Can different areas be cleaned on different days?',
                a: 'Yes. Most communities clean lobbies and elevators more often than stairwells or trash rooms, and the scope lists each area’s schedule.',
            },
            {
                q: 'Do you also clean units between residents?',
                a: 'Unit turns are a separate one-time service with their own checklist. See apartment move-out cleaning.',
            },
            {
                q: 'How will we know a visit happened?',
                a: 'Visits are logged with date, time and areas covered. How that log reaches you, by email or a shared sheet, is agreed in the proposal.',
            },
        ],
        related: ['move-out-cleaning', 'carpet-upholstery', 'pressure-washing', 'window-cleaning', 'commercial-janitorial'],
    },
    {
        slug: 'medical-facility-cleaning',
        name: 'Medical & dental offices (non-clinical)',
        h1: 'Medical and dental office cleaning (non-clinical)',
        metaTitle: 'Medical & Dental Office Cleaning (Non-Clinical)',
        description:
            'Recurring non-clinical cleaning for reception, waiting rooms, restrooms, offices and break rooms in medical and dental practices around Seattle, Bellevue, Tacoma and Auburn.',
        kind: 'recurring',
        lead: 'Janitorial cleaning for the public and staff areas of clinics and dental offices. We do not clean clinical surfaces or instruments, handle sharps or regulated medical waste, or provide infection-control services.',
        forWho: 'Practice managers and office administrators at medical and dental offices.',
        areas: [
            { area: 'Reception and waiting room', when: 'Every visit', tasks: ['Chairs, counters and check-in surfaces wiped', 'Door handles and switches', 'Floors vacuumed and mopped'] },
            { area: 'Restrooms', when: 'Every visit', tasks: ['Fixtures cleaned and disinfected', 'Paper and soap refilled', 'Floors mopped'] },
            { area: 'Staff offices and break room', when: 'Every visit', tasks: ['Trash and recycling', 'Cleared surfaces wiped', 'Break room counters, sink and appliance fronts'] },
            {
                area: 'Treatment rooms',
                when: 'Only if approved in writing',
                tasks: ['Floors and ordinary (non-medical) trash only', 'Clinical surfaces, chairs, instruments and equipment stay with your clinical staff'],
            },
        ],
        frequency: ['Typically after the last patient leaves, one to five nights a week.', 'Periodic floor care and carpet extraction can be scheduled on closed days.'],
        access: [
            { label: 'Patient privacy', text: 'Cleaners do not open files, read screens or move charts. Records rooms are excluded unless locked.' },
            { label: 'Keys and alarms', text: 'Issue, alarm procedure and return are written into the scope.' },
            { label: 'Confidentiality', text: 'If your practice requires a signed confidentiality agreement, tell us before the walkthrough.' },
        ],
        quality: [
            'A room-by-room checklist that separates what we clean from what your clinical staff clean.',
            'A walk-through review with the practice manager on an agreed schedule.',
        ],
        exclusions: [
            'Clinical surfaces, dental chairs, instruments and medical equipment',
            'Sharps containers and regulated medical waste',
            'Sterilization rooms and labs',
            'Blood or bodily-fluid spills',
            'Any infection-control or disinfection-outcome claims',
        ],
        costDrivers: ['Square footage and number of rooms', 'Rooms where floors are in scope', 'Visits per week', 'Restroom count', 'Consumables'],
        proposalNeeds: [
            'Type of practice and approximate square footage',
            'Which rooms are non-clinical',
            'Days and time after the last patient',
            'Any confidentiality or vendor requirements',
        ],
        faqs: [
            {
                q: 'Are you HIPAA certified?',
                a: 'There is no official HIPAA certification for cleaning companies. What matters is that cleaners never access patient information. We work after hours, don’t open files or screens, and will sign your confidentiality agreement if you have one.',
            },
            {
                q: 'Do you clean exam rooms or operatories?',
                a: 'Only floors and ordinary trash, and only if your practice approves it in writing. Clinical surfaces and equipment stay with your clinical staff.',
            },
            {
                q: 'Do you take medical waste?',
                a: 'No. Sharps and regulated medical waste need a licensed medical waste hauler.',
            },
        ],
        related: ['commercial-janitorial', 'floor-stripping-waxing', 'carpet-upholstery'],
    },
    {
        slug: 'construction-cleanup',
        name: 'Post-construction & TI cleaning',
        h1: 'Post-construction and tenant improvement cleaning',
        metaTitle: 'Post-Construction & TI Final Cleaning | Seattle Area',
        description:
            'Rough, final and touch-up cleaning for general contractors and tenant improvements in the Seattle area. Priced by phase, with access and haul-off agreed up front.',
        kind: 'project',
        lead: 'Construction dust, labels and film removed so the space is ready for inspection or move-in. Each phase is priced separately, and return visits for punch-list touch-ups are their own line.',
        forWho: 'General contractors, project managers and tenants finishing an improvement.',
        areas: [
            {
                area: 'Dust',
                when: 'Rough and final',
                tasks: ['Horizontal surfaces, ledges, sills, door frames and millwork', 'Outside surfaces of vent grilles and light fixtures within reach', 'HEPA vacuuming of floors and edges'],
            },
            {
                area: 'Glass and labels',
                when: 'Final',
                tasks: ['Interior glass and window cleaning', 'Labels, stickers and protective film removed', 'Paint and overspray spots removed where safe for the surface'],
            },
            {
                area: 'Fixtures and cabinetry',
                when: 'Final',
                tasks: ['Restrooms, sinks and partitions', 'Cabinets and drawers inside and out', 'Doors, hardware and switch plates wiped'],
            },
            { area: 'Floors', when: 'Rough and final', tasks: ['Sweep and vacuum', 'Damp-mop hard floors', 'Carpet vacuumed; extraction quoted separately'] },
            { area: 'Touch-up', when: 'After trades finish punch items', tasks: ['Areas re-dusted after touch-up work', 'Final pass before the owner walk'] },
        ],
        frequency: ['Single phase or rough, final and touch-up phases.', 'Large or occupied buildings can be phased floor by floor to match your schedule.'],
        access: [
            {
                label: 'Site readiness',
                text: 'Final cleaning starts after trades are out of the area, with power, water and working lights. We confirm the date with your superintendent.',
            },
            {
                label: 'High access',
                text: 'Ladder-height work is included. Before we quote, we state in writing what we can reach safely; anything higher is excluded.',
            },
            { label: 'Haul-off', text: 'Waste from our own cleaning is bagged for your dumpster. Construction debris and haul-off stay with the GC unless quoted separately.' },
            { label: 'Site rules', text: 'We follow your site safety orientation, sign-in and PPE requirements. Tell us what they are in the request.' },
        ],
        quality: [
            'We walk each area with your superintendent before signing off.',
            'Punch-list items found during the owner walk are listed, and the return visit is scheduled before we leave.',
        ],
        exclusions: ['Construction debris removal and dumpster service (unless quoted)', 'Work at heights beyond our stated limit', 'Hazardous materials, including lead dust, asbestos and mold', 'Exterior facade cleaning'],
        costDrivers: ['Square footage and finish level', 'Number of phases and return visits', 'Glass quantity and labels', 'Ceiling heights and reach', 'Deadline pressure and after-hours work'],
        proposalNeeds: [
            'Project type and square footage',
            'Phases you need (rough, final, touch-up)',
            'Target turnover or inspection date',
            'Ceiling heights and glass areas',
            'Site rules, parking and loading access',
            'Bid deadline and bid documents, if any',
        ],
        faqs: [
            {
                q: 'Can you work to our inspection or move-in date?',
                a: 'Give us the date in your request. We schedule backwards from it and tell you in the proposal what has to be finished by other trades before we start.',
            },
            {
                q: 'Do you bid from drawings?',
                a: 'We can price from drawings and a square-footage schedule, but we prefer a short site walk to confirm finishes, glass and access before the number is final.',
            },
            {
                q: 'Is the touch-up visit included?',
                a: 'It is listed as its own line so you can see the cost. Most projects need one.',
            },
        ],
        related: ['window-cleaning', 'floor-stripping-waxing', 'carpet-upholstery', 'pressure-washing', 'commercial-janitorial'],
    },
    {
        slug: 'move-out-cleaning',
        name: 'Apartment move-out & unit turns',
        h1: 'Apartment move-out and unit turn cleaning',
        metaTitle: 'Apartment Move-Out & Unit Turn Cleaning',
        description:
            'Move-out cleaning for apartment operators and property managers in Seattle, Bellevue, Tacoma and Auburn: a room-by-room checklist, priced by unit type, scheduled around your turn sequence.',
        kind: 'project',
        lead: 'Vacant-unit cleaning for property managers turning units between residents. Pricing is per unit type, and the checklist follows your make-ready standard.',
        forWho: 'Apartment operators, property managers and owners of rental units.',
        areas: [
            { area: 'Kitchen', when: 'Each unit', tasks: ['Inside cabinets and drawers', 'Oven, range hood and refrigerator inside and out', 'Sink, counters and backsplash'] },
            { area: 'Bathrooms', when: 'Each unit', tasks: ['Tub or shower, toilet and vanity inside and out', 'Mirror and fixtures', 'Exhaust fan cover dusted'] },
            { area: 'Living areas and bedrooms', when: 'Each unit', tasks: ['Closets and shelves', 'Baseboards, sills and window tracks', 'Blinds dusted; switches and doors wiped'] },
            { area: 'Floors', when: 'Each unit', tasks: ['Hard floors vacuumed and mopped', 'Carpet vacuumed; extraction quoted separately'] },
        ],
        frequency: ['Per unit, as units vacate.', 'Recurring turn programs can be priced by unit type for the year.'],
        access: [
            { label: 'Turn sequence', text: 'Tell us whether cleaning comes before or after paint and carpet, and we schedule around it.' },
            { label: 'Keys', text: 'Picked up and returned through your office or lockbox, as you prefer.' },
            { label: 'Left-behind items', text: 'Items left in the unit are reported to you, not thrown away, unless your instructions say otherwise.' },
        ],
        quality: ['Your make-ready checklist is used as the sign-off standard.', 'Visible damage we notice during cleaning is noted for your maintenance team.'],
        exclusions: ['Trash-out of furniture and large items (unless quoted)', 'Smoke or odor remediation', 'Biohazard cleanup', 'Pest treatment', 'Repairs and painting'],
        costDrivers: ['Unit type and size', 'Condition at move-out', 'Appliance count', 'Turnaround time', 'Volume of units per month'],
        proposalNeeds: ['Unit types and approximate sizes', 'Expected turns per month', 'Your make-ready checklist, if you have one', 'Typical turnaround window'],
        faqs: [
            {
                q: 'Do you clean units for individual tenants moving out?',
                a: 'We focus on property managers and owners with recurring turns. If you are a resident, call us and we will tell you honestly whether we are a fit.',
            },
            {
                q: 'How fast can a unit be turned?',
                a: 'It depends on the unit’s condition and where cleaning sits in your sequence. Tell us your usual window and we will confirm what is realistic before you commit.',
            },
        ],
        related: ['property-common-areas', 'carpet-upholstery', 'window-cleaning', 'airbnb-str-turnovers'],
    },
    {
        slug: 'airbnb-str-turnovers',
        name: 'Short-term rental turnovers',
        h1: 'Airbnb and short-term rental turnovers',
        metaTitle: 'Airbnb & Short-Term Rental Turnover Cleaning',
        description:
            'Turnover cleaning between checkout and check-in for Airbnb and short-term rental owners in Seattle, Bellevue, Tacoma and Auburn, with a written checklist and agreed hand-off window.',
        kind: 'recurring',
        lead: 'Turnover cleaning between guests, matched to your checkout and check-in times. The checklist follows your listing photos, linen setup and restock list.',
        forWho: 'Hosts and managers of short-term rental units.',
        areas: [
            { area: 'Reset', when: 'Every turnover', tasks: ['Beds stripped and remade to your standard', 'Dishes done and put away', 'Trash and recycling out'] },
            { area: 'Kitchen and bath', when: 'Every turnover', tasks: ['Surfaces, appliances and fixtures cleaned', 'Guest food removed from the fridge', 'Towels set out to your layout'] },
            { area: 'Restock', when: 'Every turnover', tasks: ['Toiletries, paper and coffee restocked from the supply you keep on site', 'Low supplies reported to you'] },
        ],
        frequency: ['Per booking, triggered by your calendar.', 'Deep cleans on a schedule you set, for example every month.'],
        access: [
            { label: 'Hand-off window', text: 'The time between checkout and check-in is agreed for each unit. Same-day turns need enough of a gap to do the work properly.' },
            { label: 'Linens', text: 'We use the linens you keep in the unit. Off-site laundry is only included if it is quoted.' },
            { label: 'Supplies', text: 'Restocking comes from your on-site supply; we tell you when it is running low.' },
            { label: 'Photos', text: 'Completion or damage photos are sent only if you ask for them, and only to the owner.' },
        ],
        quality: ['A unit-specific checklist built from your listing photos.', 'Anything broken, missing or left behind is reported before the next guest arrives.'],
        exclusions: ['Guest communication and key hand-over', 'Maintenance and repairs', 'Hot tub or pool chemistry', 'Biohazard cleanup'],
        costDrivers: ['Unit size and bed count', 'Linen handling', 'Same-day turnaround', 'Turnover volume per month'],
        proposalNeeds: ['Unit size, beds and baths', 'Typical checkout and check-in times', 'Linen setup', 'Expected turnovers per month'],
        faqs: [
            {
                q: 'Do you handle laundry?',
                a: 'On-site laundry, where the unit has a washer and dryer, can be part of the turnover. Off-site laundry is quoted separately.',
            },
            { q: 'Will you message guests?', a: 'No. Guest communication stays with you or your manager; we report to the owner.' },
        ],
        related: ['move-out-cleaning', 'window-cleaning', 'carpet-upholstery'],
        checklist: TURNOVER_CHECKLIST,
    },
    {
        slug: 'window-cleaning',
        name: 'Interior & exterior windows',
        h1: 'Commercial window cleaning within safe reach',
        metaTitle: 'Commercial Window Cleaning | Interior & Low-Rise',
        description:
            'Interior glass, partitions and low-rise exterior windows for offices, storefronts and common areas in the Seattle area. Reach limits are stated in writing before we quote.',
        kind: 'project',
        lead: 'Interior glass and exterior windows we can reach safely from the ground or a ladder. We tell you in writing which windows are in reach before we quote. We do not do rope access, swing-stage or high-rise work.',
        forWho: 'Office, retail and property managers with storefront or low-rise glass.',
        areas: [
            { area: 'Interior', when: 'Scheduled or one-time', tasks: ['Interior windows and glass partitions', 'Glass doors and sidelights', 'Sills and frames wiped'] },
            { area: 'Exterior', when: 'Scheduled or one-time', tasks: ['Storefront and ground-floor glass', 'Upper windows within safe ladder reach', 'Frames and sills rinsed'] },
        ],
        frequency: ['One-time, or monthly or quarterly as part of a janitorial agreement.'],
        access: [
            { label: 'Reach limits', text: 'Before quoting, we list which windows are in safe reach. Anything above that is excluded.' },
            { label: 'Occupied spaces', text: 'Interior glass in occupied rooms is scheduled outside meetings and business hours if you prefer.' },
        ],
        quality: ['Inspected in daylight with your contact on request.'],
        exclusions: ['Rope access, swing-stage, lift or high-rise work', 'Hard-water and mineral stain restoration', 'Skylights and atriums out of reach', 'Screens repair'],
        costDrivers: ['Number and size of panes', 'Interior, exterior or both', 'Access and reach', 'Frequency'],
        proposalNeeds: ['Building height and number of floors with glass', 'Approximate pane count or photos', 'Interior, exterior or both'],
        faqs: [
            {
                q: 'Can you clean the windows on our upper floors?',
                a: 'Only if they are within safe ladder reach. We do not do rope access or high-rise work, and we will say so before quoting.',
            },
        ],
        related: ['commercial-janitorial', 'construction-cleanup', 'pressure-washing'],
    },
    {
        slug: 'carpet-upholstery',
        name: 'Carpet extraction',
        h1: 'Commercial carpet extraction',
        metaTitle: 'Commercial Carpet Extraction | Seattle Area',
        description:
            'Scheduled hot-water carpet extraction for offices, common areas and vacant units in Seattle, Bellevue, Tacoma and Auburn, timed so carpet can dry before people return.',
        kind: 'project',
        lead: 'Hot-water extraction of commercial carpet, scheduled so carpet has time to dry before your space reopens.',
        forWho: 'Office and property managers maintaining carpeted areas.',
        areas: [
            { area: 'Preparation', when: 'Each service', tasks: ['Thorough pre-vacuum', 'Spots pre-treated', 'Light chairs and bins moved and returned'] },
            { area: 'Extraction', when: 'Each service', tasks: ['Hot-water extraction', 'Edges and traffic lanes worked', 'Air movers set where needed for drying'] },
        ],
        frequency: ['One-time, or scheduled quarterly or twice a year alongside janitorial service.'],
        access: [
            { label: 'Drying time', text: 'Scheduled overnight or on weekends so carpet can dry. We tell you when the area is ready to use.' },
            { label: 'Furniture', text: 'Light furniture is moved and returned. Desks and heavy items are cleaned around unless you arrange moving.' },
            { label: 'Upholstery', text: 'Fabric office chairs can be added. Tell us how many and the fabric type, and we confirm whether they are suitable before quoting.' },
        ],
        quality: ['A walk of the area with you after drying.'],
        exclusions: ['Guaranteed removal of permanent stains or dye damage', 'Water-damage restoration or mold', 'Carpet repair or re-stretching'],
        costDrivers: ['Square footage', 'Soil level', 'Furniture density', 'After-hours timing'],
        proposalNeeds: ['Approximate square footage of carpet', 'Rooms or floors', 'Photos of problem areas'],
        faqs: [
            {
                q: 'How long does carpet take to dry?',
                a: 'It depends on carpet type, airflow and the weather. We schedule extraction overnight or over a weekend and confirm when the area is ready.',
            },
        ],
        related: ['commercial-janitorial', 'floor-stripping-waxing', 'move-out-cleaning', 'property-common-areas'],
    },
    {
        slug: 'floor-stripping-waxing',
        name: 'Hard floor care',
        h1: 'Hard floor care: strip, wax, scrub and recoat',
        metaTitle: 'Floor Stripping & Waxing, Scrub & Recoat',
        description:
            'Stripping, waxing, scrub-and-recoat and burnishing for VCT and other resilient floors in Seattle-area offices and commercial buildings, scheduled after hours.',
        kind: 'project',
        lead: 'Stripping and refinishing, or scrub and recoat between full strips, for vinyl composition tile and other resilient floors. Scheduled after hours with cure time built in.',
        forWho: 'Facility and property managers with VCT or resilient flooring.',
        areas: [
            { area: 'Strip and refinish', when: 'Once a year or as needed', tasks: ['Old finish removed', 'Floor rinsed and neutralized', 'New coats of finish applied and cured'] },
            { area: 'Scrub and recoat', when: 'Between strips', tasks: ['Top layer scrubbed', 'Fresh coats applied'] },
            { area: 'Burnishing', when: 'As scheduled', tasks: ['High-speed burnish to restore shine'] },
        ],
        frequency: ['One-time, or a yearly plan that mixes strips, recoats and burnishing.'],
        access: [
            { label: 'Cure time', text: 'Areas stay closed while finish cures. We confirm when foot traffic can return.' },
            { label: 'Flooring type', text: 'Many luxury vinyl and some other products should not be waxed. We check the manufacturer’s guidance before quoting.' },
        ],
        quality: ['Final walk with you once the finish has cured.'],
        exclusions: ['Concrete grinding or polishing', 'Hardwood sanding and refinishing', 'Tile regrouting'],
        costDrivers: ['Square footage', 'Finish build-up and condition', 'Furniture to move', 'After-hours or weekend timing'],
        proposalNeeds: ['Floor type and square footage', 'Photos of current condition', 'When the area can be closed'],
        faqs: [
            {
                q: 'Can every vinyl floor be waxed?',
                a: 'No. Many luxury vinyl products have a factory wear layer that should not be waxed. We check the product guidance first.',
            },
        ],
        related: ['commercial-janitorial', 'carpet-upholstery', 'construction-cleanup'],
    },
    {
        slug: 'pressure-washing',
        name: 'Pressure washing',
        h1: 'Pressure washing for entries, walkways and patios',
        metaTitle: 'Commercial Pressure Washing | Entries & Walkways',
        description:
            'Pressure washing of building entries, sidewalks, patios and dumpster pads for commercial properties and apartment communities in Seattle, Bellevue, Tacoma and Auburn.',
        kind: 'project',
        lead: 'Ground-level pressure washing of the hard surfaces visitors and residents walk on. We plan where the wash water goes before we start.',
        forWho: 'Property and facility managers.',
        areas: [
            { area: 'Entries and walkways', when: 'Scheduled or one-time', tasks: ['Concrete and pavers washed', 'Gum and grime spot-treated', 'Entry thresholds rinsed'] },
            { area: 'Patios and pads', when: 'Scheduled or one-time', tasks: ['Patios and courtyards', 'Dumpster pads', 'Loading areas at ground level'] },
        ],
        frequency: ['One-time, or seasonal (for example spring and fall).'],
        access: [
            { label: 'Water', text: 'We need an outdoor water source; tell us where it is.' },
            { label: 'Runoff', text: 'Wash water should not go into storm drains. We plan with you where water is directed or collected for each site.' },
            { label: 'Timing', text: 'Scheduled outside business hours so entries are not closed during peak traffic.' },
        ],
        quality: ['Walk the finished areas with your contact on request.'],
        exclusions: ['Roof washing', 'Building facades above reach', 'Paint stripping', 'Sealing or coating'],
        costDrivers: ['Square footage of surfaces', 'Staining and gum', 'Water access', 'Runoff controls needed'],
        proposalNeeds: ['Surfaces and approximate square footage', 'Photos', 'Water source location'],
        faqs: [
            {
                q: 'Can you wash the building walls?',
                a: 'Only ground-level surfaces within safe reach. Facades and upper walls are excluded.',
            },
        ],
        related: ['property-common-areas', 'window-cleaning', 'construction-cleanup'],
    },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const RECURRING = SERVICES.filter((s) => s.kind === 'recurring');
export const PROJECTS = SERVICES.filter((s) => s.kind === 'project');
