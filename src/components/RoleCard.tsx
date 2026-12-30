import type { ReactNode } from "react";
import type { Role } from "../types/roles";
import { RoleDetail } from "./RoleDetail";

/** One role on a white card. `action` holds the card's button, if it has one.
 *  An odd last card spans the row, with its text beside the title, so it never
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
                    <br />
                    {role.period}
                </p>
            </div>
            <div className="mt-5 md:group-last/card:group-odd/card:mt-0">
                <p className="max-w-[46ch] text-lg leading-snug text-gray-800">{role.summary}</p>
                <RoleDetail role={role} onCard />
            </div>
        </div>
        {action && <div className="mt-auto pt-5">{action}</div>}
    </li>
);
