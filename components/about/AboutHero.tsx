import Image from "next/image";
import { CONTACT, SOCIAL } from "@/lib/constants";

const ELSEWHERE = [
    { label: "LinkedIn", href: SOCIAL.linkedin, external: true },
    { label: "X (Twitter)", href: SOCIAL.x, external: true },
    { label: "Instagram", href: SOCIAL.instagram, external: true },
    { label: "Email", href: `mailto:${CONTACT.email}`, external: false },
];

/* The portrait is shown whole, in its own landscape shape (1600 x 1230), so
 * "THE GRAPHENE" on his T-shirt stays in frame. The name is stacked beside it.
 * Source order is name, photo, intro: on a phone the photo comes straight
 * after the name; on wide screens the photo spans both rows and the intro sits
 * level with its bottom edge. Where the text column is the taller one (around
 * 1024px), the photo stretches to match it and crops a little at the sides.
 * The longer story follows in "My story". */
const AboutHero = () => {
    return (
        <section aria-labelledby="about-title">
            <div className="shell page-top grid gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-0">
                <div className="lg:col-span-5 lg:row-start-1">
                    <h1 id="about-title" className="display title-page text-graphite">
                        <span className="block">Sanjeev</span>
                        <span className="block">Malik</span>
                    </h1>
                    <p className="headline mt-4 max-w-[16ch] text-[1.75rem] leading-[1.1] text-lead md:text-[2.25rem]">
                        Army doctor, endurance runner, author
                    </p>
                </div>

                <div className="relative aspect-[1600/1230] w-full overflow-hidden bg-shade lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:h-full lg:max-h-[calc(100svh-9rem)]">
                    <Image
                        src="/images/homeauther.jpeg"
                        alt="Sanjeev Malik smiling, in a black T-shirt printed with the words The Graphene"
                        fill
                        priority
                        sizes="(min-width: 82rem) 43rem, (min-width: 1024px) 55vw, 100vw"
                        className="object-cover"
                    />
                </div>

                <div className="lg:col-span-5 lg:row-start-2 lg:self-end lg:pt-6">
                    <p className="max-w-[32rem] text-[1.125rem] leading-relaxed text-lead">
                        I&rsquo;m a doctor in the Indian Army Medical Corps and have served with the Special Forces.
                        I&rsquo;ve won gold for India at the World Medical and Health Games, and I wrote{" "}
                        <em className="text-graphite">The Graphene Mentality</em> about the mindset that carried me
                        through both.
                    </p>
                    <ul aria-label="Find me on" className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[1.05rem] sm:gap-x-6">
                        {ELSEWHERE.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                    className="link"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default AboutHero;
