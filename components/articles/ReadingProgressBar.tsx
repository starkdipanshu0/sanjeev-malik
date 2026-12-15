"use client";

import { useEffect, useRef } from "react";

/* A thin beret line across the top of the window showing how far through the
 * article (not the whole page) the reader is. Drawn with a transform once per
 * frame at most, so it costs nothing while the page is still. */
export const ReadingProgressBar = ({ targetId }: { targetId: string }) => {
    const bar = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const target = document.getElementById(targetId);
        if (!target) return;

        let frame = 0;
        const update = () => {
            frame = 0;
            const rect = target.getBoundingClientRect();
            const distance = rect.height - window.innerHeight;
            const progress = distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 1;
            if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            cancelAnimationFrame(frame);
        };
    }, [targetId]);

    return (
        <div
            ref={bar}
            aria-hidden
            // Starting width set inline, not with a scale utility: Tailwind's
            // scale classes use the separate `scale` property, which would
            // multiply with this transform and pin the bar at zero.
            style={{ transform: "scaleX(0)" }}
            className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-beret"
        />
    );
};
