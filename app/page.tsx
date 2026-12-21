import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import OriginSection from "@/components/home/OriginSection";
import MethodSection from "@/components/home/MethodSection";
import AuthorSection from "@/components/home/AuthorSection";
import PraiseSection from "@/components/home/PraiseSection";
import WritingSection from "@/components/home/WritingSection";
import SessionsSection from "@/components/home/SessionsSection";
import { BuyPanel } from "@/components/BuyPanel";
import { getBook, getHomePage, getSiteSettings, type Book, type SiteSettings } from "@/lib/content";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
    alternates: { canonical: "/" },
};

const absolute = (src: string) => (src.startsWith("http") ? src : `${SITE_URL}${src}`);

/* Structured data so search engines can connect the site, the author and the
 * book. The facts come from the same Vlozi collections as the page. */
const homeJsonLd = (book: Book, site: SiteSettings, authorPhoto: string) => ({
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: "The Graphene Mentality",
            publisher: { "@id": `${SITE_URL}/#author` },
        },
        {
            "@type": "Person",
            "@id": `${SITE_URL}/#author`,
            name: "Sanjeev Malik",
            alternateName: "Lt Col (Dr) Sanjeev Malik",
            honorificPrefix: "Lt Col",
            jobTitle: "Army doctor and author",
            url: `${SITE_URL}/about`,
            image: absolute(authorPhoto),
            sameAs: site.social.map((s) => s.href),
        },
        {
            "@type": "Book",
            "@id": `${SITE_URL}/book#book`,
            name: `${book.title}: ${book.subtitle}`,
            author: { "@id": `${SITE_URL}/#author` },
            isbn: book.isbn,
            url: `${SITE_URL}/book`,
            image: `${SITE_URL}/images/book_cover_flat.jpg`,
        },
    ],
});

/* Every word on this page is edited in Vlozi (the "Home page", "Book" and
 * "Site settings" collections) and read when the site is built. */
export default async function Home() {
    const [home, book, site] = await Promise.all([getHomePage(), getBook(), getSiteSettings()]);
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd(book, site, home.author.photo)) }}
            />
            <HeroSection hero={home.hero} book={book} />
            <OriginSection origin={home.origin} />
            <MethodSection method={home.method} />
            <AuthorSection author={home.author} />
            <PraiseSection heading={home.pressHeading} />
            <WritingSection heading={home.blogHeading} />
            <BuyPanel id="get-the-book" />
            <SessionsSection sessions={home.sessions} contact={site} />
        </>
    );
}
