"use client";

import { useEffect, useState } from "react";

/* Share links for one post. The URL is built in the browser so it is right on
 * any host without configuring a base URL. */
export const useShareTargets = (title: string, slug: string) => {
    const [url, setUrl] = useState("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setUrl(`${window.location.origin}/blogs/${slug}`);
    }, [slug]);

    useEffect(() => {
        if (!copied) return;
        const t = setTimeout(() => setCopied(false), 2000);
        return () => clearTimeout(t);
    }, [copied]);

    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);

    const targets = [
        { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
        { name: "X", href: `https://x.com/intent/post?url=${encodedUrl}&text=${encodedTitle}` },
        { name: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
        { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    ];

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
        } catch {
            // Clipboard can be blocked by permissions or a non-secure origin.
            window.prompt("Copy this link:", url);
        }
    };

    return { targets, copyLink, copied };
};
