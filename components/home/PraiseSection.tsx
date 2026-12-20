import { PressList } from "@/components/PressList";
import { getEndorsements } from "@/lib/content";

/* An endorsement on record and the independent coverage. Real headlines with
 * dates and links, rather than a strip of outlet logos or an unverifiable
 * reader count. Both come from Vlozi ("Endorsements" and "Press coverage");
 * the quote shown is the first in the list. */
export const LaunchQuote = async ({ className = "", compact = false }: { className?: string; compact?: boolean }) => {
    const [quote] = await getEndorsements();
    if (!quote) return null;
    return (
        <figure className={className}>
            <blockquote>
                {/* compact: for a five-column side column instead of a wide one. */}
                <p
                    className={
                        compact
                            ? "text-[1.6rem] italic leading-[1.3] text-graphite md:text-[2rem]"
                            : "text-[1.6rem] italic leading-[1.35] text-graphite md:text-[2.25rem] lg:text-[2.75rem]"
                    }
                >
                    &ldquo;{quote.quote}&rdquo;
                </p>
            </blockquote>
            <figcaption className="mt-6 max-w-[34rem] text-lead">
                <span className="text-graphite">{quote.name}</span>, {quote.context}
                {quote.sourceUrl && (
                    <>
                        {" "}
                        <a href={quote.sourceUrl} target="_blank" rel="noopener noreferrer" className="link">
                            {quote.sourceLabel ?? "Source"}
                        </a>
                        .
                    </>
                )}
            </figcaption>
        </figure>
    );
};

const PraiseSection = ({ heading }: { heading: string }) => {
    return (
        <section aria-labelledby="press-title" className="border-y border-rule bg-sheet">
            <div className="shell grid gap-y-14 section-y lg:grid-cols-12 lg:gap-x-10">
                <LaunchQuote className="lg:col-span-7" />

                <div className="lg:col-span-4 lg:col-start-9">
                    <h2 id="press-title" className="display text-[2.25rem] text-graphite">
                        {heading}
                    </h2>
                    <div className="mt-6">
                        <PressList />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PraiseSection;
