import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/constants";

// Written once at build time: the site is a static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes = [
        { path: "", priority: 1, changeFrequency: "monthly" as const },
        { path: "/book", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/blogs", priority: 0.8, changeFrequency: "weekly" as const },
        { path: "/about", priority: 0.7, changeFrequency: "yearly" as const },
        { path: "/achievements", priority: 0.6, changeFrequency: "yearly" as const },
    ].map((route) => ({
        url: `${SITE_URL}${route.path}`,
        lastModified: new Date(),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
    }));

    const articleRoutes = getAllArticles().map((article) => ({
        url: `${SITE_URL}/blogs/${article.slug}`,
        lastModified: new Date(article.date),
        changeFrequency: "yearly" as const,
        priority: 0.7,
    }));

    return [...staticRoutes, ...articleRoutes];
}
