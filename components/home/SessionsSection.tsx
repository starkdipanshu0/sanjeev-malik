"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { CONTACT } from "@/lib/constants";

const FIELD =
    "w-full rounded-sm border border-graphite/25 bg-paper/40 px-4 text-base text-graphite outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-lead/60 focus:border-beret focus:bg-sheet focus:shadow-[0_0_0_1px_var(--beret)]";
const LABEL = "ui mb-2 block text-[1rem] text-lead";

type Session = {
    /** "Sun 20 Dec", "Today" or "On now" */
    headline: string;
    time: string;
    /** "Sunday 20 December", for the email subject */
    long: string;
    iso: string;
};

/* The next session, worked out in Indian time (UTC+5:30, no daylight saving)
 * whatever the visitor's own time zone. Sessions run 5 to 6 PM on Sundays. */
const nextSession = (now: Date): Session => {
    const ist = new Date(now.getTime() + 330 * 60_000);
    const weekday = ist.getUTCDay();
    const minutes = ist.getUTCHours() * 60 + ist.getUTCMinutes();
    let daysAhead = (7 - weekday) % 7;
    if (weekday === 0 && minutes >= 18 * 60) daysAhead = 7;

    const day = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + daysAhead));
    const fmt = (o: Intl.DateTimeFormatOptions) => day.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
    const iso = `${day.toISOString().slice(0, 10)}T17:00+05:30`;
    const long = fmt({ weekday: "long", day: "numeric", month: "long" });

    if (daysAhead === 0 && minutes >= 17 * 60) return { headline: "On now", time: "Until 6 PM IST", long, iso };
    if (daysAhead === 0) return { headline: "Today", time: "5 to 6 PM IST", long, iso };
    return { headline: fmt({ weekday: "short", day: "numeric", month: "short" }), time: "5 to 6 PM IST", long, iso };
};

const subscribeNever = () => () => {};
const readMinute = () => Math.floor(Date.now() / 60_000);

/* Sign-up for the live Sunday session. There is no backend, so the form
 * writes the request into the visitor's mail app, addressed to the author,
 * and says so before it is sent. */
const SessionsSection = () => {
    // The server renders "Sunday"; the browser swaps in the real date while
    // hydrating, at the same size, so nothing on the page moves. The clock is
    // read to the minute so repeated reads in one render agree.
    const minute = useSyncExternalStore(subscribeNever, readMinute, () => null);
    const session = useMemo(() => (minute === null ? null : nextSession(new Date(minute * 60_000))), [minute]);
    const [sent, setSent] = useState(false);

    const submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = String(data.get("name") ?? "").trim();
        const lines = [
            `Name: ${name}`,
            `Email: ${data.get("email")}`,
            data.get("phone") ? `Phone: ${data.get("phone")}` : "",
            "",
            String(data.get("message") ?? "").trim(),
        ].filter((line, i) => line !== "" || i === 3);
        const subject = session ? `Sunday session, ${session.long}: ${name}` : `Sunday session: ${name}`;
        window.location.href =
            `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(lines.join("\n"))}`;
        setSent(true);
    };

    return (
        <section id="connect" aria-labelledby="sessions-title" className="scroll-mt-20 border-t border-rule">
            <div className="shell grid gap-y-12 section-y lg:grid-cols-12 lg:gap-x-10">
                <div className="lg:col-span-5">
                    <h2 id="sessions-title" className="display title-section text-graphite">
                        Sunday sessions
                    </h2>

                    <div className="mt-8 border-l-[3px] border-beret pl-5">
                        <p className="ui text-[1rem] text-lead">Next session</p>
                        <p className="display mt-2 text-[3rem] text-beret md:text-[3.5rem]">
                            {session ? (
                                <time dateTime={session.iso}>{session.headline}</time>
                            ) : (
                                "Sunday"
                            )}
                        </p>
                        <p className="headline mt-1 text-[1.5rem] text-graphite">{session?.time ?? "5 to 6 PM IST"}</p>
                    </div>

                    <p className="mt-8 max-w-[30rem] text-[1.125rem] leading-relaxed text-lead">
                        Every Sunday I host a live, one-hour mentoring session. I share my journey, the lessons from it,
                        and practical ways to build focus, discipline and success.
                    </p>
                    <p className="mt-6 max-w-[30rem] text-lead">
                        Rather talk first? Call{" "}
                        <a href={CONTACT.phoneHref} className="link whitespace-nowrap">
                            {CONTACT.phone}
                        </a>{" "}
                        or write to{" "}
                        <a href={`mailto:${CONTACT.email}`} className="link [overflow-wrap:anywhere]">
                            {CONTACT.email}
                        </a>
                        .
                    </p>
                </div>

                <form
                    onSubmit={submit}
                    aria-label="Reserve a spot at a Sunday session"
                    className="grid content-start gap-5 border border-rule bg-sheet p-6 sm:grid-cols-2 md:p-8 lg:col-span-7"
                >
                    <div>
                        <label htmlFor="s-name" className={LABEL}>
                            Name
                        </label>
                        <input id="s-name" name="name" required autoComplete="name" className={`${FIELD} h-12`} />
                    </div>
                    <div>
                        <label htmlFor="s-email" className={LABEL}>
                            Email
                        </label>
                        <input
                            id="s-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            className={`${FIELD} h-12`}
                        />
                    </div>
                    <div>
                        <label htmlFor="s-phone" className={LABEL}>
                            Phone <span className="text-lead/70">(optional)</span>
                        </label>
                        <input id="s-phone" name="phone" type="tel" autoComplete="tel" className={`${FIELD} h-12`} />
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="s-message" className={LABEL}>
                            What would you like to work on? <span className="text-lead/70">(optional)</span>
                        </label>
                        <textarea id="s-message" name="message" rows={3} className={`${FIELD} resize-y py-3`} />
                    </div>

                    <div className="flex flex-col gap-x-6 gap-y-3 sm:col-span-2 sm:flex-row sm:items-center">
                        <button
                            type="submit"
                            className="ui inline-flex h-12 shrink-0 cursor-pointer items-center justify-center rounded-sm bg-beret px-7 text-[1.125rem] text-white transition-colors hover:bg-beret-deep"
                        >
                            Reserve my spot
                        </button>
                        <p className="max-w-[22rem] text-[0.95rem] leading-snug text-lead">
                            Opens your email app with your details filled in, ready to send.
                        </p>
                    </div>
                    <p role="status" aria-live="polite" className="min-h-6 text-[0.95rem] text-graphite empty:hidden sm:col-span-2">
                        {sent ? "Your email app has opened with your details. Press send to reserve your spot." : ""}
                    </p>
                </form>
            </div>
        </section>
    );
};

export default SessionsSection;
