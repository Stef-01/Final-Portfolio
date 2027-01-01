import { useEffect, useId, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { enterAfter, SPRING } from "../lib/motion";

// The header is on every page; its entrance plays once per visit, not on
// every route change.
let headerHasEntered = false;

const navItems = [
    { label: "Research", to: "/research" },
    { label: "Policy", to: "/policy" },
    { label: "Industry", to: "/industry" },
    { label: "Teaching", to: "/education" },
    { label: "Talks", to: "/presentations" },
    { label: "Bio", to: "/bio" },
];

interface SiteHeaderProps {
    onContact: () => void;
    /** Show the section links as a row on small screens. */
    mobileNav?: boolean;
}

/** Section links with a highlight that slides to the hovered link and rests
 *  on the current page. `tight` leaves room for a button beside it on phones. */
export function NavPill({ className, label, tight = false }: { className: string; label: string; tight?: boolean }) {
    const { pathname } = useLocation();
    const indicatorId = useId();
    const [hovered, setHovered] = useState<string | null>(null);
    const activeTo = navItems.find((item) => pathname === item.to)?.to ?? null;
    const highlighted = hovered ?? activeTo;

    return (
        <nav aria-label={label} className={className} onMouseLeave={() => setHovered(null)}>
            {navItems.map((item) => (
                <NavLink
                    key={item.to}
                    to={item.to}
                    end
                    onMouseEnter={() => setHovered(item.to)}
                    onFocus={() => setHovered(item.to)}
                    onBlur={() => setHovered(null)}
                    className={`relative isolate inline-flex min-h-11 flex-auto items-center justify-center rounded-full py-2 text-xs font-medium text-gray-800 transition-transform duration-150 active:scale-[0.97] md:min-h-10 md:px-3 md:text-[15px] lg:px-4 ${
                        tight ? "px-0.5 min-[375px]:text-[13px] min-[430px]:text-sm" : "px-1 min-[350px]:text-[13px] min-[390px]:text-sm"
                    }`}
                >
                    {highlighted === item.to && (
                        <motion.span
                            layoutId={indicatorId}
                            transition={SPRING}
                            className={`absolute inset-0 -z-10 rounded-full ${
                                item.to === activeTo ? "bg-white" : "bg-white/60"
                            }`}
                        />
                    )}
                    {item.label}
                </NavLink>
            ))}
        </nav>
    );
}

/** Logo, section pill, and Contact button shared by every page. */
export function SiteHeader({ onContact, mobileNav = false }: SiteHeaderProps) {
    const [playEntrance] = useState(() => !headerHasEntered);

    useEffect(() => {
        headerHasEntered = true;
    }, []);

    const enter = playEntrance ? "enter" : "";

    return (
        <>
            <header className="flex h-14 shrink-0 items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
                <div className={enter}>
                    <Link
                        to="/"
                        className="group flex min-h-11 items-center gap-2.5 rounded-full"
                    >
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-gray-900 text-[13px] font-bold tracking-tight text-white transition-transform duration-300 ease-out group-hover:rotate-[-8deg]">
                            ST
                        </span>
                        <span className="flex flex-col leading-none">
                            <span className="text-base font-bold tracking-tight text-gray-900">
                                Stefan Thottunkal
                            </span>
                            <span className="mt-1 text-[13px] text-gray-600">
                                Macquarie · Stanford
                            </span>
                        </span>
                    </Link>
                </div>

                <div className={`${enter} hidden md:block`} style={enterAfter(0.08)}>
                    <NavPill label="Primary" className="flex items-center gap-0.5 rounded-full bg-sand p-1" />
                </div>

                <div className={`${enter} lg:justify-self-end`} style={enterAfter(0.16)}>
                    <button type="button" onClick={onContact} className="btn btn-ink">
                        Contact
                    </button>
                </div>
            </header>

            {mobileNav && (
                <div className={`${enter} mt-2 md:hidden`} style={enterAfter(0.12)}>
                    <NavPill
                        label="Sections"
                        className="flex rounded-full bg-sand p-1"
                    />
                </div>
            )}

        </>
    );
}
