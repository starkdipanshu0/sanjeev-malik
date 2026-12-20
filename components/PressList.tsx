import { getPress } from "@/lib/content";

/* Independent coverage: real headlines, dated, each linking to the source.
 * Edited in Vlozi ("Press coverage"), shown in the order set there. */
export const PressList = async () => {
    const press = await getPress();
    return (
        <ul className="border-t border-rule">
            {press.map((item) => (
                <li key={item.href} className="border-b border-rule">
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="group block py-4">
                        <span className="ui block text-[0.95rem] text-lead">
                            {item.outlet}, {item.date}
                        </span>
                        <span className="mt-1 block leading-snug text-graphite underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-beret">
                            {item.headline}
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    );
};
