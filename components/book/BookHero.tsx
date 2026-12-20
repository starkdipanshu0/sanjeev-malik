import { BookCover } from "@/components/BookCover";
import { getBook } from "@/lib/content";

/* The cover lies on a still, pencilled lattice. (The interactive sheet is
 * kept for the home page; it is the site's one moving moment.) Title and store
 * links come from Vlozi ("Book"). */
const BookHero = async () => {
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
                    <p className="ui mt-4 text-[1.125rem] text-graphite lg:mt-[clamp(0.75rem,2.2svh,1.25rem)]">By Lt Col Sanjeev Malik</p>

                    <p className="mt-8 max-w-[36rem] text-[1.25rem] leading-relaxed text-graphite lg:mt-[clamp(1rem,3.4svh,2rem)]">
                        What if your breakthrough moment came not from a life coach or a guru, but from a pencil?
                    </p>
                    <p className="mt-4 max-w-[36rem] text-[1.125rem] leading-relaxed text-lead">
                        An Army Medical Corps officer finds, in the graphite of an ordinary pencil, a model for a mind that is
                        firm, flexible, resilient and bonded to the people around it. This book is the practical method that
                        came out of it.
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:mt-[clamp(1.25rem,3.8svh,2.25rem)]">
                        <a
                            href={book.amazonPaperbackUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ui inline-flex h-14 items-center justify-center rounded-sm bg-beret px-7 text-[1.25rem] text-white transition-colors hover:bg-beret-deep"
                        >
                            Buy the paperback
                        </a>
                        <a
                            href={book.amazonKindleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ui inline-flex h-14 items-center justify-center rounded-sm border border-graphite/30 px-7 text-[1.25rem] text-graphite transition-colors hover:border-graphite"
                        >
                            Buy for Kindle
                        </a>
                    </div>
                    <p className="mt-5 text-[0.95rem] text-lead">
                        Not sure yet?{" "}
                        <a href="#free-chapter" className="link">Read chapter 1 free</a>, or see{" "}
                        <a href="#contents" className="link">what&rsquo;s inside</a>.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default BookHero;
