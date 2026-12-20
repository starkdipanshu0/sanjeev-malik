import { RichText } from "@/components/RichText";
import type { HomePage } from "@/lib/content";

/* The book's own sequence (Part II of the contents, and the diagram in
 * "Why do you need The Graphene Mentality?"). It is a real ordered process, so
 * it is drawn as one line with stations, horizontal on wide screens and
 * vertical on phones. The text comes from Vlozi ("Home page"). */
const MethodSection = ({ method }: { method: HomePage["method"] }) => {
    return (
        <section aria-labelledby="method-title" className="on-dark bg-graphite text-paper">
            <div className="shell section-y">
                <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
                    <h2 id="method-title" className="display title-section lg:col-span-6">
                        {method.heading}
                    </h2>
                    <p className="max-w-[36rem] self-end text-[1.125rem] leading-relaxed text-paper/75 lg:col-span-6">
                        {method.intro}
                    </p>
                </div>

                <ol
                    style={{ "--steps": method.steps.length } as React.CSSProperties}
                    className="relative mt-16 grid gap-10 pl-10 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-paper/25 lg:mt-20 lg:grid-cols-[repeat(var(--steps),minmax(0,1fr))_auto] lg:gap-8 lg:pl-0 lg:before:inset-x-0 lg:before:bottom-auto lg:before:left-0 lg:before:top-[7px] lg:before:h-px lg:before:w-auto">
                    {method.steps.map((step, i) => (
                        <li key={step.name} className="relative lg:pt-12">
                            <span
                                aria-hidden
                                className="absolute -left-10 top-1.5 size-[15px] rounded-full border-2 border-rose bg-graphite lg:left-0 lg:top-0"
                            />
                            <p className="ui text-[1rem] text-rose">Step {i + 1}</p>
                            <h3 className="display mt-1 text-[2.5rem] md:text-[2.75rem]">{step.name}</h3>
                            <p className="ui mt-2 text-[1.05rem] text-paper">{step.subtitle}</p>
                            <p className="mt-3 max-w-[20rem] leading-relaxed text-paper/70">{step.text}</p>
                            {step.chapters && <p className="ui mt-4 text-[0.95rem] text-paper/50">{step.chapters}</p>}
                        </li>
                    ))}
                    <li className="relative lg:pt-12">
                        <span aria-hidden className="absolute -left-10 top-1.5 size-[15px] rounded-full bg-rose lg:left-0 lg:top-0" />
                        <h3 className="display text-[2.5rem] text-rose md:text-[2.75rem]">Goal</h3>
                    </li>
                </ol>

                <RichText
                    html={method.closingHtml}
                    className="mt-16 border-t border-paper/15 pt-8 text-paper/75 [&_a]:link-on-dark"
                />
            </div>
        </section>
    );
};

export default MethodSection;
