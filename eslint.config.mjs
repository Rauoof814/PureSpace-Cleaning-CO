// ESLint 9 flat config. eslint-config-next 15 still ships the legacy format, so load it through FlatCompat.
import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
    { ignores: ['.next/**', 'node_modules/**', '.open-next/**', '.vercel/**', 'next-env.d.ts'] },
    ...compat.extends('next/core-web-vitals'),
];

export default config;
