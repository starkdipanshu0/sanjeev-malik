import Image from "next/image";
import { cn } from "@/lib/utils";

interface BookCoverProps {
    /** Width classes; the height follows the cover's 646:1000 proportions. */
    className?: string;
    sizes: string;
    priority?: boolean;
    ref?: React.Ref<HTMLDivElement>;
}

/* The front cover standing upright, as a printed book: square spine edge,
 * slightly rounded fore-edge, a crease near the spine, a hairline so the white
 * cover separates from a light background, and the book shadow. Used wherever
 * the cover appears, so it looks the same on every page. */
export const BookCover = ({ className, sizes, priority = false, ref }: BookCoverProps) => (
    <div ref={ref} className={cn("relative aspect-[646/1000] rounded-r-[3px] shadow-book", className)}>
        <Image
            src="/images/book_cover_flat.jpg"
            alt="Cover of The Graphene Mentality by Lt Col Sanjeev Malik"
            fill
            priority={priority}
            sizes={sizes}
            className="rounded-r-[3px] object-cover"
        />
        <span aria-hidden className="absolute inset-y-0 left-[3%] w-px bg-black/10" />
        <span aria-hidden className="absolute inset-0 rounded-r-[3px] ring-1 ring-inset ring-black/10" />
    </div>
);
