import { CONTACT } from "@/lib/constants";

export type SignupKind = "newsletter" | "chapter";

/* Every email form on the site goes through here.
 *
 * Set NEXT_PUBLIC_SIGNUP_ENDPOINT to a mailing-list provider's form endpoint
 * (Buttondown, Kit, Mailchimp...) and signups are POSTed there as JSON
 * { email, kind }.
 *
 * Until one is configured, the request is handed to the visitor's mail app,
 * addressed to the author. That keeps the forms working end to end instead of
 * silently doing nothing, which is what they did before. */
const ENDPOINT = process.env.NEXT_PUBLIC_SIGNUP_ENDPOINT;

const MAIL_COPY: Record<SignupKind, { subject: string; body: (email: string) => string }> = {
    newsletter: {
        subject: "Newsletter signup",
        body: (email) => `Please add ${email} to your weekly newsletter.`,
    },
    chapter: {
        subject: "Chapter 1 of The Graphene Mentality",
        body: (email) => `Please send the free first chapter of The Graphene Mentality to ${email}.`,
    },
};

export type SignupResult = "sent" | "mail-app";

export async function requestSignup(email: string, kind: SignupKind): Promise<SignupResult> {
    if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, kind }),
        });
        if (!res.ok) throw new Error(`Signup failed with status ${res.status}`);
        return "sent";
    }

    const { subject, body } = MAIL_COPY[kind];
    window.location.href =
        `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body(email))}`;
    return "mail-app";
}
