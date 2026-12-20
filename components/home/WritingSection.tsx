import Image from "next/image";
import Link from "next/link";
import { formatPostDate, getAllPosts, type Post } from "@/lib/blog";

/* Newest post first, at size with its picture; the rest as a list beside it.
 * Each block is one link (the title, stretched over the block), so a reader
 * can click anywhere on it. */

const Meta = ({ article }: { article: Post }) => {
    const date = formatPostDate(article.publishedAt);
    return (
        <p className="ui text-[0.95rem] text-lead">
            <time dateTime={date.iso}>{date.label}</time>, {article.readTime}
        </p>
    );
};

const WritingSection = async ({ heading }: { heading: string }) => {
    // Newest first; getAllPosts gives them oldest first, in series order.
    const [lead, ...rest] = [...(await getAllPosts())].reverse();
    if (!lead) return null;
    // Only a post's own picture is shown here; one without just has the text.
    const leadImage = lead.featuredImageUrl;

    return (
        <section aria-labelledby="writing-title">
            <div className="shell section-y">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <h2 id="writing-title" className="display title-section text-graphite">
                        {heading}
                    </h2>
                    <Link href="/blogs" className="link text-[1.05rem]">
                        All posts
                    </Link>
                </div>

                <div className="mt-12 grid gap-y-12 border-t border-graphite pt-10 lg:grid-cols-12 lg:gap-x-10">
                    <article className="group relative lg:col-span-7">
                        {leadImage && (
                            <div className="mb-8 border border-rule bg-[#fdfdfd] p-4 sm:p-6">
                                {/* The diagrams are all about 2.3:1. A fixed frame keeps the
                                    space reserved while the image loads; contain never crops. */}
                                <div className="relative aspect-[23/10]">
                                    <Image
                                        src={leadImage}
                                        alt=""
                                        fill
                                        sizes="(min-width: 1024px) 44rem, 100vw"
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        )}
                        <Meta article={lead} />
                        <h3 className="headline mt-2 max-w-[20ch] text-[2.25rem] text-graphite transition-colors group-hover:text-beret md:text-[3rem]">
                            <Link href={`/blogs/${lead.slug}`} className="after:absolute after:inset-0">
                                {lead.title}
                            </Link>
                        </h3>
                        <p className="mt-4 max-w-[38rem] text-[1.125rem] leading-relaxed text-lead">{lead.excerpt}</p>
                        <p aria-hidden className="link ui mt-5 inline-block text-[1.05rem]">
                            Read the post
                        </p>
                    </article>

                    <ul className="border-t border-rule lg:col-span-5 lg:border-t-0">
                        {rest.map((article) => (
                            <li
                                key={article.id}
                                className="group relative border-b border-rule py-8 last:border-b-0 lg:first:pt-0"
                            >
                                <Meta article={article} />
                                <h3 className="headline mt-2 text-[1.75rem] text-graphite transition-colors group-hover:text-beret md:text-[2rem]">
                                    <Link href={`/blogs/${article.slug}`} className="after:absolute after:inset-0">
                                        {article.title}
                                    </Link>
                                </h3>
                                <p className="mt-3 line-clamp-3 leading-relaxed text-lead">{article.excerpt}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default WritingSection;
