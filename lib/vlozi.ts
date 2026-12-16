/* What the visitor's browser sends to Vlozi: newsletter signups and the
 * Sunday-session request. Plain fetch, no SDK.
 *
 * Neither needs an API key. The id in each URL names the signup form or form
 * in the author's Vlozi workspace, and is fine to show in page source: Vlozi
 * guards these doors with a honeypot and per-visitor rate limits, and a
 * newsletter address only joins the list once its owner confirms by email. */

import { VLOZI_FORMS } from "@/lib/constants";

const BASE_URL = process.env.NEXT_PUBLIC_VLOZI_BASE_URL ?? "https://api.vlozi.app";

/* An error worth showing as it is. */
export class VloziError extends Error {
    constructor(message: string, readonly status: number) {
        super(message);
    }
}

function messageFor(status: number): string {
    if (status === 422) return "Check the details and try again.";
    if (status === 429) return "Too many tries in a row. Wait a minute and try again.";
    return "That didn't go through. Check your connection and try again.";
}

/* Vlozi's spam trap: a field people never see. Anything that fills it in is
 * marked as spam and dropped quietly. Both doors use this name by default. */
export const HONEYPOT_FIELD = "botcheck";

async function post(path: string, body: Record<string, string>): Promise<void> {
    let res: Response;
    try {
        res = await fetch(`${BASE_URL}${path}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(body),
        });
    } catch {
        throw new VloziError(messageFor(0), 0);
    }
    if (!res.ok) throw new VloziError(messageFor(res.status), res.status);
}

export type SignupSource = "newsletter" | "chapter";

/** Add an address to the author's newsletter. Vlozi emails a confirmation link first. */
export function subscribe(email: string, source: SignupSource, trap = ""): Promise<void> {
    const formId = source === "chapter" ? VLOZI_FORMS.chapterSignup : VLOZI_FORMS.newsletterSignup;
    return post(`/newsletter/f/${encodeURIComponent(formId)}`, { email, [HONEYPOT_FIELD]: trap });
}

/** Send a Sunday-session request. The author gets it by email and in Vlozi Forms. */
export function requestSession(fields: Record<string, string>): Promise<void> {
    return post(`/forms/f/${encodeURIComponent(VLOZI_FORMS.sessionRequest)}`, fields);
}
