import Image from "next/image";
import Link from "next/link";
import type { HomePage } from "@/lib/content";

/* The text and photo come from Vlozi ("Home page"). */
const AuthorSection = ({ author }: { author: HomePage["author"] }) => {
    return (
        <section aria-labelledby="author-title">
            <div className="shell grid gap-y-12 section-y lg:grid-cols-12 lg:gap-x-10">
                <div className="lg:col-span-5">
                    <div className="relative aspect-[4/5] w-full max-w-[28rem] overflow-hidden bg-shade">
                        <Image
                            src={author.photo}
                            alt={author.photoAlt}
                            fill
                            sizes="(min-width: 1024px) 448px, 100vw"
                            className="object-cover object-top"
                        />
                    </div>
                </div>

                <div className="lg:col-span-7 lg:pt-4">
                    <h2 id="author-title" className="display title-section text-graphite">
                        {author.heading}
                    </h2>
                    <div className="mt-8 max-w-[38rem] space-y-5 text-[1.125rem] leading-relaxed text-lead">
                        <p className="text-[1.3rem] leading-snug text-graphite">{author.lead}</p>
                        {author.bio.map((para) => (
                            <p key={para}>{para}</p>
                        ))}
                    </div>

                    <dl className="mt-10 max-w-[38rem] border-t border-rule">
                        {author.facts.map((row) => (
                            <div key={row.label} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
                                <dt className="ui text-[1.05rem] text-lead">{row.label}</dt>
                                <dd className="text-graphite">{row.detail}</dd>
                            </div>
                        ))}
                    </dl>

                    <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[1.05rem]">
                        <Link href="/about#continue-reading" className="link">{author.storyLink}</Link>
                        <Link href="/achievements" className="link">{author.honoursLink}</Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AuthorSection;
