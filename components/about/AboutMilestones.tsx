import Link from "next/link";

import type { Milestone } from "@/lib/content";

/* A short dated record, from Vlozi ("Milestones"). The full version, with
 * photographs and press sources, is on /achievements. */
const AboutMilestones = ({ heading, link, milestones }: { heading: string; link: string; milestones: Milestone[] }) => {
    return (
        <section aria-labelledby="milestones-title">
            <div className="shell grid gap-y-10 section-y lg:grid-cols-12 lg:gap-x-10">
                <h2
                    id="milestones-title"
                    className="display title-section text-graphite lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
                >
                    {heading}
                </h2>

                <div className="lg:col-span-7">
                    <ol className="border-t border-graphite">
                        {milestones.map((m) => (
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
                            {link}
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AboutMilestones;
