import Link from "next/link";
import Image from "next/image";
import { SignupForm } from "@/components/SignupForm";
import { CONTACT, SOCIAL } from "@/lib/constants";

const SITE = [
    { label: "The book", href: "/book" },
    { label: "Blog", href: "/blogs" },
    { label: "Achievements", href: "/achievements" },
    { label: "About", href: "/about" },
];

const ELSEWHERE = [
    { label: "LinkedIn", href: SOCIAL.linkedin },
    { label: "X (Twitter)", href: SOCIAL.x },
    { label: "Instagram", href: SOCIAL.instagram },
];

const linkClass =
    "text-paper/75 underline-offset-4 decoration-rose transition-colors hover:text-paper hover:underline";

/* The site's single newsletter signup lives here, on every page. */
const Footer = () => {
    return (
        <footer className="on-dark bg-graphite text-paper">
            <div className="shell grid gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                    <h2 className="display text-[2.75rem] md:text-[3.5rem]">A letter a week</h2>
                    <p className="mt-4 max-w-md text-paper/75">
                        One idea on focus, discipline or resilience, written to be read in five minutes. Unsubscribe from any letter.
                    </p>
                    <SignupForm kind="newsletter" action="Subscribe" onDark className="mt-6 max-w-md" />
                </div>

                <div className="grid grid-cols-2 gap-8 sm:grid-cols-[1fr_1fr_auto] lg:col-span-7">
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
                            {ELSEWHERE.map((item) => (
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
                                <a href={`mailto:${CONTACT.email}`} className={`${linkClass} [overflow-wrap:anywhere]`}>{CONTACT.email}</a>
                            </li>
                            <li>
                                <a href={CONTACT.phoneHref} className={linkClass}>{CONTACT.phone}</a>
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
                    className="h-7 w-auto invert"
                />
                <p className="text-[0.9rem] text-paper/55">
                    © {new Date().getFullYear()} Sanjeev Malik. Lucknow, Uttar Pradesh.
                </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
