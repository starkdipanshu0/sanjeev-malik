import Image from "next/image";
import type { AboutPage } from "@/lib/content";

/* Vision and mission from Vlozi ("About page"). */
const Visions = ({ about }: { about: AboutPage }) => {
    return (
        <section aria-labelledby="vision-title" className="on-dark bg-graphite text-paper">
            <div className="shell grid gap-y-10 section-y lg:grid-cols-12 lg:gap-x-10">
                <h2 id="vision-title" className="display title-section lg:col-span-5">
                    {about.visionHeading}
                </h2>

                <div className="lg:col-span-7">
                    <p className="headline max-w-[16ch] text-[2.5rem] leading-[1.02] md:text-[3.5rem] xl:text-[4rem]">
                        {about.vision}
                    </p>

                    <div className="mt-12 max-w-[36rem] border-t border-paper/20 pt-6">
                        <h3 className="ui text-[1.05rem] text-paper/65">{about.missionHeading}</h3>
                        <p className="mt-3 text-[1.125rem] leading-relaxed text-paper/85">
                            {about.mission}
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
