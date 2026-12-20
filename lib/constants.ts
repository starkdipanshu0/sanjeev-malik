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
} as const;

/* The author's Vlozi workspace: the signup forms and form the site posts to.
 * Public ids, safe in page source. */
export const VLOZI_FORMS = {
    /* Footer "Subscribe". */
    newsletterSignup: "",
    /* /book "Send me chapter 1". Same list, tagged so the author can see where people came from. */
    chapterSignup: "",
    /* Home page "Reserve my spot" for the Sunday session. */
    sessionRequest: "form_5af96011-fedc-48e6-8817-0c337dfadf1c",
} as const;

/* The free first chapter. Every reader who confirms their email lands on
 * /welcome (set in Vlozi as the page after confirming), which links to it. */
export const CHAPTER_ONE_PDF = "/downloads/the-graphene-mentality-chapter-1.pdf";

/* The Ministry of Defence's own announcements of the results, published by
 * the Press Information Bureau. These are the primary source for the medals;
 * the press coverage (in Vlozi) reports the same results. */
export const PIB_RELEASES = {
    games2023: {
        title: "Army Medical Corps Officer Lt Col Sanjeev Malik creates history, clinches five gold medals in World Medicine and Health Games in Colombia",
        href: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1976749",
    },
    games2024: {
        title: "Four AFMS Officers create history in 43rd World Medical & Health Games in Saint-Tropez, France",
        href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2028114",
    },
} as const;
