'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { SITE } from '@/lib/config';
import { TrackedLink } from './TrackedLink';

export const NAV = [
    { label: 'Services', href: '/services' },
    { label: 'Industries', href: '/industries' },
    { label: 'Service area', href: '/service-area' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const menuId = useId();
    const { scrollY } = useScroll();

    // Slide away while reading down the page; return as soon as the visitor scrolls up.
    useMotionValueEvent(scrollY, 'change', (y) => {
        const prev = scrollY.getPrevious() ?? 0;
        setScrolled(y > 24);
        setHidden(y > 320 && y > prev && !open);
    });

    useEffect(() => setOpen(false), [pathname]);
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        document.documentElement.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.documentElement.style.overflow = '';
        };
    }, [open]);

    const isActive = (href: string) => pathname === href || pathname?.startsWith(href + '/');

    return (
        <motion.header
            className={`sticky top-0 z-40 text-paper transition-[background-color,border-color] duration-500 ${
                scrolled || open ? 'border-b border-paper/10 bg-night/80 backdrop-blur-xl' : 'border-b border-transparent bg-night'
            }`}
            animate={{ y: hidden ? '-100%' : '0%' }}
            transition={{ duration: 0.5, ease: EASE }}
            onFocusCapture={() => setHidden(false)}
        >
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-paper focus:px-4 focus:py-2 focus:text-night">
                Skip to content
            </a>
            <div className="container flex h-16 items-center justify-between gap-3 lg:h-[76px]">
                <Link href="/" className="group flex min-w-0 items-center gap-3 no-underline" aria-label={`${SITE.name} home`}>
                    <Image src="/brand/mark-96.png" alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-md ring-1 ring-paper/15 transition-transform duration-500 ease-expo group-hover:rotate-[-6deg]" priority />
                    <span className="min-w-0 leading-tight">
                        <span className="block whitespace-nowrap text-[15px] font-semibold tracking-tight text-paper sm:text-base" style={{ fontStretch: '115%' }}>
                            PureSpace<span className="hidden min-[420px]:inline"> Cleaning Co.</span>
                        </span>
                        <span className="hidden whitespace-nowrap text-xs text-mist sm:block">Commercial cleaning, Puget Sound</span>
                    </span>
                </Link>

                <nav aria-label="Main" className="hidden xl:block">
                    <ul className="flex items-center gap-1 rounded-full border border-paper/10 bg-paper/[0.04] p-1">
                        {NAV.map((item) => (
                            <li key={item.href} className="relative">
                                {isActive(item.href) && (
                                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-paper/10" transition={{ duration: 0.5, ease: EASE }} />
                                )}
                                <Link
                                    href={item.href}
                                    aria-current={isActive(item.href) ? 'page' : undefined}
                                    className="relative block whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-medium text-paper/80 no-underline transition-colors hover:text-paper aria-[current=page]:text-paper"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex shrink-0 items-center gap-2">
                    <TrackedLink event="call_click" href={SITE.telHref} className="btn btn-ghost-light min-h-[44px] px-3.5 sm:px-5" aria-label={`Call ${SITE.phone}`}>
                        <svg aria-hidden width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                        </svg>
                        <span className="hidden whitespace-nowrap sm:inline">{SITE.phone}</span>
                    </TrackedLink>
                    <TrackedLink event="walkthrough_click" href="/booking" className="btn btn-light hidden min-h-[44px] whitespace-nowrap md:inline-flex">
                        Request a walkthrough
                    </TrackedLink>
                    <button
                        type="button"
                        className="btn btn-ghost-light min-h-[44px] px-4 xl:hidden"
                        aria-expanded={open}
                        aria-controls={menuId}
                        onClick={() => setOpen((v) => !v)}
                    >
                        <span aria-hidden className="relative block h-3 w-4">
                            <span className={`absolute left-0 h-[2px] w-4 bg-current transition-transform duration-500 ease-expo ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
                            <span className={`absolute left-0 h-[2px] w-4 bg-current transition-transform duration-500 ease-expo ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
                        </span>
                        {open ? 'Close' : 'Menu'}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        id={menuId}
                        aria-label="Main"
                        className="surface-night bg-blueprint absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto lg:h-[calc(100dvh-76px)] xl:hidden"
                        initial={{ clipPath: 'inset(0 0 100% 0)' }}
                        animate={{ clipPath: 'inset(0 0 0% 0)' }}
                        exit={{ clipPath: 'inset(0 0 100% 0)' }}
                        transition={{ duration: 0.7, ease: EASE }}
                    >
                        <motion.ul className="container py-8" initial="hidden" animate="show" transition={{ staggerChildren: 0.06, delayChildren: 0.2 }}>
                            {NAV.map((item) => (
                                <motion.li key={item.href} variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
                                    <Link
                                        href={item.href}
                                        aria-current={isActive(item.href) ? 'page' : undefined}
                                        className="flex items-baseline gap-4 border-b border-paper/10 py-4 text-4xl font-semibold text-paper no-underline aria-[current=page]:text-copper-300 sm:text-5xl"
                                        style={{ fontStretch: '118%' }}
                                    >
                                        {item.label}
                                    </Link>
                                </motion.li>
                            ))}
                            <motion.li className="grid gap-3 py-8 sm:grid-cols-2" variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6 } } }}>
                                <TrackedLink event="walkthrough_click" href="/booking" className="btn btn-light">
                                    Request a walkthrough
                                </TrackedLink>
                                <Link href="/contact" className="btn btn-ghost-light">
                                    Send a bid request
                                </Link>
                                <p className="text-sm text-mist sm:col-span-2">
                                    Call <a href={SITE.telHref} className="font-semibold text-paper">{SITE.phone}</a>. Office hours Mon–Fri 8–6, Sat–Sun 9–4 Pacific.
                                </p>
                            </motion.li>
                        </motion.ul>
                    </motion.nav>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
