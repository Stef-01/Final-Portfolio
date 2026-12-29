import type { ReactNode } from "react";
import type { Role } from "../types/roles";
import { Tags } from "./Tags";

/** One role on a white card. `action` holds the card's button, if it has one.
 *  An odd last card spans the row, with its list beside the text, so it never
 *  sits next to an empty space. */
export const RoleCard = ({ role, action }: { role: Role; action?: ReactNode }) => (
    <li
        id={`role-${role.id}`}
        className="group/card flex scroll-mt-8 flex-col rounded-[28px] bg-white p-6 md:p-8 md:last:odd:col-span-2"
    >
        <div className="md:group-last/card:group-odd/card:grid md:group-last/card:group-odd/card:grid-cols-2 md:group-last/card:group-odd/card:gap-x-20">
            <div>
                <h3 className="t-card font-bold text-gray-900">{role.title}</h3>
                <p className="mt-2 leading-snug text-gray-600">
                    <span className="font-medium text-gray-900">{role.organization}</span>
                    {role.location ? `, ${role.location}` : ""}
                    <br />
                    {role.period}
                </p>
                <p className="mt-5 max-w-[62ch] leading-relaxed text-gray-700">{role.summary}</p>
            </div>

            {role.deliverables.length > 0 && (
                <ul className="mt-4 max-w-[62ch] list-disc space-y-1.5 self-end pl-5 text-gray-600 marker:text-tan-deep">
                    {role.deliverables.map((item) => (
                        <li key={item} className="pl-1 leading-relaxed">
                            {item}
                        </li>
                    ))}
                </ul>
            )}
        </div>

        <Tags tags={role.tags} onCard className="mt-6" />
        {action && <div className="mt-auto pt-7">{action}</div>}
    </li>
);
