import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getAllPosts } from "@/lib/blog";
import { SeriesList } from "@/components/articles/SeriesList";
import { BuyPanel } from "@/components/BuyPanel";

export const metadata: Metadata = pageMetadata({
    title: "Blog",
    description:
        "Essays by Lt Col Sanjeev Malik on focus, discipline and resilience: the ideas behind The Graphene Mentality, written as a series.",
    path: "/blogs",
});

export default async function BlogsPage() {
    const articles = await getAllPosts();

    return (
        <>
            <section aria-labelledby="blog-title">
                <div className="shell page-top">
                    <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
                        <h1 id="blog-title" className="display title-page text-graphite lg:col-span-5">
                            Blog
                        </h1>
                        <div className="max-w-[36rem] lg:col-span-7 lg:self-end">
                            <p className="text-[1.25rem] leading-normal text-graphite md:text-[1.4rem]">
                                Where the idea behind the book came from, what it is, and why it matters.
                            </p>
                            <p className="mt-4 text-lead">
                                The posts build on each other, so they are listed in the order they were written and read best from the top.
                            </p>
                        </div>
                    </div>

                    <div className="mt-8">
                        <SeriesList articles={articles} full />
                    </div>
                </div>
            </section>

            <BuyPanel title="The book behind the blog" />
        </>
    );
}
