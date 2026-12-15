import Image from "next/image";
import Link from "next/link";

/* Facts only, each traceable: service from the publisher's bio, results from
 * the Ministry of Defence releases as reported in the press (see /achievements). */
const RECORD = [
    {
        term: "Service",
        detail: "15 years in the Indian Army Medical Corps, including a tenure with the Special Forces.",
    },
    {
        term: "Athletics",
        detail: "Five golds for India at the 42nd World Medical and Health Games in Colombia in 2023, and five more at the 43rd Games in France in 2024.",
    },
    {
        term: "Writing",
        detail: "The Graphene Mentality, published by Jaico in 2025.",
    },
];

const AuthorSection = () => {
    return (
        <section aria-labelledby="author-title">
            <div className="shell grid gap-y-12 section-y lg:grid-cols-12 lg:gap-x-10">
                <div className="lg:col-span-5">
                    <div className="relative aspect-[4/5] w-full max-w-[28rem] overflow-hidden bg-shade">
                        <Image
                            src="/images/IMG_7246.JPG.jpeg"
                            alt="Lt Col Sanjeev Malik in Army uniform and maroon beret, arms folded"
                            fill
                            sizes="(min-width: 1024px) 448px, 100vw"
                            className="object-cover object-top"
                        />
                    </div>
                </div>

                <div className="lg:col-span-7 lg:pt-4">
                    <h2 id="author-title" className="display title-section text-graphite">
                        Hi, I&rsquo;m Sanjeev Malik
                    </h2>
                    <div className="mt-8 max-w-[38rem] space-y-5 text-[1.125rem] leading-relaxed text-lead">
                        <p className="text-[1.3rem] leading-snug text-graphite">
                            I am an Indian Army doctor and have served with the elite Special Forces.
                        </p>
                        <p>
                            I&rsquo;m also an endurance athlete. Across every battlefield and challenge I have faced, I discovered
                            one truth: the human mind is far stronger and more adaptable than we think. That is what my book is about.
                        </p>
                    </div>

                    <dl className="mt-10 max-w-[38rem] border-t border-rule">
                        {RECORD.map((row) => (
                            <div key={row.term} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
                                <dt className="ui text-[1.05rem] text-lead">{row.term}</dt>
                                <dd className="text-graphite">{row.detail}</dd>
                            </div>
                        ))}
                    </dl>

                    <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[1.05rem]">
                        <Link href="/about#continue-reading" className="link">Read my story</Link>
                        <Link href="/achievements" className="link">See the medals and honours</Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AuthorSection;
