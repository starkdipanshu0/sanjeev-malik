import Link from "next/link";

/* A link whose address is edited in Vlozi: a page on this site (/… or #…)
 * opens in place, anything else opens in a new tab. */
export const SiteLink = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) =>
    /^[/#]/.test(href) ? (
        <Link href={href} className={className}>
            {children}
        </Link>
    ) : (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
            {children}
        </a>
    );
