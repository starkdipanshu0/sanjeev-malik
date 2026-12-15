import { PRESS } from "@/lib/constants";
import { PressList } from "@/components/PressList";

/* The one endorsement on record, from the book's launch, and the independent
 * coverage. Real headlines with dates and links, rather than a strip of
 * outlet logos or an unverifiable reader count. */
export const LaunchQuote = ({ className = "", compact = false }: { className?: string; compact?: boolean }) => (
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
                &ldquo;A thoughtful exploration of the strength, flexibility, and resilience of the human spirit.&rdquo;
            </p>
        </blockquote>
        <figcaption className="mt-6 max-w-[34rem] text-lead">
            <span className="text-graphite">Surgeon Vice Admiral Arti Sarin</span>, Director General of the Armed Forces
            Medical Services, launching the book at the Army Hospital (Research &amp; Referral), Delhi, October 2025.{" "}
            <a href={PRESS[0].href} target="_blank" rel="noopener noreferrer" className="link">
                Reported in The Tribune
            </a>
            .
        </figcaption>
    </figure>
);

const PraiseSection = () => {
    return (
        <section aria-labelledby="press-title" className="border-y border-rule bg-sheet">
            <div className="shell grid gap-y-14 section-y lg:grid-cols-12 lg:gap-x-10">
                <LaunchQuote className="lg:col-span-7" />

                <div className="lg:col-span-4 lg:col-start-9">
                    <h2 id="press-title" className="display text-[2.25rem] text-graphite">
                        In the press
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
