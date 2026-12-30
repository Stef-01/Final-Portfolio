import type { Role } from "../types/roles";
import { More } from "./More";
import { Tags } from "./Tags";

/** Everything about a role that the one-line summary leaves out. */
export const RoleDetail = ({ role, onCard = false }: { role: Role; onCard?: boolean }) => (
    <More label="What I did" about={`${role.title}, ${role.organization}`} className="mt-3">
        <p className="max-w-[62ch] leading-relaxed text-gray-700">{role.detail}</p>
        <ul className="mt-3 max-w-[62ch] list-disc space-y-1.5 pl-5 text-gray-600 marker:text-tan-deep">
            {role.deliverables.map((item) => (
                <li key={item} className="pl-1 leading-relaxed">
                    {item}
                </li>
            ))}
        </ul>
        <Tags tags={role.tags} onCard={onCard} className="mt-4" />
    </More>
);
