import Image from 'next/image';
import { Breadcrumbs } from './Breadcrumbs';
import { SplitHeading } from './motion/SplitHeading';
import { Parallax } from './motion/Parallax';
import { Reveal } from './motion/Reveal';

type Props = {
    title: string;
    kicker?: string;
    lede?: React.ReactNode;
    crumbs?: { name: string; path: string }[];
    image?: { src: string; alt: string };
    children?: React.ReactNode;
};

/** Dark opening section shared by inner pages: blueprint grid, word-by-word title, optional photo. */
export function PageHero({ title, kicker, lede, crumbs, image, children }: Props) {
    return (
        <section className="surface-night grain overflow-hidden">
            <div aria-hidden className="bg-blueprint absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
            <div className={`container grid gap-10 pb-16 pt-10 lg:pb-24 lg:pt-14 ${image ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end' : ''}`}>
                <div className="max-w-4xl">
                    {crumbs && <Breadcrumbs items={crumbs} tone="light" />}
                    {kicker && <p className="kicker kicker-light mt-10">{kicker}</p>}
                    <SplitHeading as="h1" onLoad text={title} className={`${kicker ? 'mt-5' : 'mt-10'} text-[2.6rem] leading-[1.02] text-paper sm:text-6xl lg:text-[4.6rem]`} />
                    {lede && (
                        <Reveal delay={0.35} y={20}>
                            <div className="mt-7 max-w-2xl text-lg leading-relaxed text-paper/75 sm:text-xl">{lede}</div>
                        </Reveal>
                    )}
                    {children && (
                        <Reveal delay={0.5} y={20}>
                            <div className="mt-9">{children}</div>
                        </Reveal>
                    )}
                </div>
                {image && (
                    <Parallax className="aspect-[4/5] max-h-[520px] w-full rounded-2xl ring-1 ring-paper/10" amount={8}>
                        <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                    </Parallax>
                )}
            </div>
        </section>
    );
}
