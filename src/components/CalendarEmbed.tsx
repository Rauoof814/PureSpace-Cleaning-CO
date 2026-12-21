'use client';

import { useState } from 'react';
import { track } from '@/lib/track';

// The third-party calendar loads only when asked for; the direct link beside it always works.
export function CalendarEmbed({ url }: { url: string }) {
    const [show, setShow] = useState(false);
    if (!show) {
        return (
            <div className="flex min-h-[280px] flex-col items-start justify-center rounded-lg border border-line bg-white p-6 sm:p-8">
                <h2 className="text-xl">Pick a time on this page</h2>
                <p className="mt-2 text-muted">Loads the Cal.com scheduler here, from Cal.com’s servers.</p>
                <button
                    type="button"
                    className="btn btn-secondary mt-5"
                    onClick={() => {
                        track('walkthrough_click', { via: 'embed' });
                        setShow(true);
                    }}
                >
                    Show available times
                </button>
            </div>
        );
    }
    return (
        <iframe
            src={url}
            title="Book a walkthrough on Cal.com"
            className="h-[760px] w-full rounded-lg border border-line bg-white"
            loading="lazy"
        />
    );
}
