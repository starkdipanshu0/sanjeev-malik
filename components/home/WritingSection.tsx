import Image from "next/image";
import Link from "next/link";
import { ARTICLES, formatArticleDate, type Article } from "@/lib/articles";

/* Newest post first, at size with its diagram; the rest as a list beside it.
 * Only the site's own diagrams are shown: a post whose cover is a remote stock
 * photo is shown as text. Each block is one link (the title, stretched over
 * the block), so a reader can click anywhere on it. */

const Meta = ({ article }: { article: Article }) => {
    const date = formatArticleDate(article.date);
    return (
        <p className="ui text-[0.95rem] text-lead">
            <time dateTime={date.iso}>{date.label}</time>, {article.readTime}
        </p>
    );
};

const WritingSection = () => {
    const [lead, ...rest] = [...ARTICLES].sort((a, b) =>
        (formatArticleDate(b.date).iso ?? "").localeCompare(formatArticleDate(a.date).iso ?? "")
    );
    // A post's own diagrams live in /blogs/; anything else (the book cover) is
    // only its link preview and is not shown here.
    const leadHasDiagram = lead.image.startsWith("/blogs/");

    return (
        <section aria-labelledby="writing-title">
            <div className="shell section-y">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <h2 id="writing-title" className="display title-section text-graphite">
                        From the blog
                    </h2>
                    <Link href="/blogs" className="link text-[1.05rem]">
                        All posts
                    </Link>
                </div>

                <div className="mt-12 grid gap-y-12 border-t border-graphite pt-10 lg:grid-cols-12 lg:gap-x-10">
                    <article className="group relative lg:col-span-7">
                        {leadHasDiagram && (
                            <div className="mb-8 border border-rule bg-[#fdfdfd] p-4 sm:p-6">
                                {/* The diagrams are all about 2.3:1. A fixed frame keeps the
                                    space reserved while the image loads; contain never crops. */}
                                <div className="relative aspect-[23/10]">
                                    <Image
                                        src={lead.image}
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
