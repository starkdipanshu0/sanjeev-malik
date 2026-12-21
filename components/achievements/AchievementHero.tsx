import Image from "next/image";
import type { AchievementsPage } from "@/lib/content";

/* The flag-and-medals photo is the page's strongest evidence, so it runs as a
 * wide band under the title instead of a boxed portrait (which is also how the
 * About page opens). The band is cropped to the flag, his face and the medals,
 * and on large screens its height follows the window so the title, photo and
 * caption share the first screen. It never drops below 25rem: any shorter
 * and the crop loses either the flag or the medals. The text and photo come
 * from Vlozi ("Achievements page"). */
export const AchievementHero = ({ page }: { page: AchievementsPage }) => {
    return (
        <section aria-labelledby="achievements-title">
            <div className="shell page-top">
                {/* The statement is the page title: the nav and the browser tab already
                    say "Achievements", so a separate label above it only repeated that. */}
                <h1
                    id="achievements-title"
                    className="headline max-w-[52rem] text-[2.25rem] leading-[1.05] text-balance text-graphite md:text-[3rem]"
                >
                    {page.headline}
                </h1>

                <figure className="mt-8 lg:mt-10">
                    <div className="relative aspect-[4/3] overflow-hidden bg-shade md:aspect-auto md:h-[clamp(25rem,calc(100svh-20rem),34rem)]">
                        <Image
                            src={page.photo}
                            alt={page.photoAlt}
                            fill
                            priority
                            fetchPriority="high"
                            sizes="(min-width: 82rem) 75rem, 100vw"
                            className="object-cover object-[50%_25%]"
                        />
                    </div>
                    <figcaption className="mt-4 text-lead">
                        {/* The claim is the Ministry's, so it links to the Ministry's own release. */}
                        {page.caption}{" "}
                        <a
                            href={page.captionLink.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={page.captionLink.title}
                            className="link"
                        >
                            {page.captionLink.text}
                        </a>
                        .
                    </figcaption>
                </figure>
            </div>
        </section>
    );
};
