// Privacy-safe event hook. Sends only an event name plus non-personal properties (page path, service slug,
// error field names). No analytics vendor is installed yet; this forwards to one if the owner adds it
// (Plausible, gtag or a dataLayer), otherwise it does nothing.

export type TrackEvent =
    | 'call_click'
    | 'email_click'
    | 'walkthrough_click'
    | 'quote_start'
    | 'quote_sent'
    | 'quote_error'
    | 'scope_built'
    | 'scope_printed';

type Props = Record<string, string | number | boolean>;

export function track(event: TrackEvent, props: Props = {}) {
    if (typeof window === 'undefined') return;
    const data = { path: window.location.pathname, ...props };
    const w = window as unknown as {
        plausible?: (e: string, o: { props: Props }) => void;
        gtag?: (...a: unknown[]) => void;
        dataLayer?: unknown[];
    };
    w.plausible?.(event, { props: data });
    w.gtag?.('event', event, data);
    w.dataLayer?.push({ event, ...data });
    window.dispatchEvent(new CustomEvent('ps:track', { detail: { event, ...data } }));
}
