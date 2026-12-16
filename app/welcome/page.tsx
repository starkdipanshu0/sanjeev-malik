import type { Metadata } from "next";
import Link from "next/link";
import { CHAPTER_ONE_PDF } from "@/lib/constants";

/* Where Vlozi sends a reader once they confirm their email (the workspace's
 * "page after confirming"). Everyone who subscribes, from the footer or the
 * book page, gets chapter 1 here. Not linked anywhere and kept out of search. */
export const metadata: Metadata = {
    title: "You're subscribed",
    description: "Thanks for confirming. Your free first chapter of The Graphene Mentality is ready.",
    robots: { index: false, follow: false },
};

export default function WelcomePage() {
    return (
        <div className="shell grid gap-y-8 pt-16 pb-28 md:pt-24 md:pb-36 lg:grid-cols-12 lg:gap-x-10">
            <h1 className="display title-page text-graphite lg:col-span-5">You&rsquo;re in</h1>
            <div className="max-w-[34rem] lg:col-span-7 lg:self-end">
                <p className="text-[1.25rem] leading-normal text-graphite">
                    Thanks for confirming. The weekly letter will come to this address: one idea on focus, discipline
                    or resilience. Unsubscribe from any letter.
                </p>

                <div className="mt-10 border border-rule bg-sheet p-6 md:p-8">
                    <p className="ui text-[1rem] text-lead">Your free chapter</p>
                    <p className="headline mt-2 text-[1.75rem] leading-tight text-graphite md:text-[2rem]">
                        What is the Graphene Mentality?
                    </p>
                    <p className="mt-3 leading-relaxed text-lead">
                        Chapter 1 of <em>The Graphene Mentality</em>, the idea the rest of the book builds on.
                    </p>
                    <a
                        href={CHAPTER_ONE_PDF}
                        download
                        className="ui mt-6 inline-flex h-12 items-center justify-center rounded-sm bg-beret px-7 text-[1.125rem] text-white transition-colors hover:bg-beret-deep"
                    >
                        Download chapter 1 (PDF)
                    </a>
                </div>

                <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[1.05rem]">
                    <li>
                        <Link href="/book" className="link">
                            Get the whole book
                        </Link>
                    </li>
                    <li>
                        <Link href="/blogs" className="link">
                            Read the blog
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    );
}
