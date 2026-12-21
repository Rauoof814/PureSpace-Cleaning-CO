import Link from 'next/link';
import { SITE, AREA_LIST } from '@/lib/config';
import { RECURRING, PROJECTS } from '@/content/services';
import { TrackedLink } from './TrackedLink';

export function Footer() {
    return (
        <footer className="bg-pine-950 text-pine-200">
            <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
                <div>
                    <p className="text-lg font-semibold text-paper">{SITE.name}</p>
                    <p className="mt-3 text-[15px] leading-relaxed">
                        Commercial cleaning for offices, buildings and property common areas. We visit clients in {AREA_LIST}, Washington. We
                        have no walk-in office.
                    </p>
                    <ul className="mt-5 space-y-2 text-[15px]">
                        <li>
                            <TrackedLink event="call_click" href={SITE.telHref} className="font-semibold text-paper underline decoration-copper-300">
                                {SITE.phone}
                            </TrackedLink>
                        </li>
                        <li>
                            <TrackedLink event="email_click" href={`mailto:${SITE.email}`} className="break-all text-paper underline decoration-copper-300">
                                {SITE.email}
                            </TrackedLink>
                        </li>
                    </ul>
                </div>

                <nav aria-label="Recurring services">
                    <p className="font-semibold text-paper">Recurring cleaning</p>
                    <ul className="mt-3 space-y-2 text-[15px]">
                        {RECURRING.map((s) => (
                            <li key={s.slug}>
                                <Link href={`/services/${s.slug}`} className="hover:text-paper hover:underline">
                                    {s.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <nav aria-label="One-time projects">
                    <p className="font-semibold text-paper">One-time projects</p>
                    <ul className="mt-3 space-y-2 text-[15px]">
                        {PROJECTS.map((s) => (
                            <li key={s.slug}>
                                <Link href={`/services/${s.slug}`} className="hover:text-paper hover:underline">
                                    {s.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <p className="font-semibold text-paper">Office hours (Pacific)</p>
                    <dl className="mt-3 space-y-1 text-[15px]">
                        {SITE.officeHours.map((h) => (
                            <div key={h.label} className="flex justify-between gap-4">
                                <dt>{h.label}</dt>
                                <dd className="text-paper">{h.display}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-3 text-[15px] leading-relaxed">{SITE.afterHoursNote}</p>
                    <ul className="mt-5 space-y-2 text-[15px]">
                        <li><Link href="/service-area" className="hover:text-paper hover:underline">Service area</Link></li>
                        <li><Link href="/industries" className="hover:text-paper hover:underline">Industries</Link></li>
                        <li><Link href="/about" className="hover:text-paper hover:underline">About</Link></li>
                        <li><Link href="/privacy-policy" className="hover:text-paper hover:underline">Privacy policy</Link></li>
                        <li><Link href="/terms-of-service" className="hover:text-paper hover:underline">Terms of service</Link></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-white/10">
                <p className="container py-5 text-sm">© {new Date().getFullYear()} {SITE.name}</p>
            </div>
        </footer>
    );
}
