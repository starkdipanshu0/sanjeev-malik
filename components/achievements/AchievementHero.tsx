import Image from "next/image";
import { PIB_RELEASES } from "@/lib/constants";

const RELEASE = PIB_RELEASES.games2023;

/* The flag-and-medals photo is the page's strongest evidence, so it runs as a
 * wide band under the title instead of a boxed portrait (which is also how the
 * About page opens). The band is cropped to the flag, his face and the medals,
 * and on large screens its height follows the window so the title, photo and
 * caption share the first screen. It never drops below 25rem: any shorter
 * and the crop loses either the flag or the medals. */
export const AchievementHero = () => {
    return (
        <section aria-labelledby="achievements-title">
            <div className="shell page-top">
                {/* The statement is the page title: the nav and the browser tab already
                    say "Achievements", so a separate label above it only repeated that. */}
                <h1
                    id="achievements-title"
                    className="headline max-w-[52rem] text-[2.25rem] leading-[1.05] text-balance text-graphite md:text-[3rem]"
                >
                    Ten gold medals for India in 2023&nbsp;and&nbsp;2024, and the honours that followed.
                </h1>

                <figure className="mt-8 lg:mt-10">
                    <div className="relative aspect-[4/3] overflow-hidden bg-shade md:aspect-auto md:h-[clamp(25rem,calc(100svh-20rem),34rem)]">
                        <Image
                            src="/images/author.jpg"
                            alt="Sanjeev Malik on a running track holding the Indian flag overhead, with his gold medals around his neck"
                            fill
                            priority
                            sizes="(min-width: 82rem) 75rem, 100vw"
                            className="object-cover object-[50%_25%]"
                        />
                    </div>
                    <figcaption className="mt-4 text-lead">
                        {/* The claim is the Ministry's, so it links to the Ministry's own release. */}
                        Colombia, November 2023. The Ministry of Defence said he was the only athlete to win five golds
                        at those Games.{" "}
                        <a
                            href={RELEASE.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={RELEASE.title}
                            className="link"
                        >
                            Read the Ministry&rsquo;s release on PIB
                        </a>
                        .
                    </figcaption>
                </figure>
            </div>
        </section>
    );
};
