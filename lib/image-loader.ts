/* next/image loader for the static export.
 *
 * A static site has no server to resize photos, so scripts/build-images.mjs
 * writes WebP copies of every JPEG and PNG in public/ at each width in
 * image-widths.json, under public/_img/. This loader points each srcset entry
 * at the matching copy: /images/author.jpg at 640px becomes
 * /_img/images/author-640.webp.
 *
 * Anything else is passed through unchanged: full URLs (photos uploaded to
 * Vlozi Media, which may be swapped in for any site photo), SVGs and GIFs. */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
    const local = /^\/[^?#]*\.(jpe?g|png)$/i;
    if (!local.test(src)) return src;
    const path = `/_img${src.replace(/\.(jpe?g|png)$/i, "")}-${width}.webp`;
    // srcset separates entries with spaces, so names like "WhatsApp Image …"
    // must be encoded. Decoding first keeps an already-encoded path intact.
    return encodeURI(decodeURI(path));
}
