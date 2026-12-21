'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { track, type TrackEvent } from '@/lib/track';

// Link (or plain <a> for tel:/mailto:/external) that reports a non-personal click event.
export function TrackedLink({ event, href, onClick, ...rest }: ComponentProps<'a'> & { event: TrackEvent; href: string }) {
    const handle = (e: React.MouseEvent<HTMLAnchorElement>) => {
        track(event);
        onClick?.(e);
    };
    if (href.startsWith('/')) return <Link href={href} onClick={handle} {...rest} />;
    return <a href={href} onClick={handle} {...rest} />;
}
