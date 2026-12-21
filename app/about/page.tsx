import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import AboutHero from "@/components/about/AboutHero";
import AboutDescription from "@/components/about/AboutDescription";
import Visions from "@/components/about/Visions";
import AboutMilestones from "@/components/about/AboutMilestones";
import { getAboutPage, getMilestones } from "@/lib/content";

/* Every word on this page is edited in Vlozi ("About page", "Milestones" and
 * "Site settings") and read when the site is built. */
export async function generateMetadata(): Promise<Metadata> {
    const about = await getAboutPage();
    return pageMetadata({ title: "About", description: about.seoDescription, path: "/about", image: "about" });
}

export default async function AboutPage() {
    const [about, milestones] = await Promise.all([getAboutPage(), getMilestones()]);
    return (
        <>
            <AboutHero about={about} />
            <AboutDescription story={about.story} />
            <Visions about={about} />
            <AboutMilestones heading={about.milestonesHeading} link={about.milestonesLink} milestones={milestones} />
        </>
    );
}
