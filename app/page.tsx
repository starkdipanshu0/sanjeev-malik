import HeroSection from "@/components/home/HeroSection";
import OriginSection from "@/components/home/OriginSection";
import MethodSection from "@/components/home/MethodSection";
import AuthorSection from "@/components/home/AuthorSection";
import PraiseSection from "@/components/home/PraiseSection";
import WritingSection from "@/components/home/WritingSection";
import SessionsSection from "@/components/home/SessionsSection";
import { BuyPanel } from "@/components/BuyPanel";
import { getBook, getHomePage, getSiteSettings } from "@/lib/content";

/* Every word on this page is edited in Vlozi (the "Home page", "Book" and
 * "Site settings" collections) and read when the site is built. */
export default async function Home() {
  const [home, book, site] = await Promise.all([getHomePage(), getBook(), getSiteSettings()]);
  return (
    <>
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
