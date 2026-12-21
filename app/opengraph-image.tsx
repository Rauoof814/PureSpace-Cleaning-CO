import { ImageResponse } from 'next/og';
import { SITE, AREA_LIST } from '@/lib/config';

export const alt = `${SITE.name}: commercial cleaning in ${AREA_LIST}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Text-only share card: no client imagery, no claims.
export default function OgImage() {
    return new ImageResponse(
        (
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#0f2a24', color: '#faf7f2', padding: 72 }}>
                <div style={{ fontSize: 30, color: '#e0a27c', letterSpacing: 2 }}>{SITE.name.toUpperCase()}</div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08 }}>Commercial cleaning for Seattle-area offices and buildings.</div>
                    <div style={{ marginTop: 28, height: 2, width: 260, background: '#b0643a' }} />
                </div>
                <div style={{ fontSize: 30, color: '#cfe0d9' }}>
                    {`${AREA_LIST} · ${SITE.phone}`}
                </div>
            </div>
        ),
        size,
    );
}
