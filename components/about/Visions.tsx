import Image from "next/image";

const Visions = () => {
    return (
        <section aria-labelledby="vision-title" className="on-dark bg-graphite text-paper">
            <div className="shell grid gap-y-10 section-y lg:grid-cols-12 lg:gap-x-10">
                <h2 id="vision-title" className="display title-section lg:col-span-5">
                    Vision
                </h2>

                <div className="lg:col-span-7">
                    <p className="headline max-w-[16ch] text-[2.5rem] leading-[1.02] md:text-[3.5rem] xl:text-[4rem]">
                        To empower a billion minds with the Graphene Mentality.
                    </p>

                    <div className="mt-12 max-w-[36rem] border-t border-paper/20 pt-6">
                        <h3 className="ui text-[1.05rem] text-paper/65">Mission</h3>
                        <p className="mt-3 text-[1.125rem] leading-relaxed text-paper/85">
                            To help students, professionals, leaders and athletes develop focus, resilience and
                            discipline for peak performance, by teaching the principles of the Graphene Mentality.
                        </p>
                    </div>

                    <Image
                        src="/images/sam_malik_signature.png"
                        alt="Signed, Sanjeev Malik"
                        width={764}
                        height={147}
                        className="mt-10 h-10 w-auto invert md:h-12"
                    />
                </div>
            </div>
        </section>
    );
};

export default Visions;
