import HeroSection from "@/components/home/HeroSection";
import OriginSection from "@/components/home/OriginSection";
import MethodSection from "@/components/home/MethodSection";
import AuthorSection from "@/components/home/AuthorSection";
import PraiseSection from "@/components/home/PraiseSection";
import WritingSection from "@/components/home/WritingSection";
import SessionsSection from "@/components/home/SessionsSection";
import { BuyPanel } from "@/components/BuyPanel";

export default function Home() {
  return (
    <>
      <HeroSection />
      <OriginSection />
      <MethodSection />
      <AuthorSection />
      <PraiseSection />
      <WritingSection />
      <BuyPanel id="get-the-book" />
      <SessionsSection />
    </>
  );
}
