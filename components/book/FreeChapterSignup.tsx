import { SignupForm } from "@/components/SignupForm";

const FreeChapterSignup = () => {
    return (
        <section id="free-chapter" aria-labelledby="free-chapter-title" className="on-dark scroll-mt-20 bg-graphite text-paper">
            <div className="shell grid gap-y-10 section-y lg:grid-cols-12 lg:gap-x-10">
                <div className="lg:col-span-5">
                    <h2 id="free-chapter-title" className="display title-section">
                        Read chapter&nbsp;1 free
                    </h2>
                </div>
                <div className="lg:col-span-7">
                    <p className="max-w-[34rem] text-[1.25rem] leading-relaxed text-paper">
                        Start with &ldquo;What is the Graphene Mentality?&rdquo; before you buy. It sets out the idea the rest
                        of the book builds on.
                    </p>
                    <p className="mt-4 max-w-[34rem] leading-relaxed text-paper/70">
                        You&rsquo;ll also get the weekly letter: one idea on focus, discipline or resilience. Unsubscribe from
                        any letter.
                    </p>
                    <SignupForm kind="chapter" action="Send me chapter 1" onDark className="mt-8 max-w-[34rem]" />
                </div>
            </div>
        </section>
    );
};

export default FreeChapterSignup;
