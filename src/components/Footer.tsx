import Link from 'next/link';
import { SITE, AREA_LIST } from '@/lib/config';
import { RECURRING, PROJECTS } from '@/content/services';
import { TrackedLink } from './TrackedLink';
import { Logo } from './Logo';

const linkCls = 'inline-block text-mist no-underline transition-[color,transform] duration-500 ease-expo hover:translate-x-1 hover:text-paper';

export function Footer() {
    return (
        <footer className="surface-night overflow-hidden border-t border-paper/10">
            <div className="container flex flex-col gap-10 border-b border-paper/10 pb-14 pt-20 lg:flex-row lg:items-end lg:justify-between">
                <Logo className="text-paper" />
                <div className="lg:text-right">
                    <p className="text-[15px] text-mist">Talk to a person, seven days a week</p>
                    <TrackedLink
                        event="call_click"
                        href={SITE.telHref}
                        className="mt-2 block text-5xl font-light tracking-[-0.04em] text-paper no-underline transition-colors duration-500 hover:text-copper-300 sm:text-7xl lg:text-8xl"
                        style={{ fontStretch: '112%' }}
                    >
                        {SITE.phone}
                    </TrackedLink>
                </div>
            </div>
            <div className="container grid gap-12 pb-12 pt-14 md:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]">
                <div>
                    <p className="max-w-sm text-[15px] leading-relaxed text-mist">
                        Commercial cleaning for offices, buildings and property common areas. We visit clients in {AREA_LIST}, Washington. We have no walk-in
                        office.
                    </p>
                    <ul className="mt-6 space-y-3">
                        <li>
                            <TrackedLink event="email_click" href={`mailto:${SITE.email}`} className="break-all text-[15px] text-paper underline decoration-copper-300">
                                {SITE.email}
                            </TrackedLink>
                        </li>
                    </ul>
                </div>

                <nav aria-label="Recurring services">
                    <p className="text-[15px] font-medium text-paper">Recurring cleaning</p>
                    <ul className="mt-5 space-y-2.5 text-[15px]">
                        {RECURRING.map((s) => (
                            <li key={s.slug}>
                                <Link href={`/services/${s.slug}`} className={linkCls}>
                                    {s.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <nav aria-label="One-time projects">
                    <p className="text-[15px] font-medium text-paper">One-time projects</p>
                    <ul className="mt-5 space-y-2.5 text-[15px]">
                        {PROJECTS.map((s) => (
                            <li key={s.slug}>
                                <Link href={`/services/${s.slug}`} className={linkCls}>
                                    {s.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <p className="text-[15px] font-medium text-paper">Office hours (Pacific)</p>
                    <dl className="mt-5 space-y-1.5 text-[15px]">
                        {SITE.officeHours.map((h) => (
                            <div key={h.label} className="flex justify-between gap-4">
                                <dt className="text-mist">{h.label}</dt>
                                <dd className="text-paper">{h.display}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-3 text-[15px] leading-relaxed text-mist">{SITE.afterHoursNote}</p>
                    <ul className="mt-6 space-y-2.5 text-[15px]">
                        <li><Link href="/service-area" className={linkCls}>Service area</Link></li>
                        <li><Link href="/industries" className={linkCls}>Industries</Link></li>
                        <li><Link href="/about" className={linkCls}>About</Link></li>
                        <li><Link href="/privacy-policy" className={linkCls}>Privacy policy</Link></li>
                        <li><Link href="/terms-of-service" className={linkCls}>Terms of service</Link></li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-paper/10">
                <p className="container py-6 text-sm text-mist">© {new Date().getFullYear()} {SITE.name}</p>
            </div>
        </footer>
    );
}
