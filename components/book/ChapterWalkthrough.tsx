/* The table of contents, set like the contents page of the book itself.
 * Every chapter is visible at once: twelve one-line summaries read faster
 * than twelve accordions. Chapter numbers are the book's own. */

interface Chapter {
    id: number;
    title: string;
    description: string;
    highlight: string;
    /** Where the chapter sits in the four-step method, if it does. */
    step?: string;
}

interface Part {
    numeral: string;
    title: string;
    chapters: Chapter[];
}

const CONTENTS: Part[] = [
    {
        numeral: "I",
        title: "Decoding the Graphene Mentality",
        chapters: [
            {
                id: 1,
                title: "What is the Graphene Mentality?",
                description: "Defining the core concept and its significance in modern life.",
                highlight: "The strongest materials are not just hard; they are structured.",
            },
            {
                id: 2,
                title: "Why do you need the Graphene Mentality?",
                description: "Understanding the necessity of resilience in a chaotic world.",
                highlight: "Survival is not enough; you must thrive.",
            },
        ],
    },
    {
        numeral: "II",
        title: "Leveraging the Graphene Mentality",
        chapters: [
            {
                id: 3,
                step: "Step 1: Plan",
                title: "Choose your goals through P2P",
                description: "A strategic approach to goal setting and planning.",
                highlight: "Planning without purpose is just a wish.",
            },
            {
                id: 4,
                step: "Step 2: Embark",
                title: "Firmness: the first atom",
                description: "Establishing the core strength required to begin the journey.",
                highlight: "Firmness provides the foundation for all growth.",
            },
            {
                id: 5,
                step: "Step 3: Endure",
                title: "Flexibility: the second atom",
                description: "Learning to bend without breaking under pressure.",
                highlight: "Rigidity is the enemy of endurance.",
            },
            {
                id: 6,
                step: "Step 3: Endure",
                title: "Resilience: the third atom",
                description: "The synthesis of firmness and flexibility.",
                highlight: "True resilience is dynamic, not static.",
            },
            {
                id: 7,
                step: "Step 4: Co-operate",
                title: "Team spirit: the fourth atom",
                description: "Harnessing the power of collaboration and collective strength.",
                highlight: "No atom stands alone in a lattice.",
            },
        ],
    },
    {
        numeral: "III",
        title: "Ignite and recharge",
        chapters: [
            {
                id: 8,
                step: "Ignite",
                title: "Communication skills",
                description: "Igniting the Graphene Mentality through effective connection.",
                highlight: "Words can forge or fracture the strongest bonds.",
            },
            {
                id: 9,
                step: "Recharge",
                title: "Fitness, diet and sleep",
                description: "Recharging the physical vessel to sustain mental toughness.",
                highlight: "A strong mind requires a powered body.",
            },
        ],
    },
    {
        numeral: "IV",
        title: "Power and protect",
        chapters: [
            {
                id: 10,
                step: "Power",
                title: "Powering the Graphene Mentality",
                description: "Sustaining momentum and long-term energy.",
                highlight: "Power is not possessed; it is generated.",
            },
            {
                id: 11,
                step: "Protect",
                title: "Protecting the Graphene Mentality",
                description: "Safeguarding your mindset against erosion and external threats.",
                highlight: "Your mentality is your most valuable asset.",
            },
            {
                id: 12,
                title: "Conclusion",
                description: "Summarizing the journey and looking forward.",
                highlight: "The end is just the beginning of your new structure.",
            },
        ],
    },
];

const ChapterWalkthrough = () => {
    return (
        <section id="contents" aria-labelledby="contents-title" className="scroll-mt-20">
            <div className="shell section-y">
                <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
                    <h2 id="contents-title" className="display title-section text-graphite lg:col-span-5">
                        What&rsquo;s inside
                    </h2>
                    <p className="max-w-[36rem] self-end text-[1.125rem] leading-relaxed text-lead lg:col-span-7">
                        Twelve chapters in four parts. Part II is the method itself: four steps, set out across chapters 3 to 7.
                    </p>
                </div>

                <div className="mt-14 space-y-14 md:mt-16 md:space-y-16">
                    {CONTENTS.map((part) => (
                        <div key={part.numeral} className="grid gap-y-6 border-t border-graphite pt-6 lg:grid-cols-12 lg:gap-x-10">
                            <h3 className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
                                <span className="ui block text-[1.05rem] text-beret">Part {part.numeral}</span>
                                <span className="headline mt-1 block text-[2rem] text-graphite md:text-[2.25rem]">{part.title}</span>
                            </h3>

                            <ol className="lg:col-span-7">
                                {part.chapters.map((chapter) => (
                                    <li
                                        key={chapter.id}
                                        className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-rule py-6 first:pt-1 md:grid-cols-[4rem_1fr]"
                                    >
                                        <span className="display text-[2rem] leading-none text-lead/60 tabular-nums md:text-[2.5rem]">
                                            {chapter.id}
                                        </span>
                                        <div>
                                            {chapter.step && (
                                                <p className="ui text-[0.95rem] text-beret">{chapter.step}</p>
                                            )}
                                            <h4 className="headline text-[1.6rem] text-graphite md:text-[1.75rem]">{chapter.title}</h4>
                                            <p className="mt-2 leading-relaxed text-lead">{chapter.description}</p>
                                            <p className="mt-2 italic leading-relaxed text-graphite">{chapter.highlight}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ChapterWalkthrough;
