import type { ReactNode } from "react";
import { getBook, type Book } from "@/lib/content";
import { BookCover } from "@/components/BookCover";


/* The rupee sign sits outside the Latin set the page fonts load by default, so
 * printing it in Literata costs a second 90 KB font file on every page with
 * this panel. It is set in the reader's own serif font instead. */
const withRupee = (text: string): ReactNode =>
    text.split("\u20B9").flatMap((part, i) =>
        i === 0 ? [part] : [<span key={i} className="font-[Georgia,serif] leading-none">{"\u20B9"}</span>, part],
    );

/* The book facts and store links come from Vlozi ("Book"). */
const formatsOf = (book: Book) => [
    {
        name: "Paperback",
        note: withRupee(`${book.pages} pages. Printed price ${book.mrp}; stores often sell it for less.`),
        stores: [
            { label: "Buy on Amazon", href: book.amazonPaperbackUrl, primary: true },
            { label: `Buy from ${book.publisherStoreName}`, href: book.publisherStoreUrl, primary: false },
        ],
    },
    {
        name: "Kindle",
        note: book.kindleNote,
        stores: [{ label: "Buy the Kindle edition", href: book.amazonKindleUrl, primary: false }],
    },
];

/* min-w keeps the two paperback buttons the same width when a narrow column
 * stacks them. */
const BUTTON =
    "ui inline-flex h-12 min-w-[9rem] items-center justify-center rounded-sm px-5 text-[1.125rem] transition-colors";

/* Where to buy, in every format. Shared by the home page, the book page (as
 * #buy, the header's "Buy the book" target), the blog and Achievements. */
export const BuyPanel = async ({ id = "buy", title = "Get your copy" }: { id?: string; title?: string }) => {
    const book = await getBook();
    const formats = formatsOf(book);
    return (
        <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 bg-sheet">
            <div className="shell grid gap-y-10 section-y lg:grid-cols-12 lg:gap-x-10">
                <div className="lattice flex items-center justify-center bg-paper px-6 py-10 lg:col-span-5 lg:py-12">
                    <BookCover className="w-[9.5rem] sm:w-44 lg:w-[min(15rem,19vw)]" sizes="(min-width: 1024px) 240px, 176px" />
                </div>

                <div className="flex flex-col justify-center lg:col-span-7">
                    <h2 id={`${id}-title`} className="display title-section text-graphite">
                        {title}
                    </h2>
                    <p className="headline mt-3 text-[1.375rem] text-lead md:text-[1.5rem]">
                        {book.title}: {book.subtitle}
                    </p>

                    {/* Subgrid rows keep each format's name, note and buttons on the
                        same lines across the two columns, whatever the note length. */}
                    <div className="mt-8 grid border-t border-graphite sm:grid-cols-2 sm:grid-rows-[auto_auto_auto]">
                        {formats.map((format, i) => (
                            <div
                                key={format.name}
                                className={
                                    "grid content-start gap-y-2 py-6 sm:row-span-3 sm:grid-rows-subgrid " +
                                    (i === 0
                                        ? "border-b border-rule sm:border-b-0 sm:pr-6"
                                        : "sm:border-l sm:border-rule sm:pl-6")
                                }
                            >
                                <h3 className="headline text-[1.75rem] text-graphite">{format.name}</h3>
                                <p className="max-w-[22rem] text-lead">{format.note}</p>
                                <div className="mt-3 flex flex-wrap gap-3">
                                    {format.stores.map((store) => (
                                        <a
                                            key={store.href}
                                            href={store.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={
                                                store.primary
                                                    ? `${BUTTON} bg-beret text-white hover:bg-beret-deep`
                                                    : `${BUTTON} border border-graphite/30 text-graphite hover:border-graphite`
                                            }
                                        >
                                            {store.label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <dl className="grid gap-x-8 gap-y-4 border-t border-rule pt-6 text-[0.98rem] sm:grid-cols-3">
                        <div>
                            <dt className="ui text-lead">Publisher</dt>
                            <dd className="text-graphite">{book.publisher}</dd>
                        </div>
                        <div>
                            <dt className="ui text-lead">Published</dt>
                            <dd className="text-graphite">{book.published}</dd>
                        </div>
                        <div>
                            <dt className="ui text-lead">ISBN</dt>
                            <dd className="tabular-nums text-graphite">{book.isbn}</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    );
};
