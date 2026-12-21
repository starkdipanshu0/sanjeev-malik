import type { BookPage } from "@/lib/content";

/* The table of contents, set like the contents page of the book itself, from
 * Vlozi ("Book page"). Every chapter is visible at once: twelve one-line
 * summaries read faster than twelve accordions. Chapter numbers are the
 * book's own. */

const ChapterWalkthrough = ({ contents }: { contents: BookPage["contents"] }) => {
    return (
        <section id="contents" aria-labelledby="contents-title" className="scroll-mt-20">
            <div className="shell section-y">
                <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
                    <h2 id="contents-title" className="display title-section text-graphite lg:col-span-5">
                        {contents.heading}
                    </h2>
                    <p className="max-w-[36rem] self-end text-[1.125rem] leading-relaxed text-lead lg:col-span-7">
                        {contents.intro}
                    </p>
                </div>

                <div className="mt-14 space-y-14 md:mt-16 md:space-y-16">
                    {contents.parts.map((part) => (
                        <div key={part.numeral} className="grid gap-y-6 border-t border-graphite pt-6 lg:grid-cols-12 lg:gap-x-10">
                            <h3 className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
                                <span className="ui block text-[1.05rem] text-beret">Part {part.numeral}</span>
                                <span className="headline mt-1 block text-[2rem] text-graphite md:text-[2.25rem]">{part.title}</span>
                            </h3>

                            <ol className="lg:col-span-7">
                                {part.chapters.map((chapter) => (
                                    <li
                                        key={chapter.number}
                                        className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-rule py-6 first:pt-1 md:grid-cols-[4rem_1fr]"
                                    >
                                        <span className="display text-[2rem] leading-none text-lead/60 tabular-nums md:text-[2.5rem]">
                                            {chapter.number}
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
