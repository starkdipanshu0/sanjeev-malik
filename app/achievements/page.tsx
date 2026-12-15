import type { Metadata } from "next";
import { AchievementHero } from "@/components/achievements/AchievementHero";
import HistoricVictory from "@/components/achievements/HistoricVictory";
import AchievementGallery from "@/components/achievements/AchievementGallery";
import { PressSection } from "@/components/achievements/PressSection";
import { BuyPanel } from "@/components/BuyPanel";

export const metadata: Metadata = {
    title: "Achievements",
    description:
        "Five gold medals for India at the 2023 World Medical and Health Games in Colombia, five more in France in 2024, and the honours that followed for Lt Col Sanjeev Malik.",
    alternates: { canonical: "/achievements" },
};

export default function AchievementsPage() {
    return (
        <>
            <AchievementHero />
            <HistoricVictory />
            <AchievementGallery />

            <PressSection />

            <BuyPanel title="The mindset behind the medals" />
        </>
    );
}
