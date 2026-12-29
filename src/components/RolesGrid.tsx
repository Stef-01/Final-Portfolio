import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Role } from "../types/roles";
import { RoleCard } from "./RoleCard";

interface RolesGridProps {
  roles: Role[];
  title: string;
  intro: string;
}

export const RolesGrid = ({ roles, title, intro }: RolesGridProps) => (
  <section className="px-3 pt-20 md:px-8 md:pt-28">
    <div className="mx-auto max-w-6xl">
      <h2 className="t-h1 px-1 font-bold text-gray-900 md:px-0">{title}</h2>
      <p className="mt-4 max-w-[62ch] px-1 text-lg leading-relaxed text-gray-700 md:px-0">{intro}</p>

      <ul className="mt-10 grid gap-3 md:grid-cols-2 md:gap-4">
        {roles.map((role) => (
          <RoleCard
            key={role.id}
            role={role}
            action={
              role.link && (
                <Link to={role.link} className="btn btn-ink">
                  Read the case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )
            }
          />
        ))}
      </ul>
    </div>
  </section>
);
