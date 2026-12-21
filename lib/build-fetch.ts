/* Fetch for reads made while the site is built. The build renders pages in
 * many worker processes at once, and each reads from Vlozi; a burst of new
 * connections can fail to connect on a slow network. So each process sends
 * one request at a time (reusing its connection), and a dropped connection, a busy server
 * (429) or a server error (5xx) is tried again with growing, slightly random
 * waits (about 1, 2, 4 and 8 seconds, 5 tries in all) before the build is
 * stopped. Any other answer is returned as it is. */

const ATTEMPTS = 5;
const MAX_OPEN = 1;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const worthRetrying = (status: number) => status === 429 || status >= 500;

/* A small queue: at most MAX_OPEN requests in flight in this process. */
let open = 0;
const waiting: (() => void)[] = [];
async function slot<T>(run: () => Promise<T>): Promise<T> {
    // A freed slot is handed straight to the next in line, so the count never overshoots.
    if (open >= MAX_OPEN) await new Promise<void>((resolve) => waiting.push(resolve));
    else open++;
    try {
        return await run();
    } finally {
        const next = waiting.shift();
        if (next) next();
        else open--;
    }
}

export async function buildFetch(url: string, init?: RequestInit): Promise<Response> {
    for (let attempt = 1; ; attempt++) {
        try {
            const res = await slot(() => fetch(url, init));
            if (!worthRetrying(res.status) || attempt === ATTEMPTS) return res;
        } catch (err) {
            if (attempt === ATTEMPTS) throw err;
        }
        // Random spread so many processes retrying together don't make a new burst.
        await wait(1000 * 2 ** (attempt - 1) * (0.5 + Math.random()));
    }
}
