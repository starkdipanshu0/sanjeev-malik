import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AchievementHero } from "@/components/achievements/AchievementHero";
import HistoricVictory from "@/components/achievements/HistoricVictory";
import AchievementGallery from "@/components/achievements/AchievementGallery";
import { PressSection } from "@/components/achievements/PressSection";
import { BuyPanel } from "@/components/BuyPanel";
import { getAchievementsPage, getGames, getHonours } from "@/lib/content";

/* Every word on this page is edited in Vlozi ("Achievements page", "Games
 * results", "Honours" and "Press coverage") and read when the site is built. */
export async function generateMetadata(): Promise<Metadata> {
    const page = await getAchievementsPage();
    return pageMetadata({ title: "Achievements", description: page.seoDescription, path: "/achievements", image: "achievements" });
}

export default async function AchievementsPage() {
    const [page, games, honours] = await Promise.all([getAchievementsPage(), getGames(), getHonours()]);
    return (
        <>
            <AchievementHero page={page} />
            <HistoricVictory page={page} games={games} />
            <AchievementGallery heading={page.honoursHeading} honours={honours} />

            <PressSection heading={page.pressHeading} />

            <BuyPanel title={page.buyHeading} />
        </>
    );
}
