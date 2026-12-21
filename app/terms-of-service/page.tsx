import type { Metadata } from 'next';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
    title: 'Terms of Service',
    description: `Terms for using the ${SITE.name} website and submitting requests.`,
    alternates: { canonical: '/terms-of-service' },
};

const UPDATED = 'December 20, 2026';

export default function TermsOfServicePage() {
    return (
        <div className="container max-w-3xl py-10 lg:py-14">
            <h1 className="text-4xl">Terms of service</h1>
            <p className="mt-2 text-sm text-muted">Last updated {UPDATED}</p>
            <div className="mt-8 space-y-8 leading-relaxed [&_h2]:text-xl [&_p]:mt-2">
                <section>
                    <h2>Using this website</h2>
                    <p>Please don’t misuse the website, attempt unauthorized access, or submit false or harmful information.</p>
                </section>
                <section>
                    <h2>Information on this site</h2>
                    <p>
                        Service descriptions, sample scopes and checklists are general examples. They are not offers, quotes or records of work for any client.
                        Scope, schedule and price are set only in a written proposal or agreement after we have reviewed your site.
                    </p>
                </section>
                <section>
                    <h2>Requests and walkthroughs</h2>
                    <p>
                        Sending a request or booking a walkthrough does not create a cleaning agreement or reserve cleaning time. Cleaning outside your business hours
                        is available by arrangement and depends on site requirements and availability.
                    </p>
                </section>
                <section>
                    <h2>Limitation of liability</h2>
                    <p>
                        To the extent permitted by law, {SITE.name} is not liable for indirect damages arising from use of this website. Service work is governed by
                        the written agreement for that work.
                    </p>
                </section>
                <section>
                    <h2>Contact</h2>
                    <p>
                        Questions: <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a> or{' '}
                        <a className="link" href={SITE.telHref}>{SITE.phone}</a>.
                    </p>
                </section>
            </div>
        </div>
    );
}
