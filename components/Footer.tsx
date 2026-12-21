import Link from "next/link";
import Image from "next/image";
import { SignupForm } from "@/components/SignupForm";
import { getSiteSettings } from "@/lib/content";
import { SIGNUP_OPEN } from "@/lib/constants";

const SITE = [
    { label: "The book", href: "/book" },
    { label: "Blog", href: "/blogs" },
    { label: "Achievements", href: "/achievements" },
    { label: "About", href: "/about" },
];


const linkClass =
    "text-paper/75 underline-offset-4 decoration-rose transition-colors hover:text-paper hover:underline";

/* The site's single newsletter signup lives here, on every page. The text,
 * contact details and social links come from Vlozi ("Site settings"). */
const Footer = async () => {
    const site = await getSiteSettings();
    return (
        <footer className="on-dark bg-graphite text-paper">
            <div className="shell grid gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-10">
                {SIGNUP_OPEN.newsletter && (
                <div className="lg:col-span-5">
                    <h2 className="display text-[2.75rem] md:text-[3.5rem]">{site.newsletter.heading}</h2>
                    <p className="mt-4 max-w-md text-paper/75">
                        {site.newsletter.text}
                    </p>
                    <SignupForm kind="newsletter" action={site.newsletter.button} onDark className="mt-6 max-w-md" />
                </div>
                )}

                {/* Beside the signup when it is shown, from the left edge when it isn't. */}
                <div className={`grid grid-cols-2 gap-8 sm:grid-cols-[1fr_1fr_auto] lg:col-span-7 ${SIGNUP_OPEN.newsletter ? "lg:col-start-6" : ""}`}>
                    <nav aria-label="Footer">
                        <h3 className="ui text-[0.95rem] text-paper/50">Site</h3>
                        <ul className="mt-4 space-y-2.5">
                            {SITE.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className={linkClass}>{item.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h3 className="ui text-[0.95rem] text-paper/50">Elsewhere</h3>
                        <ul className="mt-4 space-y-2.5">
                            {site.social.map((item) => (
                                <li key={item.href}>
                                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-span-2 sm:col-span-1">
                        <h3 className="ui text-[0.95rem] text-paper/50">Write or call</h3>
                        <ul className="mt-4 space-y-2.5">
                            <li>
                                <a href={`mailto:${site.email}`} className={`${linkClass} [overflow-wrap:anywhere]`}>{site.email}</a>
                            </li>
                            <li>
                                <a href={site.phoneHref} className={linkClass}>{site.phone}</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="shell">
                <div className="flex flex-col gap-4 border-t border-paper/15 py-6 sm:flex-row sm:items-center sm:justify-between">
                <Image
                    src="/images/sam_malik_signature.png"
                    alt="Sanjeev Malik"
                    width={764}
                    height={147}
                    className="h-7 w-auto self-start invert sm:self-center"
                />
                <p className="text-[0.9rem] text-paper/55">
                    {`© ${new Date().getFullYear()} Sanjeev Malik. ${site.location}.`}
                </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
