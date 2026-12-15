/* The story in Sanjeev's own words. The home page's short bio links here
 * (#continue-reading), so the anchor must stay on this section. */

const MINDSET = [
    "A mindset that makes you fearless enough to pursue bold decisions.",
    "A mindset that keeps you focused and disciplined to do the hard but necessary work every day.",
    "A mindset that helps you grow consistently.",
    "And a mindset that makes you resilient enough to rise stronger after every failure.",
];

const AboutDescription = () => {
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
                    My story
                </h2>

                <div className="max-w-[40rem] space-y-6 text-[1.125rem] leading-[1.75] text-graphite/90 md:text-[1.1875rem] lg:col-span-7">
                    <p className="text-[1.3rem] leading-snug text-graphite md:text-[1.45rem]">
                        I am an Indian Army doctor and have served with the elite Special Forces. I&rsquo;m the author of{" "}
                        <em>The Graphene Mentality</em>.
                    </p>
                    <p>
                        I&rsquo;m also an endurance athlete, and won five gold medals in athletics for India at the 42nd
                        World Medical and Health Games, widely regarded as the Olympics for healthcare professionals.
                    </p>
                    <p>
                        Across every battlefield and challenge I have faced, I discovered one powerful truth: the human
                        mind is far stronger and more adaptable than we think.
                    </p>
                    <p>
                        My journey taught me that real success doesn&rsquo;t come from talent, genetics or intelligence
                        alone. It comes from the right mindset.
                    </p>

                    <ul className="border-t border-rule">
                        {MINDSET.map((line) => (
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

                    <p>
                        This realisation inspired me to write my book,{" "}
                        <em>The Graphene Mentality: In the Age of Distraction</em>.
                    </p>
                    <p>
                        Just like graphene, the world&rsquo;s strongest yet most flexible material, I believe our minds
                        too can become unbreakable, yet adaptable enough to thrive in any situation.
                    </p>
                    <p>
                        Through my work, I share practical strategies to build focus, discipline and mental resilience:
                        the qualities needed to perform in every field, from academics and entrepreneurship to sport and
                        the arts.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AboutDescription;
