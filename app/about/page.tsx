import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutDescription from "@/components/about/AboutDescription";
import Visions from "@/components/about/Visions";
import AboutMilestones from "@/components/about/AboutMilestones";

export const metadata: Metadata = {
    title: "About",
    description:
        "Lt Col (Dr) Sanjeev Malik: Indian Army Medical Corps doctor, Special Forces veteran, gold medallist for India at the World Medical and Health Games, and author of The Graphene Mentality.",
    alternates: { canonical: "/about" },
};

export default function AboutPage() {
    return (
        <>
            <AboutHero />
            <AboutDescription />
            <Visions />
            <AboutMilestones />
        </>
    );
}
