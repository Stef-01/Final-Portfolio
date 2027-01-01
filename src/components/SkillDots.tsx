import { countsOf, isMine } from "../types/experience";
import type { Skill } from "../types/experience";

const dot = "block rounded-full border-[2.5px]";
const mine = "border-oxblood bg-oxblood";
const shared = "border-oxblood/45";

/** One dot for each piece of work, filled in when I led it or did it myself. Filled ones first.
 *  The numbers are in the text beside it, so the dots are decoration. */
export const SkillDots = ({ skill, large = false }: { skill: Skill; large?: boolean }) => (
    <span aria-hidden="true" className={`flex flex-wrap ${large ? "gap-3" : "gap-1.5"}`}>
        {[...skill.tasks].sort((a, b) => Number(isMine(b.part)) - Number(isMine(a.part))).map((task) => (
            <span
                key={task.text}
                className={`${dot} ${large ? "h-7 w-7 border-[3px]" : "h-3.5 w-3.5"} ${isMine(task.part) ? mine : shared}`}
            />
        ))}
    </span>
);

/** What the two kinds of dot mean. With a skill, it counts them too. */
export const DotsKey = ({ skill, className = "" }: { skill?: Skill; className?: string }) => (
    <ul className={`flex flex-wrap gap-x-6 gap-y-1.5 text-base text-gray-600 ${className}`}>
        {[
            { look: mine, label: skill ? `Led or did ${countsOf(skill).mine} myself` : "I led it or did it myself" },
            { look: shared, label: skill ? `Did ${countsOf(skill).shared} with others` : "I did it with others" },
        ].map(({ look, label }) => (
            <li key={label} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className={`${dot} h-3.5 w-3.5 ${look}`} />
                {label}
            </li>
        ))}
    </ul>
);
