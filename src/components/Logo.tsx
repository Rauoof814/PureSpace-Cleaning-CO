// "Lit window" mark: a tower facade at night, one window still lit while the crew works.
// Unlit panes use currentColor so the mark works on dark and light grounds. Same geometry as the PNG icons.
const MARK_PANES = [0, 1, 2, 3, 4, 5].flatMap((r) => [0, 1, 2, 3].map((c) => ({ x: 11.5 + c * 4.5, y: 7 + r * 4.6, lit: r === 1 && c === 2 })));

export function LogoMark({ className = '', lit = '#e0a27c' }: { className?: string; lit?: string }) {
    return (
        <svg viewBox="9 4 22 32" className={className} aria-hidden focusable="false">
            <rect x="9.5" y="4.5" width="21" height="31" rx="0.8" fill="currentColor" opacity="0.12" />
            {MARK_PANES.map((p) => (
                <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width="3" height="3.2" rx="0.3" fill={p.lit ? lit : 'currentColor'} opacity={p.lit ? 1 : 0.45} />
            ))}
        </svg>
    );
}

export function Logo({ className = '', sub = true }: { className?: string; sub?: boolean }) {
    return (
        <span className={`inline-flex items-center gap-3 ${className}`}>
            <LogoMark className="h-11 w-[30px] shrink-0" />
            <span className="leading-none">
                <span className="block text-[17px] font-medium tracking-[-0.02em]" style={{ fontStretch: '112%' }}>
                    PureSpace
                </span>
                {sub && <span className="mt-1 block text-[11.5px] tracking-[0.01em] opacity-60">Cleaning Co.</span>}
            </span>
        </span>
    );
}
