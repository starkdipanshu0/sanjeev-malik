"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
    { name: "The book", href: "/book" },
    { name: "Blog", href: "/blogs" },
    { name: "Achievements", href: "/achievements" },
    { name: "About", href: "/about" },
];

/* Sticky on every page, so no page needs top padding to clear it. The hairline
 * appears once the page scrolls, which is the only cue that content is passing
 * underneath. */
const Header = () => {
    const pathname = usePathname();
    // The menu remembers which page it was opened on, so navigating anywhere
    // closes it without an effect.
    const [openedOn, setOpenedOn] = useState<string | null>(null);
    const open = openedOn === pathname;
    const setOpen = (next: boolean) => setOpenedOn(next ? pathname : null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Lock page scroll while the menu is open; Escape closes it.
    useEffect(() => {
        document.documentElement.style.overflow = open ? "hidden" : "";
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenedOn(null);
        window.addEventListener("keydown", onKey);
        return () => {
            document.documentElement.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full border-b bg-paper transition-colors duration-200",
                scrolled || open ? "border-rule" : "border-transparent"
            )}
        >
            <div className="shell flex h-16 items-center justify-between md:h-[4.5rem]">
                <Link href="/" className="relative z-50 -m-2 p-2" aria-label="Sanjeev Malik, home">
                    <Image
                        src="/images/sam_malik_signature.png"
                        alt=""
                        width={764}
                        height={147}
                        priority
                        className="h-7 w-auto md:h-8"
                    />
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
                    {NAV.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={isActive(link.href) ? "page" : undefined}
                            className={cn(
                                "ui relative py-2 text-[1.075rem] transition-colors",
                                "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-beret after:transition-transform after:duration-200",
                                isActive(link.href)
                                    ? "text-graphite after:scale-x-100"
                                    : "text-lead hover:text-graphite after:scale-x-0 hover:after:scale-x-100"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="/book#buy"
                        className="ui inline-flex h-10 items-center rounded-sm bg-beret px-4 text-[1.05rem] text-white transition-colors hover:bg-beret-deep"
                    >
                        Buy the book
                    </Link>
                </nav>

                <button
                    type="button"
                    className="relative z-50 -mr-2 inline-flex size-11 items-center justify-center rounded-sm text-graphite md:hidden"
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X className="size-6" /> : <Menu className="size-6" />}
                </button>
            </div>

            {/* Mobile menu. Rendered always so the open/close can transition;
                `inert` keeps it out of the tab order while closed. */}
            <div
                id="mobile-menu"
                inert={!open}
                className={cn(
                    "fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col bg-paper px-5 pb-8 pt-6 transition-[opacity,transform] duration-200 ease-out md:hidden",
                    open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
                )}
            >
                <nav aria-label="Main" className="flex flex-col">
                    {NAV.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={isActive(link.href) ? "page" : undefined}
                            className={cn(
                                "display border-b border-rule py-4 text-[2.75rem]",
                                isActive(link.href) ? "text-beret" : "text-graphite"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>
                <Link
                    href="/book#buy"
                    className="ui mt-auto inline-flex h-14 items-center justify-center rounded-sm bg-beret text-[1.25rem] text-white"
                >
                    Buy the book
                </Link>
            </div>
        </header>
    );
};

export default Header;
