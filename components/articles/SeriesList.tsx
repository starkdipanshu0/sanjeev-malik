import Link from "next/link";
import { formatArticleDate, type Article } from "@/lib/articles";
import { cn } from "@/lib/utils";

/* The posts build on each other (how the idea was found, what it is, why
 * you need it), so the blog page lists them in the order they were written.
 * `full` shows whole excerpts. */
export const SeriesList = ({ articles, full = false }: { articles: Article[]; full?: boolean }) => {
    return (
        <ol className="border-t border-graphite">
            {articles.map((article) => {
                const date = formatArticleDate(article.date);
                return (
                    <li key={article.id} className="border-b border-rule">
                        {/* The whole row is the link, so the whole row lights up on hover.
                            The highlight reaches a little past the text on both sides,
                            into the page margin, so the words keep their place. */}
                        <Link
                            href={`/blogs/${article.slug}`}
                            className="group -mx-4 grid gap-x-10 gap-y-3 px-4 py-6 transition-colors duration-150 hover:bg-sheet lg:-mx-6 lg:grid-cols-12 lg:px-6"
                        >
                            <span className="lg:col-span-5">
                                <span className="headline block text-[2rem] text-graphite transition-colors group-hover:text-beret md:text-[2.5rem]">
                                    {article.title}
                                </span>
                            </span>
                            {/* Beside the title only when there is room; under it below that.
                                Starts on column 6, the same line as the page intro. */}
                            <span className="lg:col-span-7">
                                <span className={cn("block max-w-[36rem] leading-relaxed text-lead", !full && "line-clamp-3")}>
                                    {article.excerpt}
                                </span>
                                <span className="ui mt-3 block text-[0.95rem] text-lead">
                                    <time dateTime={date.iso}>{date.label}</time>, {article.readTime}
                                </span>
                            </span>
                        </Link>
                    </li>
                );
            })}
        </ol>
    );
};
