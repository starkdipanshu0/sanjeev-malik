import { cn } from "@/lib/utils";

/* Vlozi opens every rich-text link in a new tab. Links to pages on this site
 * (/… or #…) should open in place, so their target and rel are removed. */
const keepInternalLinksInPlace = (html: string) =>
    html.replace(/<a\s([^>]*?)href="([/#][^"]*)"([^>]*)>/g, (_m, before: string, href: string, after: string) => {
        const rest = `${before} ${after}`.replace(/\s*(target|rel)="[^"]*"/g, "").trim();
        return `<a href="${href}"${rest ? ` ${rest}` : ""}>`;
    });

/* Rich text written in Vlozi. The HTML is sanitized by Vlozi when it is saved
 * (paragraphs, emphasis, lists and links only). */
export const RichText = ({ html, className }: { html: string; className?: string }) => (
    <div className={cn("[&_p+p]:mt-4", className)} dangerouslySetInnerHTML={{ __html: keepInternalLinksInPlace(html) }} />
);
