"use client";

import { useRef } from "react";
import { BookCover } from "@/components/BookCover";
import Link from "next/link";
import { GrapheneField } from "@/components/GrapheneField";
import { RichText } from "@/components/RichText";
import type { Book, HomePage } from "@/lib/content";
import { SIGNUP_OPEN } from "@/lib/constants";

/* The book lying on a sheet of graphene. The headline is the book's own
 * tagline, set in the cover's condensed capitals with the same worn, speckled
 * ink (the #worn SVG filter below). The text comes from Vlozi ("Home page"
 * and "Book"), passed in by the page. */
const HeroSection = ({ hero, book }: { hero: HomePage["hero"]; book: Book }) => {
    const bookRef = useRef<HTMLDivElement>(null);

    return (
        <section className="relative overflow-hidden border-b border-rule">
            {/* Speckled-ink filter, matching the printed cover. Applied to the h1 only. */}
            <svg aria-hidden="true" className="absolute size-0">
                <filter id="worn" x="0" y="0" width="100%" height="100%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="3" seed="7" result="noise" />
                    <feColorMatrix
                        in="noise"
                        type="matrix"
                        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -14 0 0 0 10.2"
                        result="specks"
                    />
                    <feComposite in="SourceGraphic" in2="specks" operator="in" />
                </filter>
            </svg>

            {/* On phones the sheet sits behind the book at the top; from lg it
                fills the section and fades out under the headline. */}
            <div className="absolute inset-x-0 top-0 h-[25rem] [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:inset-y-0 lg:h-auto lg:[mask-image:radial-gradient(ellipse_48%_62%_at_73%_50%,black_35%,transparent_100%)]">
                <GrapheneField strikeFrom={bookRef} />
            </div>

            <div className="shell relative grid items-center gap-y-10 pb-16 lg:min-h-[calc(100svh-4.5rem)] lg:max-h-[60rem] lg:grid-cols-12 lg:gap-x-10 lg:py-[clamp(2.5rem,6svh,4rem)]">
                <div className="order-1 flex h-[25rem] items-center justify-center lg:order-2 lg:col-span-5 lg:h-auto">
                    <BookCover
                        ref={bookRef}
                        priority
                        sizes="(min-width: 1024px) 336px, 240px"
                        className="w-[13.5rem] sm:w-60 lg:w-[min(21rem,30vw,calc((100svh-12rem)/1.6))]"
                    />
                </div>

                <div className="order-2 lg:order-1 lg:col-span-7">
                    <h1
                        className="display hero-title max-w-[11ch] text-graphite"
                        style={{ filter: "url(#worn)" }}
                    >
                        {book.tagline}
                    </h1>

                    <RichText
                        html={hero.introHtml}
                        className="mt-7 max-w-[34rem] text-[1.125rem] leading-relaxed text-lead md:text-[1.2rem] [&_a]:link [&_em]:font-medium [&_em]:not-italic [&_em]:text-graphite [&_strong]:font-medium [&_strong]:text-graphite"
                    />

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a
                            href={book.amazonPaperbackUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ui inline-flex h-14 items-center justify-center rounded-sm bg-beret px-7 text-[1.25rem] text-white transition-colors hover:bg-beret-deep"
                        >
                            {hero.buyButton}
                        </a>
                        {SIGNUP_OPEN.chapter && (
                            <Link
                                href="/book#free-chapter"
                                className="ui inline-flex h-14 items-center justify-center rounded-sm border border-graphite/30 px-7 text-[1.25rem] text-graphite transition-colors hover:border-graphite"
                            >
                                {hero.chapterButton}
                            </Link>
                        )}
                    </div>

                    <p className="mt-5 max-w-[34rem] text-[0.95rem] text-lead">
                        {book.pages}-page paperback, also on{" "}
                        <a href={book.amazonKindleUrl} target="_blank" rel="noopener noreferrer" className="text-graphite underline decoration-rule decoration-1 underline-offset-4 hover:decoration-beret">
                            Kindle
                        </a>{" "}
                        and direct from the publisher,{" "}
                        <a href={book.publisherStoreUrl} target="_blank" rel="noopener noreferrer" className="text-graphite underline decoration-rule decoration-1 underline-offset-4 hover:decoration-beret">
                            {book.publisherStoreName}
                        </a>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
