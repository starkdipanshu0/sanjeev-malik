import Link from "next/link";

/* A short dated record. The full version, with photographs and press
 * sources, is on /achievements. */
const MILESTONES = [
    {
        year: "2010",
        text: "Began representing India in international competition.",
    },
    {
        year: "2023",
        text: "Five gold medals at the 42nd World Medical and Health Games in Colombia, in the 800m, 1500m, 3000m, 5000m and cross-country.",
    },
    {
        year: "2024",
        text: "Five more golds at the 43rd World Medical and Health Games in Saint-Tropez, France.",
    },
    {
        year: "2025",
        text: "The Graphene Mentality published by Jaico and launched in Delhi by the Director General of the Armed Forces Medical Services. Felicitated by the Chief of the Army Staff, Gen Upendra Dwivedi.",
    },
    {
        year: "2026",
        text: "Presented the book to the Chief of the Army Staff at the New Delhi World Book Fair.",
    },
];

const AboutMilestones = () => {
    return (
        <section aria-labelledby="milestones-title">
            <div className="shell grid gap-y-10 section-y lg:grid-cols-12 lg:gap-x-10">
                <h2
                    id="milestones-title"
                    className="display title-section text-graphite lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
                >
                    Milestones
                </h2>

                <div className="lg:col-span-7">
                    <ol className="border-t border-graphite">
                        {MILESTONES.map((m) => (
                            <li
                                key={m.year}
                                className="grid grid-cols-[4.5rem_1fr] items-baseline gap-x-6 border-b border-rule py-5 sm:grid-cols-[6rem_1fr]"
                            >
                                <span className="headline text-[1.75rem] leading-none text-beret sm:text-[2rem]">
                                    {m.year}
                                </span>
                                <span className="text-[1.0625rem] leading-relaxed text-graphite">{m.text}</span>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-8 text-[1.05rem]">
                        <Link href="/achievements" className="link">
                            See the medals, honours and press coverage
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AboutMilestones;
