"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { CONTACT } from "@/lib/constants";
import { HONEYPOT_FIELD, requestSession, VloziError } from "@/lib/vlozi";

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

/* Sign-up for the live Sunday session. The request goes to the author's
 * Vlozi Forms, which emails it to him; he confirms the spot by email. */
const SessionsSection = () => {
    // The server renders "Sunday"; the browser swaps in the real date while
    // hydrating, at the same size, so nothing on the page moves. The clock is
    // read to the minute so repeated reads in one render agree.
    const minute = useSyncExternalStore(subscribeNever, readMinute, () => null);
    const session = useMemo(() => (minute === null ? null : nextSession(new Date(minute * 60_000))), [minute]);
    const [status, setStatus] = useState<"idle" | "working" | "sent" | "error">("idle");
    const [error, setError] = useState("");

    const submit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const field = (name: string) => String(data.get(name) ?? "").trim();
        setStatus("working");
        try {
            await requestSession({
                name: field("name"),
                email: field("email"),
                phone: field("phone"),
                message: field("message"),
                // Which Sunday they asked for, worked out in Indian time.
                session: session?.long ?? "Next Sunday",
                [HONEYPOT_FIELD]: field(HONEYPOT_FIELD),
            });
            form.reset();
            setStatus("sent");
        } catch (err) {
            setError(err instanceof VloziError ? err.message : "That didn't go through. Try again.");
            setStatus("error");
        }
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
                    {/* Spam trap: hidden from people and screen readers, left empty by them. */}
                    <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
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
                            disabled={status === "working"}
                            className="ui inline-flex h-12 shrink-0 cursor-pointer items-center justify-center rounded-sm bg-beret px-7 text-[1.125rem] text-white transition-colors hover:bg-beret-deep disabled:opacity-60"
                        >
                            {status === "working" ? "Sending…" : "Reserve my spot"}
                        </button>
                        <p className="max-w-[22rem] text-[0.95rem] leading-snug text-lead">
                            Sanjeev confirms your spot by email.
                        </p>
                    </div>
                    <p
                        role="status"
                        aria-live="polite"
                        className={`min-h-6 text-[0.95rem] empty:hidden sm:col-span-2 ${status === "error" ? "text-beret" : "text-graphite"}`}
                    >
                        {status === "sent"
                            ? "Request sent. Sanjeev will confirm your spot by email."
                            : status === "error"
                              ? error
                              : ""}
                    </p>
                </form>
            </div>
        </section>
    );
};

export default SessionsSection;
