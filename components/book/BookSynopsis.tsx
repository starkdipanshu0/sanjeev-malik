import { LaunchQuote } from "@/components/home/PraiseSection";
import { RichText } from "@/components/RichText";
import type { BookPage } from "@/lib/content";

/* The book's own description, set as a reading column. The text comes from
 * Vlozi ("Book page"). */
const BookSynopsis = ({ why }: { why: BookPage["why"] }) => {
    return (
        <section aria-labelledby="synopsis-title" className="bg-sheet">
            <div className="shell section-y">
                <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
                    <h2 id="synopsis-title" className="display title-section text-graphite lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
                        {why.heading}
                    </h2>

                    <div className="lg:col-span-7">
                        <p className="max-w-[38rem] text-[1.5rem] leading-[1.45] text-graphite md:text-[1.75rem]">
                            {why.lead}
                        </p>

                        <RichText
                            html={why.beforeHtml}
                            className="mt-8 max-w-[38rem] text-[1.125rem] leading-relaxed text-lead [&_a]:link [&_em]:not-italic [&_em]:text-graphite [&_p+p]:mt-5"
                        />

                        <ul className="mt-6 max-w-[38rem] border-t border-rule">
                            {why.outcomes.map((item) => (
                                <li key={item} className="flex gap-4 border-b border-rule py-4 text-[1.125rem] text-graphite">
                                    <svg aria-hidden viewBox="0 0 16 16" className="mt-1.5 size-4 shrink-0 text-beret">
                                        <path d="M8 1.5 13.6 4.75v6.5L8 14.5 2.4 11.25v-6.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                                    </svg>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8 max-w-[38rem] space-y-5 text-[1.125rem] leading-relaxed text-lead">
                            {why.after.map((p) => (
                                <p key={p}>{p}</p>
                            ))}
                            <p className="text-[1.25rem] text-graphite">{why.closing}</p>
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
