import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/config';
import { TrackedLink } from './TrackedLink';
import { Parallax } from './motion/Parallax';
import { SplitHeading } from './motion/SplitHeading';
import { Magnetic } from './motion/Magnetic';
import { Reveal } from './motion/Reveal';

export function CtaBand({ title = 'Get the scope and price in writing' }: { title?: string }) {
    return (
        <section aria-labelledby="cta" className="surface-night grain relative overflow-hidden">
            <div aria-hidden className="absolute inset-0 -z-20">
                <Parallax className="h-full" amount={10}>
                    <Image src="/images/tower-lit.jpg" alt="" fill sizes="100vw" className="object-cover opacity-50" />
                </Parallax>
            </div>
            <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-full bg-night/60 lg:w-2/3" />
            <div aria-hidden className="bg-blueprint absolute inset-0 -z-10" />
            <div className="container py-28 lg:py-40">
                <p className="kicker kicker-light">Start with a walkthrough</p>
                <SplitHeading id="cta" text={title} className="mt-6 max-w-[18ch] text-5xl leading-[1] text-paper sm:text-6xl lg:text-[5.4rem]" />
                <Reveal delay={0.2} y={20}>
                    <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/80 sm:text-xl">
                        Book a {SITE.booking.minutes}-minute walkthrough at your site, or send a bid request with your scope and deadline. Prefer to talk? Call{' '}
                        <TrackedLink event="call_click" href={SITE.telHref} className="font-semibold text-paper underline decoration-copper-300 decoration-2">
                            {SITE.phone}
                        </TrackedLink>
                        .
                    </p>
                    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                        <Magnetic>
                            <TrackedLink event="walkthrough_click" href="/booking" className="btn btn-light btn-arrow w-full sm:w-auto">
                                Request a walkthrough
                            </TrackedLink>
                        </Magnetic>
                        <Magnetic>
                            <Link href="/contact" className="btn btn-ghost-light w-full sm:w-auto">
                                Send a bid request
                            </Link>
                        </Magnetic>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
