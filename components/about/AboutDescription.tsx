import { RichText } from "@/components/RichText";
import type { AboutPage } from "@/lib/content";

/* The story in Sanjeev's own words, from Vlozi ("About page"). The home page's
 * short bio links here (#continue-reading), so the anchor must stay on this
 * section. */

const AboutDescription = ({ story }: { story: AboutPage["story"] }) => {
    return (
        <section
            id="continue-reading"
            aria-labelledby="story-title"
            className="scroll-mt-20 border-y border-rule bg-sheet"
        >
            <div className="shell grid gap-y-10 section-y lg:grid-cols-12 lg:gap-x-10">
                <h2
                    id="story-title"
                    className="display title-section text-graphite lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
                >
                    {story.heading}
                </h2>

                <div className="max-w-[40rem] space-y-6 text-[1.125rem] leading-[1.75] text-graphite/90 md:text-[1.1875rem] lg:col-span-7">
                    <RichText
                        html={story.leadHtml}
                        className="text-[1.3rem] leading-snug text-graphite md:text-[1.45rem] [&_a]:link"
                    />
                    {story.before.map((p) => (
                        <p key={p}>{p}</p>
                    ))}

                    <ul className="border-t border-rule">
                        {story.mindset.map((line) => (
                            <li key={line} className="flex gap-4 border-b border-rule py-4 text-graphite">
                                <svg aria-hidden viewBox="0 0 16 16" className="mt-[0.4em] size-4 shrink-0 text-beret">
                                    <path
                                        d="M8 1.5 13.6 4.75v6.5L8 14.5 2.4 11.25v-6.5Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                    />
                                </svg>
                                {line}
                            </li>
                        ))}
                    </ul>

                    <RichText html={story.afterHtml} className="[&_a]:link [&_p+p]:mt-6" />
                </div>
            </div>
        </section>
    );
};

export default AboutDescription;
