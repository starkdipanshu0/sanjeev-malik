import { PIB_RELEASES } from "@/lib/constants";
import { getPress } from "@/lib/content";

/* Results from the Ministry of Defence releases on PIB, which each Games links
 * to first; the press coverage of the same results follows. The 2024 column
 * gives the category rather than a list of events, so nothing is invented. */
const GAMES = [
    {
        year: "2023",
        name: "42nd World Medical and Health Games",
        where: "Colombia, November 2023",
        golds: 5,
        events: ["800m", "1500m", "3000m", "5000m", "Cross-country"],
        note: null,
        summary: "Five gold medals, at distances from 800m to cross-country.",
        release: PIB_RELEASES.games2023,
        sources: ["Outlook India", "The News Minute"],
    },
    {
        year: "2024",
        name: "43rd World Medical and Health Games",
        where: "Saint-Tropez, France, 16 to 23 June 2024",
        golds: 5,
        events: [],
        note: "Over‑35 category",
        summary: "Five more gold medals.",
        release: PIB_RELEASES.games2024,
        sources: ["The Daily Pioneer"],
    },
];

/* One medal's slot: wide enough for its label, narrow enough that five fit a phone. */
const SLOT = "flex w-16 shrink-0 flex-col items-center sm:w-[4.5rem]";

/* One gold medal: the graphene hexagon used across the site. */
const Mark = () => (
    <svg aria-hidden viewBox="0 0 24 24" className="size-10 text-beret sm:size-11">
        <path d="M12 1.5 21.1 6.75v10.5L12 22.5 2.9 17.25V6.75Z" fill="currentColor" />
    </svg>
);

/* "Also reported by" links come from Vlozi ("Press coverage"), matched by outlet name. */
const HistoricVictory = async () => {
    const press = await getPress();
    return (
        <section aria-labelledby="track-title" className="border-y border-rule bg-sheet">
            <div className="shell section-y">
                <div className="grid gap-y-4 lg:grid-cols-12 lg:items-end lg:gap-x-10">
                    <h2 id="track-title" className="display title-section text-graphite lg:col-span-5">
                        On the track
                    </h2>
                    <p className="max-w-[30rem] text-[1.125rem] text-lead lg:col-span-7 lg:pb-2">
                        Representing India in international competition since 2010.
                    </p>
                </div>

                {/* The two Games side by side so the years compare at a glance. */}
                <ol className="mt-12 grid border-t border-graphite md:grid-cols-2">
                    {GAMES.map((games, i) => (
                        <li
                            key={games.year}
                            className={
                                i === 0
                                    ? "flex flex-col py-10 md:pr-10"
                                    : "flex flex-col border-t border-rule py-10 md:border-t-0 md:border-l md:pl-10"
                            }
                        >
                            <p className="display text-[3rem] text-beret sm:text-[3.5rem]">{games.year}</p>
                            <h3 className="headline mt-3 text-[1.75rem] leading-[1.1] text-graphite md:text-[2rem]">
                                {games.name}
                            </h3>
                            <p className="ui mt-1 text-[1.05rem] text-lead">{games.where}</p>

                            {/* The medals as one tight cluster. Both clusters take the same
                                height side by side (2023 has a two-line label) so the
                                summaries under them line up across the columns. */}
                            <div className="mt-8 md:min-h-[5.75rem]">
                                {games.events.length > 0 ? (
                                    <ul aria-label="Gold medals" className="flex gap-x-1">
                                        {games.events.map((event) => (
                                            <li key={event} className={`${SLOT} gap-y-2 text-center`}>
                                                <Mark />
                                                <span className="ui text-[0.9rem] leading-tight text-graphite sm:text-[1rem]">
                                                    {event}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <>
                                        <div aria-hidden className="flex gap-x-1">
                                            {Array.from({ length: games.golds }, (_, n) => (
                                                <span key={n} className={SLOT}>
                                                    <Mark />
                                                </span>
                                            ))}
                                        </div>
                                        {games.note && (
                                            <p className="ui mt-2 text-[0.9rem] text-graphite sm:text-[1rem]">{games.note}</p>
                                        )}
                                    </>
                                )}
                            </div>

                            <p className="mt-6 text-[1.125rem] text-graphite">{games.summary}</p>

                            {/* Pushed to the bottom so both columns' sources line up. */}
                            {/* The official release on its own line, the press under it, so
                                both columns' sources take the same two lines. */}
                            <p className="mt-auto pt-6 text-[0.95rem] text-lead">
                                <a
                                    href={games.release.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={games.release.title}
                                    className="link text-graphite"
                                >
                                    Ministry of Defence release on PIB
                                </a>
                            </p>
                            <p className="mt-1 text-[0.95rem] text-lead">
                                Also reported by{" "}
                                {press.filter((p) => games.sources.includes(p.outlet)).map((s, n, all) => (
                                    <span key={s.href}>
                                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="link">
                                            {s.outlet}
                                        </a>
                                        {n < all.length - 2 ? ", " : n === all.length - 2 ? " and " : "."}
                                    </span>
                                ))}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default HistoricVictory;
