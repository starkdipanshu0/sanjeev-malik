import type { Metadata } from "next";

export const SITE_TITLE = "The Graphene Mentality | Lt Col Sanjeev Malik";

/* The 1200x630 cards shown when a page is shared on WhatsApp, LinkedIn or X.
 * They are made once from the site's own fonts and photos, and kept in
 * public/images/share. */
export const SHARE_IMAGES = {
    book: { url: "/images/share/book.jpg", alt: "Lt Col (Dr) Sanjeev Malik beside the cover of The Graphene Mentality" },
    about: { url: "/images/share/about.jpg", alt: "Lt Col (Dr) Sanjeev Malik in uniform and Special Forces beret" },
    achievements: { url: "/images/share/achievements.jpg", alt: "Sanjeev Malik holding the Indian flag, wearing his medals" },
} as const;

export type ShareImage = keyof typeof SHARE_IMAGES;

export const shareImage = (key: ShareImage) => {
    const image = SHARE_IMAGES[key];
    return { url: image.url, width: 1200, height: 630, alt: image.alt };
};

/* Title, description, canonical address and the matching share preview for a
 * page. Next replaces the layout's openGraph and twitter blocks whole when a
 * page sets its own, so every field is given here, not only the ones that
 * differ. */
export function pageMetadata({
    title,
    description,
    path,
    image = "book",
}: {
    title: string;
    description: string;
    path: string;
    image?: ShareImage;
}): Metadata {
    const shareTitle = `${title} | Lt Col Sanjeev Malik`;
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            siteName: "The Graphene Mentality",
            title: shareTitle,
            description,
            url: path,
            images: [shareImage(image)],
        },
        twitter: { card: "summary_large_image", title: shareTitle, description, images: [SHARE_IMAGES[image].url] },
    };
}
