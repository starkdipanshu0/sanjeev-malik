import { LaunchQuote } from "@/components/home/PraiseSection";

const OUTCOMES = [
    "Cut through constant distractions",
    "Develop laser-sharp focus",
    "Build discipline anchored in a higher purpose",
    "Stay resilient and committed to your goals, even when motivation fades",
];

/* The book's own description, kept word for word, set as a reading column. */
const BookSynopsis = () => {
    return (
        <section aria-labelledby="synopsis-title" className="bg-sheet">
            <div className="shell section-y">
                <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
                    <h2 id="synopsis-title" className="display title-section text-graphite lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
                        Why this book
                    </h2>

                    <div className="lg:col-span-7">
                        <p className="max-w-[38rem] text-[1.5rem] leading-[1.45] text-graphite md:text-[1.75rem]">
                            Notifications never stop. Attention is scattered over too many things. Passion dilutes, purpose
                            fades, and dreams are quietly sabotaged.
                        </p>

                        <div className="mt-8 max-w-[38rem] space-y-5 text-[1.125rem] leading-relaxed text-lead">
                            <p>
                                In a world overwhelmed by distractions, Lt Col Sanjeev Malik, a Special Forces doctor and a
                                renowned endurance athlete, introduces <span className="text-graphite">The Graphene Mentality</span>.
                                More than a book, it is a practical guide for building unbreakable focus and mental strength.
                            </p>
                            <p>
                                He believes most people fail to pursue their passions not because they lack talent, but because
                                they lack a strong purpose and a disciplined mindset. The Graphene Mentality bridges that gap.
                                Through simple, actionable strategies and real-world insights, you will learn how to:
                            </p>
                        </div>

                        <ul className="mt-6 max-w-[38rem] border-t border-rule">
                            {OUTCOMES.map((item) => (
                                <li key={item} className="flex gap-4 border-b border-rule py-4 text-[1.125rem] text-graphite">
                                    <svg aria-hidden viewBox="0 0 16 16" className="mt-1.5 size-4 shrink-0 text-beret">
                                        <path d="M8 1.5 13.6 4.75v6.5L8 14.5 2.4 11.25v-6.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                                    </svg>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8 max-w-[38rem] space-y-5 text-[1.125rem] leading-relaxed text-lead">
                            <p>
                                This is not a book of theories. It is a practical roadmap for anyone who wants to take control of
                                their mind, strengthen willpower, and move steadily toward meaningful goals.
                            </p>
                            <p>
                                If you&rsquo;re tired of starting and stopping, feeling overwhelmed, or losing direction, this book
                                will help you build the mindset required to stay focused, consistent and committed.
                            </p>
                            <p className="text-[1.25rem] text-graphite">
                                Your dreams deserve your full attention. It&rsquo;s time to reclaim it.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-20 grid border-t border-rule pt-14 md:mt-24 lg:grid-cols-12 lg:gap-x-10">
                    <LaunchQuote className="lg:col-span-7 lg:col-start-6" />
                </div>
            </div>
        </section>
    );
};

export default BookSynopsis;
