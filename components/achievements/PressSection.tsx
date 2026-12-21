import { getPress } from "@/lib/content";
import { LaunchQuote } from "@/components/home/PraiseSection";

const ExternalIcon = () => (
    <svg aria-hidden viewBox="0 0 16 16" className="ml-1 inline size-[0.8em] align-[-0.05em]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6 3h7v7M13 3 4 12" />
    </svg>
);

/* Coverage on the Achievements page. The launch quote fills the column under
 * the heading; the articles are the evidence, so each names its outlet in
 * large type and says where the link goes. The home page shows the same
 * material in its own layout (PraiseSection), which this does not change.
 * The articles come from Vlozi ("Press coverage"). */
export const PressSection = async ({ heading }: { heading: string }) => {
    const press = await getPress();
    return (
        <section aria-labelledby="coverage-title">
            <div className="shell grid gap-y-12 section-y lg:grid-cols-12 lg:gap-x-10">
                <div className="lg:col-span-5">
                    <h2 id="coverage-title" className="display title-section text-graphite">
                        {heading}
                    </h2>
                    <LaunchQuote compact className="mt-10 max-w-[30rem]" />
                </div>

                <ul className="border-t border-graphite lg:col-span-7">
                    {press.map((item) => (
                        <li key={item.href} className="border-b border-rule">
                            <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group -mx-4 block px-4 py-6 transition-colors duration-150 hover:bg-sheet lg:-mx-6 lg:px-6"
                            >
                                <span className="flex items-baseline justify-between gap-x-6">
                                    <span className="headline text-[1.5rem] text-graphite md:text-[1.75rem]">
                                        {item.outlet}
                                    </span>
                                    <span className="ui shrink-0 text-[0.95rem] text-lead">{item.date}</span>
                                </span>
                                <span className="mt-2 block max-w-[36rem] text-[1.125rem] leading-snug text-graphite md:text-[1.2rem]">
                                    {item.headline}
                                </span>
                                <span className="ui mt-3 inline-block text-[1.05rem] text-lead transition-colors group-hover:text-beret">
                                    Read on {item.outlet}
                                    <ExternalIcon />
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};
