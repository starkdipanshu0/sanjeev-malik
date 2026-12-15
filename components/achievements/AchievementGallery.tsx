import Image from "next/image";
import { cn } from "@/lib/utils";
import { VideoClip } from "./VideoClip";

type Media =
    | {
          kind: "photo";
          src: string;
          alt: string;
          /** Crop point inside the shared 3:2 frame, as a Tailwind object-position class. */
          focus?: string;
      }
    | { kind: "video"; src: string; poster: string; label: string };

type Honour = { when?: string; title: string; text: string; media: Media };

/* Newest first. Entries without a known date stay undated rather than get a
 * guessed year. The newest is shown large; the rest share one row.
 *
 * Every picture sits in the same 3:2 frame so the row lines up. The crop
 * points keep what matters in each: the book changing hands, the three faces
 * and the plaque in the Hooda photo (a portrait, so it loses the legs), and
 * both people and the on-screen question in the KBC clip. */
const HONOURS: Honour[] = [
    {
        when: "January 2026",
        title: "New Delhi World Book Fair",
        text: "Presented The Graphene Mentality to the Chief of the Army Staff at the fair.",
        media: {
            kind: "photo",
            src: "/achievements/IMG_7070.JPEG",
            alt: "Sanjeev Malik presenting a copy of The Graphene Mentality to the Chief of the Army Staff on stage at the New Delhi World Book Fair",
        },
    },
    {
        when: "2025",
        title: "Felicitated by the Chief of the Army Staff",
        text: "Honoured by General Upendra Dwivedi, PVSM, AVSM, Chief of the Army Staff.",
        media: {
            kind: "photo",
            src: "/achievements/WhatsApp Image 2026-01-20 at 11.03.47 AM.jpeg",
            alt: "Sanjeev Malik in uniform receiving a memento from the Chief of the Army Staff",
        },
    },
    {
        title: "Felicitated by Shri Bhupinder Singh Hooda",
        text: "Honoured by the former Chief Minister of Haryana, Sanjeev's home state.",
        media: {
            kind: "photo",
            src: "/achievements/WhatsApp Image 2026-01-20 at 11.03.45 AM.jpeg",
            alt: "Sanjeev Malik being presented with a plaque at a felicitation ceremony",
            focus: "object-[50%_12%]",
        },
    },
    {
        title: "A question on Kaun Banega Crorepati",
        text: "The quiz show asked its contestant to name the competition in whose 42nd edition Lt Col Sanjeev Malik won five gold medals.",
        media: {
            kind: "video",
            src: "/achievements/IMG_5471.MP4",
            poster: "/achievements/kbc-poster.jpg",
            label: "Clip from Kaun Banega Crorepati showing the question about Lt Col Sanjeev Malik",
        },
    },
];

const Frame = ({ media, sizes }: { media: Media; sizes: string }) =>
    media.kind === "photo" ? (
        <div className="relative aspect-[3/2] overflow-hidden bg-paper/5">
            <Image
                src={media.src}
                alt={media.alt}
                fill
                sizes={sizes}
                className={cn("object-cover", media.focus ?? "object-center")}
            />
        </div>
    ) : (
        <VideoClip src={media.src} poster={media.poster} label={media.label} sizes={sizes} />
    );

const AchievementGallery = () => {
    const [featured, ...rest] = HONOURS;

    return (
        <section aria-labelledby="honours-title" className="on-dark bg-graphite text-paper">
            <div className="shell section-y">
                <h2 id="honours-title" className="display title-section">
                    Honours
                </h2>

                <article className="mt-12 grid gap-y-6 border-t border-paper/25 pt-10 lg:grid-cols-12 lg:items-center lg:gap-x-10">
                    <div className="lg:col-span-7">
                        <Frame media={featured.media} sizes="(min-width: 1024px) 44rem, 100vw" />
                    </div>
                    <div className="lg:col-span-5">
                        {featured.when && <p className="ui text-[1.05rem] text-rose">{featured.when}</p>}
                        <h3 className="headline mt-1 text-[2rem] leading-[1.05] md:text-[2.5rem]">{featured.title}</h3>
                        <p className="mt-4 max-w-[28rem] text-[1.125rem] leading-relaxed text-paper/80">
                            {featured.text}
                        </p>
                    </div>
                </article>

                <ul className="mt-12 grid gap-x-6 gap-y-12 border-t border-paper/15 pt-10 md:grid-cols-3 lg:gap-x-10">
                    {rest.map((honour) => (
                        <li key={honour.title}>
                            <Frame
                                media={honour.media}
                                sizes="(min-width: 1024px) 24rem, (min-width: 768px) 33vw, 100vw"
                            />
                            {/* Side by side, the date line keeps its height when there is no
                                date, so the titles in the row start on the same line. Stacked
                                on a phone there is no row to line up with, so it collapses. */}
                            <p aria-hidden={!honour.when} className="ui mt-5 text-[1.05rem] text-rose md:min-h-[1.6rem]">
                                {honour.when}
                            </p>
                            <h3 className="headline mt-1 text-[1.5rem] leading-[1.1] lg:text-[1.75rem]">
                                {honour.title}
                            </h3>
                            <p className="mt-3 leading-relaxed text-paper/80">{honour.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default AchievementGallery;
