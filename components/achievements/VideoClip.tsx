"use client";

import { useState } from "react";
import Image from "next/image";

type VideoClipProps = { src: string; poster: string; label: string; sizes: string };

/* A clip that shows its poster cleanly until asked to play. The browser's own
 * controls sit over the bottom of the frame even before playback, and on the
 * KBC clip that is exactly where the question about Sanjeev appears, so the
 * player (with its controls) only replaces the poster once it is started. */
export const VideoClip = ({ src, poster, label, sizes }: VideoClipProps) => {
    const [started, setStarted] = useState(false);

    if (started) {
        return (
            <video
                src={src}
                autoPlay
                controls
                playsInline
                aria-label={label}
                className="aspect-[3/2] w-full bg-black object-cover"
            />
        );
    }

    return (
        <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label={`Play video: ${label}`}
            className="group relative block aspect-[3/2] w-full cursor-pointer overflow-hidden bg-black"
        >
            <Image src={poster} alt="" fill sizes={sizes} className="object-cover" />
            <span
                aria-hidden
                className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-graphite/85 text-paper ring-1 ring-paper/40 transition-colors group-hover:bg-beret"
            >
                <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor">
                    <path d="M7 4.5v15l12.5-7.5Z" />
                </svg>
            </span>
        </button>
    );
};
