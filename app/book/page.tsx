import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import BookHero from "@/components/book/BookHero";
import BookSynopsis from "@/components/book/BookSynopsis";
import ChapterWalkthrough from "@/components/book/ChapterWalkthrough";
import FreeChapterSignup from "@/components/book/FreeChapterSignup";
import { BuyPanel } from "@/components/BuyPanel";
import { SITE_URL } from "@/lib/constants";
import { getBook, getBookPage, type Book } from "@/lib/content";

/* Every word on this page is edited in Vlozi ("Book page" and "Book") and read
 * when the site is built. */
export async function generateMetadata(): Promise<Metadata> {
    const page = await getBookPage();
    return pageMetadata({ title: "The book", description: page.seoDescription, path: "/book", image: "book" });
}

/* Structured data so search engines can show the book with its author,
 * publisher and ISBN. The facts come from Vlozi ("Book"). */
const bookJsonLd = (book: Book) => ({
    "@context": "https://schema.org",
    "@type": "Book",
    name: `${book.title}: ${book.subtitle}`,
    alternativeHeadline: book.tagline,
    author: { "@type": "Person", name: "Lt Col Sanjeev Malik" },
    publisher: { "@type": "Organization", name: book.publisher },
    datePublished: "2025-09-10",
    inLanguage: "en",
    isbn: book.isbn,
    numberOfPages: Number(book.pages),
    image: `${SITE_URL}/images/book_cover_flat.jpg`,
    url: `${SITE_URL}/book`,
    workExample: [
        { "@type": "Book", bookFormat: "https://schema.org/Paperback", isbn: book.isbn, url: book.amazonPaperbackUrl },
        { "@type": "Book", bookFormat: "https://schema.org/EBook", url: book.amazonKindleUrl },
    ],
    sameAs: [book.publisherStoreUrl],
});

export default async function BookPage() {
    const [book, page] = await Promise.all([getBook(), getBookPage()]);
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd(book)) }}
            />
            <BookHero hero={page.hero} />
            <BookSynopsis why={page.why} />
            <ChapterWalkthrough contents={page.contents} />
            <FreeChapterSignup chapter={page.freeChapter} />
            <BuyPanel />
        </>
    );
}
