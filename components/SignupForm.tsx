"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { HONEYPOT_FIELD, subscribe, VloziError, type SignupSource } from "@/lib/vlozi";
import { cn } from "@/lib/utils";

interface SignupFormProps {
    kind: SignupSource;
    /** Button text. Says exactly what happens: "Subscribe", "Send me chapter 1". */
    action: string;
    /** Use on graphite backgrounds. */
    onDark?: boolean;
    className?: string;
}

type Status = "idle" | "working" | "sent" | "error";

/* Vlozi emails a confirmation link first, so nobody joins the list without
 * asking. Someone already on the list gets no new email (Vlozi never re-mails a
 * confirmed address, and answers the same either way), so the chapter message
 * also links them straight to it. */
const DONE_COPY: Record<SignupSource, React.ReactNode> = {
    newsletter: "Almost there: check your inbox and click the link to confirm.",
    chapter: (
        <>
            Check your inbox: confirm your email and chapter 1 opens straight away. Already subscribed?{" "}
            <Link href="/welcome" className="underline underline-offset-4">
                Get your chapter here
            </Link>
            .
        </>
    ),
};

/* The one email form used across the site (hero, book page, blog sidebar,
 * footer). Label is visible, the field and button sit on one line from sm up,
 * and the result is announced to screen readers. */
export const SignupForm = ({ kind, action, onDark = false, className }: SignupFormProps) => {
    const id = useId();
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [error, setError] = useState("");

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        const trap = new FormData(e.currentTarget as HTMLFormElement).get(HONEYPOT_FIELD);
        setStatus("working");
        try {
            await subscribe(email.trim(), kind, String(trap ?? ""));
            setStatus("sent");
        } catch (err) {
            setError(err instanceof VloziError ? err.message : "That didn't go through. Try again.");
            setStatus("error");
        }
    };

    const message = status === "sent" ? DONE_COPY[kind] : status === "error" ? error : "";

    return (
        <form onSubmit={submit} className={cn("w-full", className)}>
            {/* Spam trap: hidden from people and screen readers, left empty by them. */}
            <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <label htmlFor={id} className={cn("ui mb-2 block text-[0.95rem]", onDark ? "text-paper/80" : "text-lead")}>
                Your email address
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
                <input
                    id={id}
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className={cn(
                        "h-12 min-w-0 shrink-0 rounded-sm border px-4 sm:flex-1 text-base outline-none transition-[border-color,box-shadow] duration-150",
                        onDark
                            ? "border-paper/25 bg-paper/6 text-paper placeholder:text-paper/40 focus:border-rose focus:shadow-[0_0_0_1px_var(--rose)]"
                            : "border-graphite/25 bg-sheet text-graphite placeholder:text-lead/60 focus:border-beret focus:shadow-[0_0_0_1px_var(--beret)]"
                    )}
                />
                <button
                    type="submit"
                    disabled={status === "working"}
                    className={cn(
                        "ui h-12 shrink-0 rounded-sm px-6 text-[1.05rem] transition-colors duration-150 disabled:opacity-60",
                        onDark
                            ? "bg-paper text-graphite hover:bg-white"
                            : "bg-graphite text-paper hover:bg-black"
                    )}
                >
                    {status === "working" ? "Sending…" : action}
                </button>
            </div>
            <p
                role="status"
                aria-live="polite"
                className={cn(
                    "mt-3 min-h-6 text-[0.95rem]",
                    status === "error" ? (onDark ? "text-rose" : "text-beret") : onDark ? "text-paper/75" : "text-lead"
                )}
            >
                {message}
            </p>
        </form>
    );
};
