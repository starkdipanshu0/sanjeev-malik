import { BookCover } from "@/components/BookCover";
import { RichText } from "@/components/RichText";
import { getBook, type BookPage } from "@/lib/content";
import { SIGNUP_OPEN } from "@/lib/constants";

/* The cover lies on a still, pencilled lattice. (The interactive sheet is
 * kept for the home page; it is the site's one moving moment.) Title and store
 * links come from Vlozi ("Book"), the rest of the text from "Book page". */
const BookHero = async ({ hero }: { hero: BookPage["hero"] }) => {
    const book = await getBook();
    return (
        <section className="border-b border-rule">
            <div className="shell grid gap-y-10 pb-16 pt-8 md:pb-20 md:pt-12 lg:grid-cols-12 lg:gap-x-10 lg:py-[clamp(2rem,5svh,5rem)]">
                <div className="lattice flex items-center justify-center px-6 py-12 lg:col-span-5 lg:py-[clamp(2.5rem,6svh,4rem)]">
                    <BookCover
                        priority
                        sizes="(min-width: 1024px) 320px, 240px"
                        className="w-[12.5rem] sm:w-60 lg:w-[min(20rem,26vw,calc((100svh-16rem)/1.6))]"
                    />
                </div>

                <div className="flex flex-col justify-center lg:col-span-7">
                    <h1 className="display title-page text-graphite">{book.title}</h1>
                    <p className="headline mt-3 text-[1.75rem] text-lead md:text-[2.25rem] lg:text-[clamp(1.875rem,4.4svh,2.25rem)]">
                        {book.subtitle}
                    </p>
                    <p className="ui mt-4 text-[1.125rem] text-graphite lg:mt-[clamp(0.75rem,2.2svh,1.25rem)]">{hero.byline}</p>

                    <p className="mt-8 max-w-[36rem] text-[1.25rem] leading-relaxed text-graphite lg:mt-[clamp(1rem,3.4svh,2rem)]">
                        {hero.question}
                    </p>
                    <p className="mt-4 max-w-[36rem] text-[1.125rem] leading-relaxed text-lead">
                        {hero.intro}
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:mt-[clamp(1.25rem,3.8svh,2.25rem)]">
                        <a
                            href={book.amazonPaperbackUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ui inline-flex h-14 items-center justify-center rounded-sm bg-beret px-7 text-[1.25rem] text-white transition-colors hover:bg-beret-deep"
                        >
                            {hero.paperbackButton}
                        </a>
                        <a
                            href={book.amazonKindleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ui inline-flex h-14 items-center justify-center rounded-sm border border-graphite/30 px-7 text-[1.25rem] text-graphite transition-colors hover:border-graphite"
                        >
                            {hero.kindleButton}
                        </a>
                    </div>
                    {/* Points at the free chapter, so it waits for that form. */}
                    {SIGNUP_OPEN.chapter && (
                        <RichText html={hero.notSureHtml} className="mt-5 text-[0.95rem] text-lead [&_a]:link" />
                    )}
                </div>
            </div>
        </section>
    );
};

export default BookHero;
