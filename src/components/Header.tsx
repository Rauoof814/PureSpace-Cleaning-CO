'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useState } from 'react';
import { SITE } from '@/lib/config';
import { TrackedLink } from './TrackedLink';

export const NAV = [
    { label: 'Services', href: '/services' },
    { label: 'Industries', href: '/industries' },
    { label: 'Service area', href: '/service-area' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

export function Header() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const menuId = useId();

    useEffect(() => setOpen(false), [pathname]);
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    const isActive = (href: string) => pathname === href || pathname?.startsWith(href + '/');

    return (
        <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-pine-900 focus:px-4 focus:py-2 focus:text-paper">
                Skip to content
            </a>
            <div className="container flex h-16 items-center justify-between gap-3 lg:h-[72px]">
                <Link href="/" className="flex min-w-0 items-center gap-2.5 no-underline" aria-label={`${SITE.name} home`}>
                    <Image src="/brand/mark-96.png" alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded" priority />
                    <span className="min-w-0 leading-tight">
                        <span className="block whitespace-nowrap text-[15px] font-semibold text-ink sm:text-base">
                            PureSpace<span className="hidden min-[420px]:inline"> Cleaning Co.</span>
                        </span>
                        <span className="hidden whitespace-nowrap text-xs text-muted sm:block">Commercial cleaning</span>
                    </span>
                </Link>

                <nav aria-label="Main" className="hidden xl:block">
                    <ul className="flex items-center gap-1">
                        {NAV.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    aria-current={isActive(item.href) ? 'page' : undefined}
                                    className="whitespace-nowrap rounded px-2.5 py-2 text-[15px] font-medium text-ink no-underline hover:bg-stone aria-[current=page]:text-pine-700 aria-[current=page]:underline aria-[current=page]:decoration-copper-500 aria-[current=page]:decoration-2"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex shrink-0 items-center gap-2">
                    <TrackedLink event="call_click" href={SITE.telHref} className="btn btn-secondary px-3 sm:px-4" aria-label={`Call ${SITE.phone}`}>
                        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                        </svg>
                        <span className="hidden whitespace-nowrap sm:inline">{SITE.phone}</span>
                    </TrackedLink>
                    <TrackedLink event="walkthrough_click" href="/booking" className="btn btn-primary hidden whitespace-nowrap md:inline-flex">
                        Request a walkthrough
                    </TrackedLink>
                    <button
                        type="button"
                        className="btn btn-secondary px-3 xl:hidden"
                        aria-expanded={open}
                        aria-controls={menuId}
                        onClick={() => setOpen((v) => !v)}
                    >
                        {open ? 'Close' : 'Menu'}
                    </button>
                </div>
            </div>

            <nav id={menuId} aria-label="Main" hidden={!open} className="border-t border-line bg-paper xl:hidden">
                <ul className="container py-3">
                    {NAV.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                aria-current={isActive(item.href) ? 'page' : undefined}
                                className="block border-b border-line py-3 text-lg font-medium text-ink no-underline aria-[current=page]:text-pine-700"
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    <li className="grid gap-2 py-4 sm:grid-cols-2">
                        <TrackedLink event="walkthrough_click" href="/booking" className="btn btn-primary">
                            Request a walkthrough
                        </TrackedLink>
                        <Link href="/contact" className="btn btn-secondary">
                            Send a bid request
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
