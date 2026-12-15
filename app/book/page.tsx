import type { Metadata } from "next";
import BookHero from "@/components/book/BookHero";
import BookSynopsis from "@/components/book/BookSynopsis";
import ChapterWalkthrough from "@/components/book/ChapterWalkthrough";
import FreeChapterSignup from "@/components/book/FreeChapterSignup";
import { BuyPanel } from "@/components/BuyPanel";
import { AMAZON_KINDLE_URL, AMAZON_PAPERBACK_URL, BOOK, JAICO_URL, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
    title: "The book",
    description:
        "The Graphene Mentality by Lt Col Sanjeev Malik: a practical guide to focus, discipline and resilience in the age of distraction. Contents, a free first chapter, and where to buy.",
    alternates: { canonical: "/book" },
};

/* Structured data so search engines can show the book with its author,
 * publisher and ISBN. */
const bookJsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: `${BOOK.title}: ${BOOK.subtitle}`,
    alternativeHeadline: BOOK.tagline,
    author: { "@type": "Person", name: "Lt Col Sanjeev Malik" },
    publisher: { "@type": "Organization", name: BOOK.publisher },
    datePublished: "2025-09-10",
    inLanguage: "en",
    isbn: BOOK.isbn,
    numberOfPages: BOOK.pages,
    image: `${SITE_URL}/images/book_cover_flat.jpg`,
    url: `${SITE_URL}/book`,
    workExample: [
        { "@type": "Book", bookFormat: "https://schema.org/Paperback", isbn: BOOK.isbn, url: AMAZON_PAPERBACK_URL },
        { "@type": "Book", bookFormat: "https://schema.org/EBook", url: AMAZON_KINDLE_URL },
    ],
    sameAs: [JAICO_URL],
};

export default function BookPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }}
            />
            <BookHero />
            <BookSynopsis />
            <ChapterWalkthrough />
            <FreeChapterSignup />
            <BuyPanel />
        </>
    );
}
