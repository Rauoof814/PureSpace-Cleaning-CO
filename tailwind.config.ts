import type { Config } from 'tailwindcss';

// Restrained palette: deep evergreen, warm whites, one quiet copper accent.
// Text pairs were checked for WCAG AA contrast (see tests/contrast.test.ts).
const config: Config = {
    content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
    theme: {
        container: { center: true, padding: { DEFAULT: '1.25rem', md: '2rem' }, screens: { '2xl': '1240px' } },
        extend: {
            colors: {
                ink: '#14211d',
                muted: '#4a5a55',
                paper: '#faf7f2',
                stone: '#f1ece3',
                line: '#ddd5c7',
                night: '#06120e',
                mist: '#a9bdb3',
                pine: { 950: '#0b1f1a', 900: '#0f2a24', 800: '#163a32', 700: '#1f4d42', 600: '#2c6556', 200: '#cfe0d9' },
                copper: { 700: '#8f4d28', 500: '#b0643a', 300: '#e0a27c' },
            },
            fontFamily: { sans: ['var(--font-sans)', 'system-ui', 'sans-serif'] },
            transitionTimingFunction: { expo: 'cubic-bezier(0.16, 1, 0.3, 1)' },
            maxWidth: { prose: '68ch' },
        },
    },
    plugins: [],
};

export default config;
