import Link from 'next/link';
import { SITE } from '@/lib/config';
import { TrackedLink } from './TrackedLink';

export function CtaBand({ title = 'Get the scope and price in writing' }: { title?: string }) {
    return (
        <section aria-labelledby="cta" className="bg-pine-900 text-paper">
            <div className="container flex flex-col gap-8 py-16 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                    <h2 id="cta" className="text-3xl text-paper sm:text-4xl">
                        {title}
                    </h2>
                    <p className="mt-4 text-lg text-pine-200">
                        Book a {SITE.booking.minutes}-minute walkthrough at your site, or send a bid request with your scope and deadline. Prefer to talk? Call{' '}
                        <TrackedLink event="call_click" href={SITE.telHref} className="font-semibold text-paper underline decoration-copper-300">
                            {SITE.phone}
                        </TrackedLink>
                        .
                    </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <TrackedLink event="walkthrough_click" href="/booking" className="btn btn-light">
                        Request a walkthrough
                    </TrackedLink>
                    <Link href="/contact" className="btn btn-ghost-light">
                        Send a bid request
                    </Link>
                </div>
            </div>
        </section>
    );
}
