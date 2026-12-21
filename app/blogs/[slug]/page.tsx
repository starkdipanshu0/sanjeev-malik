import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { formatPostDate, getAllPosts, getPostBySlug } from "@/lib/blog";
import { ReadingProgressBar } from "@/components/articles/ReadingProgressBar";
import { ShareRow } from "@/components/articles/ShareRow";
import { BuyPanel } from "@/components/BuyPanel";
import { SITE_URL } from "@/lib/constants";
import { SHARE_IMAGES } from "@/lib/seo";
import { cn } from "@/lib/utils";

interface PageProps {
    params: Promise<{ slug: string }>;
}

/* A post with no picture of its own previews with the book cover. */
const FALLBACK_IMAGE = SHARE_IMAGES.book.url;

/* Share previews are cropped to about 1.91:1, which cuts the sides off a
 * wider picture. A 1200x630 copy saved as public/images/share/posts/<slug>.jpg
 * is shared instead when there is one; the post page keeps its own picture. */
const shareCopyOf = (slug: string) => {
    const url = `/images/share/posts/${slug}.jpg`;
    return existsSync(path.join(process.cwd(), "public", url)) ? url : null;
};

export async function generateStaticParams() {
    return (await getAllPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPostBySlug(slug);
    if (!post) return { title: "Post not found" };

    const title = post.seoTitle || post.title;
    const description = post.seoDescription || post.excerpt;
    const shareCopy = shareCopyOf(post.slug);
    const image = shareCopy ?? post.featuredImageUrl ?? FALLBACK_IMAGE;
    // Bare title only: the root layout's template appends the site name.
    return {
        title,
        description,
        alternates: { canonical: `/blogs/${post.slug}` },
        openGraph: {
            type: "article",
            title,
            description,
            url: `/blogs/${post.slug}`,
            publishedTime: post.publishedAt,
            authors: ["Lt Col Sanjeev Malik"],
            images: [{ url: image, alt: post.title, ...(shareCopy ? { width: 1200, height: 630 } : {}) }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
    };
}

export default async function ArticlePage({ params }: PageProps) {
    const { slug } = await params;
    const article = await getPostBySlug(slug);
    if (!article) notFound();

    // The posts are a series, so position, previous and next are real.
    const all = await getAllPosts();
    const position = all.findIndex((a) => a.id === article.id);
    const previous = position > 0 ? all[position - 1] : null;
    const next = position < all.length - 1 ? all[position + 1] : null;
    const date = formatPostDate(article.publishedAt);
    const image = article.featuredImageUrl ?? FALLBACK_IMAGE;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: article.title,
        description: article.excerpt,
        datePublished: date.iso,
        url: `${SITE_URL}/blogs/${article.slug}`,
        image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
        author: { "@type": "Person", name: "Sanjeev Malik", url: `${SITE_URL}/about` },
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <ReadingProgressBar targetId="article" />

            <article id="article">
                <header className="shell pt-12 md:pt-16">
                    <p className="ui text-[1.05rem] text-lead">
                        <Link href="/blogs" className="link">
                            Blog
                        </Link>
                    </p>

                    <h1 className="headline mt-6 max-w-[18ch] text-[2.75rem] leading-[0.98] text-graphite md:text-[4rem] xl:text-[4.75rem]">
                        {article.title}
                    </h1>

                    <div className="mt-8 flex items-center gap-4">
                        <Image
                            src="/images/sanjeev-malik-avatar.jpg"
                            alt=""
                            width={56}
                            height={56}
                            className="size-14 rounded-full"
                        />
                        <div>
                            <p className="ui text-[1.15rem] text-graphite">Lt Col Sanjeev Malik</p>
                            <p className="text-[0.95rem] text-lead">
                                <time dateTime={date.iso}>{date.label}</time>, {article.readTime}
                            </p>
                        </div>
                    </div>
                </header>

                <div className="shell mt-8 pb-20 md:mt-10 md:pb-28">
                    <div className="grid border-t border-graphite pt-8 md:pt-10 lg:grid-cols-12 lg:gap-x-10">
                        {/* The series, kept in view beside the text on wide screens. */}
                        <div className="hidden lg:col-span-4 lg:block">
                            <nav aria-labelledby="series-title" className="sticky top-28 max-w-[18rem]">
                                <h2 id="series-title" className="ui text-[1.05rem] text-lead">
                                    In this series
                                </h2>
                                <ol className="mt-4 border-t border-rule">
                                    {all.map((a) => {
                                        const current = a.id === article.id;
                                        return (
                                            <li key={a.id} className="border-b border-rule">
                                                <Link
                                                    href={`/blogs/${a.slug}`}
                                                    aria-current={current ? "page" : undefined}
                                                    className={cn(
                                                        "group -ml-4 block border-l-2 py-3 pl-4 transition-colors",
                                                        current ? "border-beret" : "border-transparent hover:border-rule"
                                                    )}
                                                >
                                                    <span
                                                        className={cn(
                                                            "headline block text-[1.2rem] leading-tight",
                                                            current ? "text-beret" : "text-graphite group-hover:text-beret"
                                                        )}
                                                    >
                                                        {a.title}
                                                    </span>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ol>
                            </nav>
                        </div>

                        <div className="min-w-0 lg:col-span-7 lg:col-start-6">
                            {/* Vlozi renders the body to HTML from what the author wrote in
                                the editor (escaped text, checked links); never reader input. */}
                            <div
                                className="article-body max-w-[42rem] text-[1.1875rem] leading-[1.75] text-graphite/90 md:text-[1.25rem]"
                                dangerouslySetInnerHTML={{ __html: article.content }}
                            />

                            <div className="mt-16 max-w-[42rem] border-t border-rule pt-8">
                                <ShareRow title={article.title} slug={article.slug} />
                            </div>

                            {/* Reading on is the main thing to do at the end of a post in a
                                series, so the next post gets the full width and its opening
                                line; going back is a quieter line under it. */}
                            {(previous || next) && (
                                <nav aria-label="More in this series" className="mt-12 max-w-[42rem] border-t border-graphite">
                                    {next ? (
                                        <Link
                                            href={`/blogs/${next.slug}`}
                                            className="group -mx-4 block px-4 py-8 transition-colors duration-150 hover:bg-sheet sm:-mx-6 sm:px-6"
                                        >
                                            <span className="ui block text-[1.05rem] text-lead">Next post</span>
                                            <span className="headline mt-2 block text-[2rem] leading-[1.05] text-graphite transition-colors group-hover:text-beret md:text-[2.5rem]">
                                                {next.title}
                                            </span>
                                            <span className="mt-3 line-clamp-2 block leading-relaxed text-lead">
                                                {next.excerpt}
                                            </span>
                                            <span aria-hidden className="link ui mt-4 inline-block text-[1.05rem] text-graphite">
                                                Read the next post
                                            </span>
                                        </Link>
                                    ) : (
                                        <p className="py-8 text-lead">
                                            This is the latest post in the series.{" "}
                                            <Link href="/blogs" className="link text-graphite">
                                                See all posts
                                            </Link>
                                        </p>
                                    )}
                                    {previous && (
                                        <Link
                                            href={`/blogs/${previous.slug}`}
                                            className="group flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-rule py-5"
                                        >
                                            <span className="ui text-[0.95rem] text-lead">Previous post</span>
                                            <span className="headline text-[1.25rem] leading-tight text-graphite transition-colors group-hover:text-beret">
                                                {previous.title}
                                            </span>
                                        </Link>
                                    )}
                                </nav>
                            )}

                            <section
                                aria-label="About the author"
                                className="mt-12 grid max-w-[42rem] grid-cols-[4.5rem_1fr] gap-x-5 border-t border-rule pt-8 sm:grid-cols-[5.5rem_1fr]"
                            >
                                <Image
                                    src="/images/sanjeev-malik-avatar.jpg"
                                    alt="Lt Col Sanjeev Malik in uniform"
                                    width={88}
                                    height={88}
                                    className="size-[4.5rem] rounded-full sm:size-[5.5rem]"
                                />
                                <div>
                                    <p className="headline text-[1.5rem] text-graphite">Lt Col Sanjeev Malik</p>
                                    <p className="mt-2 text-lead">
                                        An Army Medical Corps doctor who has served with the Special Forces and won
                                        gold for India at the World Medical and Health Games. He wrote{" "}
                                        <em>The Graphene Mentality</em> to set out the method behind it.
                                    </p>
                                    <Link href="/about" className="link ui mt-3 inline-block text-[1.05rem]">
                                        More about Sanjeev
                                    </Link>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </article>

            <BuyPanel title="The book behind the blog" />
        </>
    );
}
