import type { Role } from "../types/roles";
import { More } from "./More";
import { Tags } from "./Tags";

/** What the one-line summary leaves out. The Experience page and the CV also
 *  list what came of each role. */
export const RoleDetail = ({ role, onCard = false }: { role: Role; onCard?: boolean }) => (
    <More label="What I did" about={`${role.title}, ${role.organization}`} className="mt-3">
        <p className="max-w-[62ch] leading-relaxed text-gray-700">{role.detail}</p>
        <p className="mt-3 max-w-[62ch] leading-relaxed text-gray-700">
            <span className="font-semibold text-gray-900">My part:</span> {role.ownership}
        </p>
        <Tags tags={role.tags} onCard={onCard} className="mt-4" />
    </More>
);
