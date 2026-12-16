/* The live address, used for social previews, the sitemap and robots.txt.
 * Change it here (or set NEXT_PUBLIC_SITE_URL at build time) when the site
 * moves to its own domain. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sanjeev-malik.starkdipanshu456.workers.dev";

/* Every outbound link and book fact lives here, so a price, a retailer or a
   phone number changes in one place instead of in every component. */

export const AMAZON_PAPERBACK_URL =
    "https://www.amazon.in/Graphene-Mentality-Distraction-Strength-Deliver/dp/8198845410/ref=sr_1_3?sr=8-3";

export const AMAZON_KINDLE_URL =
    "https://www.amazon.in/Graphene-Mentality-Distraction-Strength-Deliver-ebook/dp/B0FJ1GFZZX/ref=tmm_kin_swatch_0?_encoding=UTF8&sr=8-3";

/* The publisher's own shop page. */
export const JAICO_URL =
    "https://www.jaicobooks.com/shop/self-help/the-graphene-mentality-in-the-age-of-distraction/";

/* Facts as printed on the publisher's listing. Prices at retailers move, so
   only the printed MRP is shown; each store shows its own current price. */
export const BOOK = {
    title: "The Graphene Mentality",
    subtitle: "In the Age of Distraction",
    tagline: "Build mental strength to dream, dare and deliver",
    publisher: "Jaico Publishing House",
    published: "10 September 2025",
    pages: 236,
    isbn: "9788198845412",
    mrp: "₹399",
} as const;

export const SOCIAL = {
    linkedin: "https://www.linkedin.com/in/lt-col-dr-sanjeev-malik",
    x: "https://x.com/LtColDrMalik?s=20",
    instagram: "https://www.instagram.com/thesanjeevmalik?igsh=MThhNG9qZ2VwZjRtdQ==",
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

export const CONTACT = {
    email: "sanjeevmalik470@gmail.com",
    phone: "+91 96266 33688",
    phoneHref: "tel:+919626633688",
} as const;

/* The Ministry of Defence's own announcements of the results, published by
 * the Press Information Bureau. These are the primary source for the medals;
 * the press coverage below reports the same results. */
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

/* Independent coverage, newest first. Each entry links to the source. */
export const PRESS = [
    {
        outlet: "The Tribune",
        date: "October 2025",
        headline: "Armyman etches resilience in ‘The Graphene Mentality’",
        href: "https://www.tribuneindia.com/news/haryana/armyman-etches-resilience-in-the-graphene-mentality",
    },
    {
        outlet: "The Daily Pioneer",
        date: "June 2024",
        headline: "Four AFMS officers clinch record 32 medals in 43rd World Medical and Health Games",
        href: "https://dailypioneer.com/2024/india/four-afms-officers-clinch-record-32-medals-in-43rd-world-medical-and-health-games.html",
    },
    {
        outlet: "Outlook India",
        date: "November 2023",
        headline: "Indian Army’s Lieutenant Colonel Sanjeev Malik wins five gold medals",
        href: "https://www.outlookindia.com/sports/world-medicine-and-health-games-2023-indian-army-s-lieutenant-colonel-sanjeev-malik-wins-five-gold-medals-news-330449",
    },
    {
        outlet: "The News Minute",
        date: "November 2023",
        headline: "Indian Army doctor wins 5 gold medals at 50-nation Health Games meet",
        href: "https://www.thenewsminute.com/news/indian-army-doctor-wins-5-gold-medals-at-50-nation-health-games-meet",
    },
] as const;
