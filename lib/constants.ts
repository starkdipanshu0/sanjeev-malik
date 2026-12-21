/* The live address, used for social previews, the sitemap and robots.txt.
 * Change it here (or set NEXT_PUBLIC_SITE_URL at build time) when the site
 * moves to its own domain. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sanjeev-malik.starkdipanshu456.workers.dev";

/* The author's Vlozi Collections: the site's text and lists, read at build
 * time (lib/content.ts). Public ids, safe in page source. The book facts and
 * store links, contact details and press list moved here from this file. */
export const VLOZI_COLLECTIONS = {
    site: "col_f87a2f15-40c0-4d69-9c21-613acb6426b5",
    book: "col_233455ac-5c55-4b08-b09b-2d0dd4d907c8",
    press: "col_dd592207-9a28-4b5c-81fa-4241ffcb8f35",
    endorsements: "col_35da67f2-f57c-46de-8b3d-3c1bf0aec477",
    home: "col_3152699e-630d-4f3f-a477-445ac1232b14",
    about: "col_7f8af6e5-6b44-4f33-a071-8511527c6e84",
    milestones: "col_6013a3e0-ba62-4616-a90d-ab450b803ac2",
    bookPage: "col_2822c2f3-ad54-42c3-a183-faa210ac98bb",
    achievements: "col_5f9b7fec-86f9-401a-8f44-d013971443fd",
    games: "col_2e7519fc-acfd-4fe2-b40d-3fed150dc5e2",
    honours: "col_3d6f14f9-63be-48bb-afa8-da7196c0651b",
} as const;

/* The author's Vlozi workspace: the signup forms and form the site posts to.
 * Public ids, safe in page source. */
export const VLOZI_FORMS = {
    /* Footer "Subscribe" (Vlozi signup form "Website footer", tag newsletter). */
    newsletterSignup: "nlf_38671b51-e7cb-4b06-b35a-78f80d048ac2",
    /* /book "Send me chapter 1". Same list, tagged so the author can see where people came from.
     * Its Vlozi form ("Book page: chapter 1", tag chapter-1) is nlf_822a7ebe-824f-4d59-8129-e983977b8a89.
     * Fill it in only once the real chapter 1 PDF is in public/downloads (it is a placeholder now). */
    chapterSignup: "",
    /* Home page "Reserve my spot" for the Sunday session. */
    sessionRequest: "form_5af96011-fedc-48e6-8817-0c337dfadf1c",
} as const;

/* A signup form is shown only once its id is filled in above. Until then the
 * form, and every link to it, stays off the site: an empty id would only ever
 * answer "not found". */
export const SIGNUP_OPEN = {
    newsletter: VLOZI_FORMS.newsletterSignup.length > 0,
    chapter: VLOZI_FORMS.chapterSignup.length > 0,
} as const;

/* The free first chapter. Every reader who confirms their email lands on
 * /welcome (set in Vlozi as the page after confirming), which links to it. */
export const CHAPTER_ONE_PDF = "/downloads/the-graphene-mentality-chapter-1.pdf";
