import { SignupForm } from "@/components/SignupForm";
import { SIGNUP_OPEN } from "@/lib/constants";
import type { BookPage } from "@/lib/content";

/* The text comes from Vlozi ("Book page"). Hidden until the chapter signup
 * form exists (SIGNUP_OPEN). */
const FreeChapterSignup = ({ chapter }: { chapter: BookPage["freeChapter"] }) => {
    if (!SIGNUP_OPEN.chapter) return null;
    return (
        <section id="free-chapter" aria-labelledby="free-chapter-title" className="on-dark scroll-mt-20 bg-graphite text-paper">
            <div className="shell grid gap-y-10 section-y lg:grid-cols-12 lg:gap-x-10">
                <div className="lg:col-span-5">
                    <h2 id="free-chapter-title" className="display title-section">
                        {chapter.heading}
                    </h2>
                </div>
                <div className="lg:col-span-7">
                    <p className="max-w-[34rem] text-[1.25rem] leading-relaxed text-paper">
                        {chapter.text}
                    </p>
                    <p className="mt-4 max-w-[34rem] leading-relaxed text-paper/70">
                        {chapter.note}
                    </p>
                    <SignupForm kind="chapter" action={chapter.button} onDark className="mt-8 max-w-[34rem]" />
                </div>
            </div>
        </section>
    );
};

export default FreeChapterSignup;
