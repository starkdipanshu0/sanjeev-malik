"use client";

import { useShareTargets } from "./useShareTargets";

/* Plain named links rather than a row of icon circles: each one says where
 * the post will go. */
export const ShareRow = ({ title, slug }: { title: string; slug: string }) => {
    const { targets, copyLink, copied } = useShareTargets(title, slug);

    return (
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3">
            <h2 className="ui text-[1.05rem] text-graphite">Share this post</h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {targets.map(({ name, href }) => (
                    <li key={name}>
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Share on ${name} (opens in a new tab)`}
                            className="link"
                        >
                            {name}
                        </a>
                    </li>
                ))}
                <li>
                    <button type="button" onClick={copyLink} className="link cursor-pointer">
                        {copied ? "Link copied" : "Copy link"}
                    </button>
                    <span aria-live="polite" className="sr-only">
                        {copied ? "Link copied to clipboard" : ""}
                    </span>
                </li>
            </ul>
        </div>
    );
};
