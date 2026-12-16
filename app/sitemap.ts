import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/constants";

// Written once at build time: the site is a static export.
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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

    const articleRoutes = (await getAllPosts()).map((post) => ({
        url: `${SITE_URL}/blogs/${post.slug}`,
        lastModified: new Date(post.publishedAt),
        changeFrequency: "yearly" as const,
        priority: 0.7,
    }));

    return [...staticRoutes, ...articleRoutes];
}
