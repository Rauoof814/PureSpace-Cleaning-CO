import { describe, it, expect } from 'vitest';

// WCAG 2.x relative luminance contrast for the palette's text/background pairs.
const lum = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
    const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
};

const PAIRS: [string, string, string][] = [
    ['ink on paper', '#14211d', '#f6f6f3'],
    ['muted on paper', '#4a5a55', '#f6f6f3'],
    ['muted on stone', '#4a5a55', '#ebebe5'],
    ['copper-700 eyebrow on paper', '#8f4d28', '#f6f6f3'],
    ['pine-700 link on paper', '#1f4d42', '#f6f6f3'],
    ['paper on pine-800 button', '#f6f6f3', '#163a32'],
    ['pine-200 on pine-900 band', '#cfe0d9', '#0f2a24'],
    ['pine-200 on pine-950 footer', '#cfe0d9', '#0b1f1a'],
    ['error red on white', '#a3261b', '#ffffff'],
    ['placeholder on white', '#6b6b66', '#ffffff'],
];

describe('colour contrast (WCAG AA 4.5:1 for body text)', () => {
    for (const [name, fg, bg] of PAIRS) {
        it(name, () => expect(ratio(fg, bg)).toBeGreaterThanOrEqual(4.5));
    }
    it('form field border meets 3:1 non-text contrast', () => expect(ratio('#8c8273', '#ffffff')).toBeGreaterThanOrEqual(3));
});
