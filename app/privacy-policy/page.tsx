import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: `How ${SITE.name} collects and uses information sent through this website.`,
    alternates: { canonical: '/privacy-policy' },
};

const UPDATED = 'December 20, 2026';

export default function PrivacyPolicyPage() {
    return (
        <>
            <PageHero kicker="Legal" title="Privacy policy" lede={<p>Last updated {UPDATED}</p>} />
            <div className="container max-w-3xl py-16 lg:py-24">
                <div className="space-y-10 text-[17px] [&_h2]:text-2xl leading-relaxed [&_h2]:text-xl [&_p]:mt-2 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
                    <section>
                        <h2>What we collect</h2>
                        <p>
                            When you send a bid request we receive what you type: your name, company, your preferred email or phone number, city or ZIP code,
                            facility and service type, and any optional details such as schedule, deadline or scope notes. Please don’t send door codes, alarm
                            codes, patient information or confidential documents through the website.
                        </p>
                        <p>
                            When you book a walkthrough, Cal.com collects your booking details, including the site address, under its own privacy policy and
                            shares them with us.
                        </p>
                    </section>
                    <section>
                        <h2>How we use it</h2>
                        <ul>
                            <li>To reply to you, arrange a walkthrough and prepare a proposal.</li>
                            <li>To keep a record of inquiries and agreements for our business.</li>
                        </ul>
                    </section>
                    <section>
                        <h2>Who handles it</h2>
                        <p>
                            Requests are delivered to our inbox through Google services and may be stored in our lead database. The website is hosted by Vercel
                            behind Cloudflare. We don’t sell personal information or share it for advertising.
                        </p>
                    </section>
                    <section>
                        <h2>Measurement</h2>
                        <p>
                            If we measure how the website is used, we record only events such as “call button clicked” or “request sent”, with the page and
                            service involved. We don’t record names, contact details, addresses or what you type in the form.
                        </p>
                    </section>
                    <section>
                        <h2>Retention and your choices</h2>
                        <p>
                            We keep inquiry records as long as we need them to respond and for ordinary business records. To ask what we hold about you or to
                            have it deleted, email{' '}
                            <a className="link" href={`mailto:${SITE.email}`}>
                                {SITE.email}
                            </a>{' '}
                            or call{' '}
                            <a className="link" href={SITE.telHref}>
                                {SITE.phone}
                            </a>
                            .
                        </p>
                    </section>
                </div>
            </div>
        </>
    );
}
