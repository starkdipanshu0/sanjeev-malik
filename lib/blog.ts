/* The blog's posts come from Vlozi Blog, read while the site is built.
 *
 * The site is a static export, so every post becomes a ready-made page at
 * `next build` time: readers and search engines get the full text with no
 * loading step. The catch is that a post published in Vlozi shows up only
 * after the next build. Vlozi starts that build by itself (Settings → Website
 * → deploy hook), so publishing is enough.
 *
 * Plain fetch on purpose, not the @vlozi/blog SDK. The build fails loudly
 * when the key is missing or Vlozi can't be reached: a failed build keeps
 * the last good site online, where a quiet fallback would publish a site
 * with an empty blog. */

import { buildFetch } from "@/lib/build-fetch";

const BASE_URL = process.env.VLOZI_BASE_URL ?? "https://api.vlozi.app";

/* Posts are a series, read in the order they were written. */
const PAGE_SIZE = 100;
/* Detail requests in flight at once while building. */
const CONCURRENCY = 5;

export interface PostSummary {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    publishedAt: string;
    featuredImageUrl: string | null;
    category: { name: string; slug: string } | null;
    tags: { name: string; slug: string }[];
}

export interface Post extends PostSummary {
    /* The body as HTML, rendered by Vlozi from what the author wrote. */
    content: string;
    seoTitle: string | null;
    seoDescription: string | null;
    /* "6 min read" */
    readTime: string;
}

interface ListResponse {
    data: PostSummary[];
    meta: { page: number; limit: number; total: number; totalPages: number };
}

function apiKey(): string {
    const key = process.env.VLOZI_API_KEY;
    if (!key) {
        throw new Error(
            "VLOZI_API_KEY is not set. The blog is read from Vlozi while the site is built: put the " +
                "workspace's publishable key (pk_...) in .env.local, and in the Cloudflare build settings."
        );
    }
    return key;
}

async function get<T>(path: string): Promise<T> {
    const url = `${BASE_URL}${path}`;
    const res = await buildFetch(url, {
        headers: { Authorization: `Bearer ${apiKey()}`, Accept: "application/json" },
    });
    if (!res.ok) {
        const body = await res.text().catch(() => "");
        throw new Error(`Vlozi Blog answered ${res.status} for GET ${url}: ${body.slice(0, 300)}`);
    }
    return (await res.json()) as T;
}

async function fetchSummaries(): Promise<PostSummary[]> {
    const posts: PostSummary[] = [];
    for (let page = 1; ; page++) {
        const { data, meta } = await get<ListResponse>(
            `/blog/public/posts?page=${page}&limit=${PAGE_SIZE}&sort=publishedAt&order=asc`
        );
        posts.push(...data);
        if (page >= meta.totalPages) return posts;
    }
}

const WORDS_PER_MINUTE = 200;

function readTimeOf(html: string): string {
    const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`;
}

async function fetchPost(slug: string): Promise<Post> {
    const post = await get<Omit<Post, "readTime">>(`/blog/public/posts/${encodeURIComponent(slug)}`);
    return {
        ...post,
        tags: post.tags ?? [],
        seoTitle: post.seoTitle ?? null,
        seoDescription: post.seoDescription ?? null,
        readTime: readTimeOf(post.content ?? ""),
    };
}

async function fetchAll(): Promise<Post[]> {
    const summaries = await fetchSummaries();
    const posts: Post[] = new Array(summaries.length);
    let next = 0;
    const worker = async () => {
        while (next < summaries.length) {
            const i = next++;
            posts[i] = await fetchPost(summaries[i].slug);
        }
    };
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, summaries.length) }, worker));
    return posts;
}

/* Every page of one build shares this, so Vlozi is asked once per build. */
let allPosts: Promise<Post[]> | null = null;

/** Every published post, oldest first, with its body. */
export function getAllPosts(): Promise<Post[]> {
    allPosts ??= fetchAll();
    return allPosts;
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
    return (await getAllPosts()).find((post) => post.slug === slug);
}

/* Shown in the site's style ("3 November 2025"), on the Indian calendar day,
 * whatever time zone the build runs in. */
const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
});

export function formatPostDate(iso: string): { label: string; iso: string } {
    return { label: DATE_FORMAT.format(new Date(iso)), iso };
}
