/* Site text and lists, edited by the author in Vlozi Collections and read
 * once per build from the public collections API (no key: the collection ids
 * below are public by design). A collection that can't be read, or a required
 * field left empty, stops the build with a message saying which, so a broken
 * page is never published; the live site keeps its last good version. */

import { buildFetch } from "@/lib/build-fetch";
import { VLOZI_COLLECTIONS } from "@/lib/constants";

const BASE_URL = process.env.VLOZI_BASE_URL ?? "https://api.vlozi.app";

type Data = Record<string, unknown>;

async function readEntries(collectionId: string, label: string): Promise<Data[]> {
    const all: Data[] = [];
    for (let page = 1; ; page++) {
        const url = `${BASE_URL}/collections/c/${collectionId}/entries?page=${page}&limit=100`;
        const res = await buildFetch(url, { headers: { Accept: "application/json" } });
        if (!res.ok) {
            throw new Error(`Vlozi "${label}" (${collectionId}) could not be read: HTTP ${res.status} from ${url}`);
        }
        const body = (await res.json()) as { entries: { data: Data }[]; total: number };
        all.push(...body.entries.map((e) => e.data));
        if (all.length >= body.total || body.entries.length === 0) return all;
    }
}

const memo = new Map<string, Promise<Data[]>>();
const entries = (collectionId: string, label: string) => {
    if (!memo.has(collectionId)) memo.set(collectionId, readEntries(collectionId, label));
    return memo.get(collectionId)!;
};

async function single(collectionId: string, label: string): Promise<Data> {
    const [first] = await entries(collectionId, label);
    if (!first) throw new Error(`Vlozi "${label}" has no published entry. Publish it in Vlozi, then rebuild.`);
    return first;
}

/* Field readers. `where` names the collection (and list item) in errors. */
function text(data: Data, key: string, where: string): string {
    const v = data[key];
    if (typeof v === "number") return String(v);
    if (typeof v !== "string" || v.trim() === "") {
        throw new Error(`Vlozi "${where}": the field "${key}" is empty. Fill it in Vlozi, then rebuild.`);
    }
    return v.trim();
}
function optionalText(data: Data, key: string): string | undefined {
    const v = data[key];
    return typeof v === "string" && v.trim() !== "" ? v.trim() : undefined;
}
function list(data: Data, key: string, where: string): Data[] {
    const v = data[key];
    if (!Array.isArray(v) || v.length === 0) {
        throw new Error(`Vlozi "${where}": the list "${key}" is empty. Add at least one item in Vlozi, then rebuild.`);
    }
    return v as Data[];
}
/* An image field holds either an uploaded file ({ url, … }) or a plain link. */
function image(data: Data, key: string, where: string): string {
    const v = data[key];
    const src = typeof v === "string" ? v : (v as { url?: unknown } | null)?.url;
    if (typeof src !== "string" || src.trim() === "") {
        throw new Error(`Vlozi "${where}": the image "${key}" is missing. Add it in Vlozi, then rebuild.`);
    }
    return src.trim();
}

/* Text areas: an empty line starts a new paragraph. */
export const paragraphs = (value: string) =>
    value
        .split(/\r?\n\s*\r?\n/)
        .map((p) => p.replace(/\s*\r?\n\s*/g, " ").trim())
        .filter(Boolean);

/* ---------- Site settings ---------- */

export type SiteSettings = {
    email: string;
    phone: string;
    phoneHref: string;
    social: { label: string; href: string }[];
    newsletter: { heading: string; text: string; button: string };
    location: string;
};

export async function getSiteSettings(): Promise<SiteSettings> {
    const where = "Site settings";
    const d = await single(VLOZI_COLLECTIONS.site, where);
    const phone = text(d, "phone", where);
    const social = [
        { label: "LinkedIn", href: optionalText(d, "linkedinUrl") },
        { label: "X (Twitter)", href: optionalText(d, "xUrl") },
        { label: "Instagram", href: optionalText(d, "instagramUrl") },
    ].filter((s): s is { label: string; href: string } => Boolean(s.href));
    return {
        email: text(d, "email", where),
        phone,
        phoneHref: `tel:${phone.replace(/[^\d+]/g, "")}`,
        social,
        newsletter: {
            heading: text(d, "newsletterHeading", where),
            text: text(d, "newsletterText", where),
            button: text(d, "newsletterButton", where),
        },
        location: text(d, "location", where),
    };
}

/* ---------- Book ---------- */

export type Book = {
    title: string;
    subtitle: string;
    tagline: string;
    publisher: string;
    published: string;
    pages: string;
    isbn: string;
    mrp: string;
    amazonPaperbackUrl: string;
    amazonKindleUrl: string;
    publisherStoreName: string;
    publisherStoreUrl: string;
    kindleNote: string;
};

export async function getBook(): Promise<Book> {
    const where = "Book";
    const d = await single(VLOZI_COLLECTIONS.book, where);
    return {
        title: text(d, "title", where),
        subtitle: text(d, "subtitle", where),
        tagline: text(d, "tagline", where),
        publisher: text(d, "publisher", where),
        published: text(d, "publishedDate", where),
        pages: text(d, "pages", where),
        isbn: text(d, "isbn", where),
        mrp: text(d, "printedPrice", where),
        amazonPaperbackUrl: text(d, "amazonPaperbackUrl", where),
        amazonKindleUrl: text(d, "amazonKindleUrl", where),
        publisherStoreName: text(d, "publisherStoreName", where),
        publisherStoreUrl: text(d, "publisherStoreUrl", where),
        kindleNote: text(d, "kindleNote", where),
    };
}

/* ---------- Press coverage and endorsements ---------- */

export type PressItem = { outlet: string; date: string; headline: string; href: string };

export async function getPress(): Promise<PressItem[]> {
    const rows = await entries(VLOZI_COLLECTIONS.press, "Press coverage");
    return rows.map((d, i) => {
        const where = `Press coverage, item ${i + 1}`;
        return { outlet: text(d, "outlet", where), date: text(d, "date", where), headline: text(d, "headline", where), href: text(d, "url", where) };
    });
}

export type Endorsement = { quote: string; name: string; context: string; sourceLabel?: string; sourceUrl?: string };

export async function getEndorsements(): Promise<Endorsement[]> {
    const rows = await entries(VLOZI_COLLECTIONS.endorsements, "Endorsements");
    return rows.map((d, i) => {
        const where = `Endorsements, item ${i + 1}`;
        return {
            quote: text(d, "quote", where),
            name: text(d, "name", where),
            context: text(d, "context", where),
            sourceLabel: optionalText(d, "sourceLabel"),
            sourceUrl: optionalText(d, "sourceUrl"),
        };
    });
}

/* ---------- Home page ---------- */

export type HomePage = Awaited<ReturnType<typeof getHomePage>>;

export async function getHomePage() {
    const where = "Home page";
    const d = await single(VLOZI_COLLECTIONS.home, where);
    return {
        hero: {
            introHtml: text(d, "heroIntro", where),
            buyButton: text(d, "heroBuyButton", where),
            chapterButton: text(d, "heroChapterButton", where),
        },
        origin: {
            heading: text(d, "originHeading", where),
            quote: text(d, "originQuote", where),
            quoteSource: text(d, "originQuoteSource", where),
            quoteLink: text(d, "originQuoteLink", where),
            text: text(d, "originText", where),
            captions: [
                text(d, "originCaption1", where),
                text(d, "originCaption2", where),
                text(d, "originCaption3", where),
            ] as const,
        },
        method: {
            heading: text(d, "methodHeading", where),
            intro: text(d, "methodIntro", where),
            steps: list(d, "methodSteps", where).map((s, i) => {
                const at = `${where}, step ${i + 1}`;
                return {
                    name: text(s, "name", at),
                    subtitle: text(s, "subtitle", at),
                    text: text(s, "text", at),
                    chapters: optionalText(s, "chapters"),
                };
            }),
            closingHtml: text(d, "methodClosing", where),
        },
        author: {
            photo: image(d, "authorPhoto", where),
            photoAlt: text(d, "authorPhotoAlt", where),
            heading: text(d, "authorHeading", where),
            lead: text(d, "authorLead", where),
            bio: paragraphs(text(d, "authorBio", where)),
            facts: list(d, "authorFacts", where).map((f, i) => {
                const at = `${where}, fact ${i + 1}`;
                return { label: text(f, "label", at), detail: text(f, "detail", at) };
            }),
            storyLink: text(d, "authorStoryLink", where),
            honoursLink: text(d, "authorHonoursLink", where),
        },
        pressHeading: text(d, "pressHeading", where),
        blogHeading: text(d, "blogHeading", where),
        sessions: {
            heading: text(d, "sessionsHeading", where),
            text: text(d, "sessionsText", where),
            button: text(d, "sessionsButton", where),
            note: text(d, "sessionsNote", where),
            sent: text(d, "sessionsSent", where),
        },
    };
}

/* A list of one-line items (a group with a single "line" field). */
const lines = (data: Data, key: string, where: string) =>
    list(data, key, where).map((item, i) => text(item, "line", `${where}, ${key} ${i + 1}`));

/* ---------- About page ---------- */

export type AboutPage = Awaited<ReturnType<typeof getAboutPage>>;

export async function getAboutPage() {
    const where = "About page";
    const d = await single(VLOZI_COLLECTIONS.about, where);
    return {
        seoDescription: text(d, "seoDescription", where),
        tagline: text(d, "tagline", where),
        portrait: image(d, "portrait", where),
        portraitAlt: text(d, "portraitAlt", where),
        introHtml: text(d, "intro", where),
        story: {
            heading: text(d, "storyHeading", where),
            leadHtml: text(d, "storyLead", where),
            before: paragraphs(text(d, "storyBefore", where)),
            mindset: lines(d, "mindset", where),
            afterHtml: text(d, "storyAfter", where),
        },
        visionHeading: text(d, "visionHeading", where),
        vision: text(d, "vision", where),
        missionHeading: text(d, "missionHeading", where),
        mission: text(d, "mission", where),
        milestonesHeading: text(d, "milestonesHeading", where),
        milestonesLink: text(d, "milestonesLink", where),
    };
}

export type Milestone = { year: string; text: string };

export async function getMilestones(): Promise<Milestone[]> {
    const rows = await entries(VLOZI_COLLECTIONS.milestones, "Milestones");
    return rows.map((d, i) => {
        const where = `Milestones, item ${i + 1}`;
        return { year: text(d, "year", where), text: text(d, "text", where) };
    });
}

/* ---------- Book page ---------- */

export type BookPage = Awaited<ReturnType<typeof getBookPage>>;

export async function getBookPage() {
    const where = "Book page";
    const d = await single(VLOZI_COLLECTIONS.bookPage, where);
    return {
        seoDescription: text(d, "seoDescription", where),
        hero: {
            byline: text(d, "byline", where),
            question: text(d, "question", where),
            intro: text(d, "intro", where),
            paperbackButton: text(d, "paperbackButton", where),
            kindleButton: text(d, "kindleButton", where),
            notSureHtml: text(d, "notSure", where),
        },
        why: {
            heading: text(d, "whyHeading", where),
            lead: text(d, "whyLead", where),
            beforeHtml: text(d, "whyBefore", where),
            outcomes: lines(d, "outcomes", where),
            after: paragraphs(text(d, "whyAfter", where)),
            closing: text(d, "whyClosing", where),
        },
        contents: {
            heading: text(d, "contentsHeading", where),
            intro: text(d, "contentsIntro", where),
            parts: list(d, "parts", where).map((p, i) => {
                const at = `${where}, part ${i + 1}`;
                return {
                    numeral: text(p, "numeral", at),
                    title: text(p, "title", at),
                    chapters: list(p, "chapters", at).map((c, n) => {
                        const ch = `${at}, chapter ${n + 1}`;
                        return {
                            number: text(c, "number", ch),
                            step: optionalText(c, "step"),
                            title: text(c, "title", ch),
                            description: text(c, "description", ch),
                            highlight: text(c, "highlight", ch),
                        };
                    }),
                };
            }),
        },
        freeChapter: {
            heading: text(d, "chapterHeading", where),
            text: text(d, "chapterText", where),
            note: text(d, "chapterNote", where),
            button: text(d, "chapterButton", where),
        },
    };
}

/* ---------- Achievements page ---------- */

export type AchievementsPage = Awaited<ReturnType<typeof getAchievementsPage>>;

export async function getAchievementsPage() {
    const where = "Achievements page";
    const d = await single(VLOZI_COLLECTIONS.achievements, where);
    return {
        seoDescription: text(d, "seoDescription", where),
        headline: text(d, "headline", where),
        photo: image(d, "photo", where),
        photoAlt: text(d, "photoAlt", where),
        caption: text(d, "caption", where),
        captionLink: {
            text: text(d, "captionLinkText", where),
            href: text(d, "captionLinkUrl", where),
            title: text(d, "captionLinkTitle", where),
        },
        trackHeading: text(d, "trackHeading", where),
        trackIntro: text(d, "trackIntro", where),
        releaseLinkText: text(d, "releaseLinkText", where),
        alsoReportedBy: text(d, "alsoReportedBy", where),
        honoursHeading: text(d, "honoursHeading", where),
        pressHeading: text(d, "pressHeading", where),
        buyHeading: text(d, "buyHeading", where),
    };
}

const tags = (data: Data, key: string) =>
    Array.isArray(data[key]) ? (data[key] as unknown[]).filter((v): v is string => typeof v === "string" && v.trim() !== "") : [];

export type GamesResult = Awaited<ReturnType<typeof getGames>>[number];

export async function getGames() {
    const rows = await entries(VLOZI_COLLECTIONS.games, "Games results");
    return rows.map((d, i) => {
        const where = `Games results, item ${i + 1}`;
        return {
            year: text(d, "year", where),
            name: text(d, "name", where),
            where: text(d, "where", where),
            golds: Number(text(d, "golds", where)),
            events: tags(d, "events"),
            note: optionalText(d, "note"),
            summary: text(d, "summary", where),
            release: { href: text(d, "releaseUrl", where), title: text(d, "releaseTitle", where) },
            pressOutlets: tags(d, "pressOutlets"),
        };
    });
}

export type HonourMedia =
    | { kind: "photo"; src: string; alt: string; crop: "centre" | "top" }
    | { kind: "video"; src: string; poster: string; label: string };
export type Honour = { when?: string; title: string; text: string; media: HonourMedia };

const fileUrl = (data: Data, key: string) => {
    const v = data[key];
    const src = typeof v === "string" ? v : (v as { url?: unknown } | null)?.url;
    return typeof src === "string" && src.trim() !== "" ? src.trim() : undefined;
};

/* Each honour shows a photo or, failing that, a video. */
export async function getHonours(): Promise<Honour[]> {
    const rows = await entries(VLOZI_COLLECTIONS.honours, "Honours");
    return rows.map((d, i) => {
        const where = `Honours, item ${i + 1}`;
        const video = fileUrl(d, "video");
        const media: HonourMedia =
            fileUrl(d, "photo") || !video
                ? {
                      kind: "photo",
                      src: image(d, "photo", where),
                      alt: text(d, "photoAlt", where),
                      crop: optionalText(d, "crop") === "Near the top" ? "top" : "centre",
                  }
                : { kind: "video", src: video, poster: image(d, "videoPoster", where), label: text(d, "videoLabel", where) };
        return { when: optionalText(d, "when"), title: text(d, "title", where), text: text(d, "text", where), media };
    });
}
