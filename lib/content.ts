/* Site text and lists, edited by the author in Vlozi Collections and read
 * once per build from the public collections API (no key: the collection ids
 * below are public by design). A collection that can't be read, or a required
 * field left empty, stops the build with a message saying which, so a broken
 * page is never published; the live site keeps its last good version. */

import { VLOZI_COLLECTIONS } from "@/lib/constants";

const BASE_URL = process.env.VLOZI_BASE_URL ?? "https://api.vlozi.app";

type Data = Record<string, unknown>;

async function readEntries(collectionId: string, label: string): Promise<Data[]> {
    const all: Data[] = [];
    for (let page = 1; ; page++) {
        const url = `${BASE_URL}/collections/c/${collectionId}/entries?page=${page}&limit=100`;
        const res = await fetch(url, { headers: { Accept: "application/json" } });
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
