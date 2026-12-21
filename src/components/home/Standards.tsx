import Link from 'next/link';
import { OFFICE_CHECKLIST } from '@/content/services';
import { Stagger, RevealItem, Reveal } from '../motion/Reveal';

// Line icons drawn in on hover (see .icon-draw in globals.css).
const ICONS: Record<string, React.ReactNode> = {
    scope: <path d="M7 3h8l4 4v14H7zM15 3v4h4M10 11h6M10 15h6M10 19h3" />,
    check: <path d="M4 12l5 5L20 6M4 4h9M4 20h16" />,
    keys: <path d="M14 10a4 4 0 1 0-4 4l1 1h2v2h2v2h3v-3l-4-4M7.5 9.5h.01" />,
    moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
    clock: <path d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />,
    doc: <path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3" />,
};

const ITEMS = [
    { icon: 'scope', title: 'Written scope', text: 'Every task, how often it happens, and what is excluded. Periodic work is listed with the month it happens.' },
    { icon: 'check', title: 'Scored checklist', text: 'The inspection checklist is agreed with you before the first clean, then scored with you on site.' },
    { icon: 'keys', title: 'Keys and access', text: 'Keys, alarm procedure and a named contact on each side are agreed before anyone enters the building.' },
    { icon: 'moon', title: 'Around your hours', text: 'Cleaning is scheduled when your tenants and staff are gone. After-hours work by arrangement.' },
    { icon: 'clock', title: 'Correction window', text: 'The scope states how quickly anything missed is put right, so there is no debate about it later.' },
    { icon: 'doc', title: 'Vendor documents', text: 'Need a certificate of insurance or W-9 for onboarding? Ask in your request and we’ll tell you what we can provide.' },
];

export function Standards({ heading }: { heading: React.ReactNode }) {
    return (
        <div className="container py-24 lg:py-36">
            {heading}
            <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                <Stagger as="ul" className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                    {ITEMS.map((it) => (
                        <RevealItem as="li" key={it.title} className="group relative bg-paper p-7 transition-colors duration-500 hover:bg-white lg:p-8">
                            <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-copper-500 transition-transform duration-700 ease-expo group-hover:scale-x-100" />
                            <svg aria-hidden viewBox="0 0 24 24" className="icon-draw h-9 w-9 text-copper-700" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                {ICONS[it.icon]}
                            </svg>
                            <h3 className="mt-6 text-xl">{it.title}</h3>
                            <p className="mt-2 leading-relaxed text-muted">{it.text}</p>
                        </RevealItem>
                    ))}
                </Stagger>

                <Reveal delay={0.15} className="relative overflow-hidden rounded-2xl bg-pine-950 p-7 text-paper lg:p-9">
                    <div aria-hidden className="bg-blueprint absolute inset-0 opacity-70" />
                    <div className="relative">
                        <p className="text-sm text-copper-300">Template excerpt, not a completed client inspection</p>
                        <h3 className="mt-3 text-2xl text-paper">{OFFICE_CHECKLIST.title}</h3>
                        {OFFICE_CHECKLIST.groups.slice(0, 2).map((g) => (
                            <div key={g.heading} className="mt-7">
                                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-mist">{g.heading}</h4>
                                <ul className="mt-3 space-y-2.5 text-[15px]">
                                    {g.items.map((item) => (
                                        <li key={item} className="flex gap-3 text-paper/85">
                                            <svg aria-hidden viewBox="0 0 16 16" className="mt-[3px] h-4 w-4 shrink-0 text-copper-300" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                <rect x="1.5" y="1.5" width="13" height="13" rx="3" />
                                                <path d="M4.5 8.5l2.2 2.2L11.5 5.5" className="tick" />
                                            </svg>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                        <p className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                            <Link href="/services/commercial-janitorial#checklist" className="font-semibold text-paper underline decoration-copper-300 decoration-2">
                                Full office checklist
                            </Link>
                            <Link href="/services/airbnb-str-turnovers#checklist" className="font-semibold text-paper underline decoration-copper-300 decoration-2">
                                Rental turnover checklist
                            </Link>
                        </p>
                    </div>
                </Reveal>
            </div>
        </div>
    );
}
