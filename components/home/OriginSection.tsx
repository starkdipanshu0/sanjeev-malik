import Link from "next/link";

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

const STAGES = [
    {
        caption: "A pencil is a hexagon of wood around a core of graphite.",
        art: (
            <svg viewBox="0 0 200 160" className="h-auto w-full text-graphite" aria-hidden="true">
                <path d="M100 18 L166 56 L166 104 L100 142 L34 104 L34 56 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M100 32 L154 63 L154 97 L100 128 L46 97 L46 63 Z" fill="none" stroke="currentColor" strokeWidth="1" opacity=".35" />
                <circle cx="100" cy="80" r="17" fill="currentColor" />
            </svg>
        ),
    },
    {
        caption: "Graphite is sheets of carbon atoms, stacked and loosely held.",
        art: (
            <svg viewBox="0 0 200 160" className="h-auto w-full text-graphite" aria-hidden="true">
                <defs>
                    <LatticePattern id="lat-graphite" transform="matrix(1 0 -0.66 0.6 0 0) scale(.55)" />
                </defs>
                <Sheet y={-24} fill="lat-graphite" opacity={0.45} />
                <Sheet y={0} fill="lat-graphite" opacity={0.7} />
                <Sheet y={24} fill="lat-graphite" />
            </svg>
        ),
    },
    {
        caption: "Peel away one sheet and you hold graphene: one atom thick, about 200 times stronger than steel, and still able to bend.",
        art: (
            <svg viewBox="0 0 200 160" className="h-auto w-full text-beret" aria-hidden="true">
                <defs>
                    <LatticePattern id="lat-graphene" transform="matrix(1 0 -0.66 0.6 0 0) scale(.55)" />
                </defs>
                <Sheet y={8} fill="lat-graphene" />
            </svg>
        ),
    },
];

const OriginSection = () => {
    return (
        <section aria-labelledby="origin-title" className="bg-sheet">
            <div className="shell grid gap-y-12 section-y lg:grid-cols-12 lg:gap-x-10">
                <h2 id="origin-title" className="display title-section text-graphite lg:col-span-5">
                    It started with a pencil
                </h2>

                <div className="lg:col-span-7">
                    <blockquote className="border-l-2 border-beret pl-6 md:pl-8">
                        <p className="text-[1.35rem] italic leading-[1.55] text-graphite md:text-[1.6rem]">
                            The moment I woke up, I reached for my journal and the graphite pencil kept on my bedside table.
                            But this time, instead of writing in my notebook, I kept staring at my pencil, examining it for hours.
                        </p>
                        <footer className="mt-4 text-lead">
                            From{" "}
                            <Link href="/blogs/how-i-discovered-the-graphene-mentality" className="link">
                                How I discovered The Graphene Mentality
                            </Link>
                        </footer>
                    </blockquote>

                    <p className="mt-10 max-w-[38rem] pl-6 text-[1.125rem] leading-relaxed text-lead md:pl-8">
                        It was a Sunday morning in Bengaluru. Over the months that followed, through the 2020 lockdown, the
                        questions he had carried for years, about why we lose our resolve and give up on our dreams, turned out
                        to have an answer inside that pencil.
                    </p>
                </div>

                <ol className="grid gap-8 border-t border-rule pt-10 sm:grid-cols-3 sm:gap-8 sm:pt-12 lg:col-span-12">
                    {STAGES.map((stage) => (
                        <li key={stage.caption}>
                            <figure className="grid grid-cols-[6.5rem_1fr] items-center gap-5 sm:block">
                                <div className="w-full sm:max-w-[15rem]">{stage.art}</div>
                                <figcaption className="text-[1.05rem] leading-relaxed text-graphite sm:mt-5 sm:max-w-[22rem]">
                                    {stage.caption}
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
