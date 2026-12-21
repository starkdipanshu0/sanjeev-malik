import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
    return (
        <div className="shell grid gap-y-8 pt-16 pb-28 md:pt-24 md:pb-36 lg:grid-cols-12 lg:gap-x-10">
            <h1 className="display title-page text-graphite lg:col-span-5">Page not found</h1>
            <div className="max-w-[34rem] lg:col-span-7 lg:self-end">
                <p className="text-[1.25rem] leading-normal text-graphite">
                    There&rsquo;s nothing at this address. The link may be out of date, or the address mistyped.
                </p>
                <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[1.05rem]">
                    <li>
                        <Link href="/" className="link">Go to the home page</Link>
                    </li>
                    <li>
                        <Link href="/book" className="link">About the book</Link>
                    </li>
                    <li>
                        <Link href="/blogs" className="link">Read the blog</Link>
                    </li>
                </ul>
            </div>
        </div>
    );
}
