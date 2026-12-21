/* Fetch for reads made while the site is built. The build renders pages in
 * parallel, and a burst of requests can now and then fail to connect, or meet
 * a busy server, so those are tried again (up to 3 times, a moment apart)
 * before the build is stopped. Any other answer is returned as it is. */

const ATTEMPTS = 3;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const worthRetrying = (status: number) => status === 429 || status >= 500;

export async function buildFetch(url: string, init?: RequestInit): Promise<Response> {
    for (let attempt = 1; ; attempt++) {
        try {
            const res = await fetch(url, init);
            if (!worthRetrying(res.status) || attempt === ATTEMPTS) return res;
        } catch (err) {
            if (attempt === ATTEMPTS) throw err;
        }
        await wait(1000 * attempt);
    }
}
