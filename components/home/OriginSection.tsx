import { SiteLink } from "@/components/SiteLink";
import type { HomePage } from "@/lib/content";

/* Honeycomb tile, shared by the graphite and graphene drawings below. */
const LatticePattern = ({ id, transform }: { id: string; transform: string }) => (
    <pattern id={id} width="20.78" height="36" patternUnits="userSpaceOnUse" patternTransform={transform}>
        <path
            d="M10.39 0v6M10.39 6L0 12M10.39 6l10.39 6M0 12v12M20.78 12v12M0 24l10.39 6M20.78 24l-10.39 6M10.39 30v6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
        />
    </pattern>
);

/* A sheet seen at an angle: a parallelogram filled with the lattice. */
const Sheet = ({ y, fill, opacity = 1 }: { y: number; fill: string; opacity?: number }) => (
    <g transform={`translate(0 ${y})`} opacity={opacity}>
        <path d="M40 40 L200 40 L160 100 L0 100 Z" fill={`url(#${fill})`} />
        <path d="M40 40 L200 40 L160 100 L0 100 Z" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </g>
);

/* The three drawings, in story order. Their captions come from Vlozi. */
const ART = [
    (
        <svg key="pencil" viewBox="0 0 200 160" className="h-auto w-full text-graphite" aria-hidden="true">
            <path d="M100 18 L166 56 L166 104 L100 142 L34 104 L34 56 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M100 32 L154 63 L154 97 L100 128 L46 97 L46 63 Z" fill="none" stroke="currentColor" strokeWidth="1" opacity=".35" />
            <circle cx="100" cy="80" r="17" fill="currentColor" />
        </svg>
    ),
    (
        <svg key="graphite" viewBox="0 0 200 160" className="h-auto w-full text-graphite" aria-hidden="true">
            <defs>
                <LatticePattern id="lat-graphite" transform="matrix(1 0 -0.66 0.6 0 0) scale(.55)" />
            </defs>
            <Sheet y={-24} fill="lat-graphite" opacity={0.45} />
            <Sheet y={0} fill="lat-graphite" opacity={0.7} />
            <Sheet y={24} fill="lat-graphite" />
        </svg>
    ),
    (
        <svg key="graphene" viewBox="0 0 200 160" className="h-auto w-full text-beret" aria-hidden="true">
            <defs>
                <LatticePattern id="lat-graphene" transform="matrix(1 0 -0.66 0.6 0 0) scale(.55)" />
            </defs>
            <Sheet y={8} fill="lat-graphene" />
        </svg>
    ),
];

const OriginSection = ({ origin }: { origin: HomePage["origin"] }) => {
    return (
        <section aria-labelledby="origin-title" className="bg-sheet">
            <div className="shell grid gap-y-12 section-y lg:grid-cols-12 lg:gap-x-10">
                <h2 id="origin-title" className="display title-section text-graphite lg:col-span-5">
                    {origin.heading}
                </h2>

                <div className="lg:col-span-7">
                    <blockquote className="border-l-2 border-beret pl-6 md:pl-8">
                        <p className="text-[1.35rem] italic leading-[1.55] text-graphite md:text-[1.6rem]">
                            {origin.quote}
                        </p>
                        <footer className="mt-4 text-lead">
                            From{" "}
                            <SiteLink href={origin.quoteLink} className="link">
                                {origin.quoteSource}
                            </SiteLink>
                        </footer>
                    </blockquote>

                    <p className="mt-10 max-w-[38rem] pl-6 text-[1.125rem] leading-relaxed text-lead md:pl-8">
                        {origin.text}
                    </p>
                </div>

                <ol className="grid gap-8 border-t border-rule pt-10 sm:grid-cols-3 sm:gap-8 sm:pt-12 lg:col-span-12">
                    {ART.map((art, i) => (
                        <li key={i}>
                            <figure className="grid grid-cols-[6.5rem_1fr] items-center gap-5 sm:block">
                                <div className="w-full sm:max-w-[15rem]">{art}</div>
                                <figcaption className="text-[1.05rem] leading-relaxed text-graphite sm:mt-5 sm:max-w-[22rem]">
                                    {origin.captions[i]}
                                </figcaption>
                            </figure>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default OriginSection;
