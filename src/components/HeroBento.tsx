import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import headshot from "../assets/stefan-headshot.webp";
import helix from "../assets/covers/pgx.svg";
import { publications, scholarMetrics } from "../types/publications";
import { SiteHeader } from "./SiteHeader";
import { enterAfter } from "../lib/motion";

const CARD = "#FFFFFF";
const CORNER_RADIUS = 28;
const PORTRAIT_BACKDROP = "linear-gradient(180deg, #E1E1D9 0%, #D9DBD6 45%, #CFD5D3 100%)";

/** Concave corner that rounds the main panel into the headline card. */
const InverseCorner = ({ className }: { className: string }) => (
    <span
        aria-hidden="true"
        className={`pointer-events-none absolute max-md:hidden ${className}`}
        style={{
            width: CORNER_RADIUS,
            height: CORNER_RADIUS,
            background: `radial-gradient(circle at 100% 0, transparent ${CORNER_RADIUS - 0.5}px, ${CARD} ${CORNER_RADIUS}px)`,
        }}
    />
);

const TILE =
    "enter group relative isolate flex w-full shrink-0 flex-col overflow-hidden transition-[scale] duration-150 active:scale-[0.99] lg:shrink";
const TILE_TITLE = "block text-pretty text-lg font-bold leading-[1.15] tracking-tight md:text-[1.375rem] short:text-xl";

const TileArrow = ({ className }: { className: string }) => (
    <span
        className={`h-11 w-11 shrink-0 place-items-center rounded-full bg-sand text-gray-900 transition-[rotate,background-color] duration-300 ease-out group-hover:-rotate-45 group-hover:bg-white ${className}`}
    >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </span>
);

interface HeroBentoProps {
    onContact: () => void;
}

export function HeroBento({ onContact }: HeroBentoProps) {
    return (
        <section
            className="relative flex w-full flex-col gap-3 bg-paper px-3 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] md:gap-4 md:px-5 md:pb-5 md:pt-4 lg:h-[100svh] lg:min-h-[640px]"
        >
            <div>
                <SiteHeader onContact={onContact} mobileNav />
            </div>

            {/* Bento */}
            <div className="flex min-h-0 flex-1 flex-col gap-3 md:gap-4 lg:flex-row">
                {/* Main panel. Phones get the name under the photo, so the whole
                    face shows. Wider screens cut the name into its corner. */}
                <div className="relative overflow-hidden rounded-[28px] bg-white md:h-[66svh] md:min-h-[500px] md:overflow-visible md:bg-transparent lg:h-auto lg:min-h-0 lg:flex-1">
                    <div
                        className="enter-panel relative h-[46svh] max-h-[430px] min-h-[280px] overflow-hidden md:absolute md:inset-0 md:h-auto md:max-h-none md:rounded-[28px]"
                        style={enterAfter(0.1)}
                    >
                        {/* Backdrop sampled from the portrait's studio wall so the
                            photo melts into the panel instead of sitting in a box. */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-0"
                            style={{ background: PORTRAIT_BACKDROP }}
                        />
                        <img
                            src={headshot}
                            alt="Portrait of Stefan Thottunkal"
                            loading="eager"
                            decoding="async"
                            // React 18 only passes this through in lower case.
                            {...{ fetchpriority: "high" }}
                            className="absolute inset-0 h-full w-full select-none object-cover object-[50%_30%] md:object-[50%_42%] lg:left-auto lg:w-auto lg:max-w-none lg:object-contain lg:[mask-image:linear-gradient(to_right,transparent,black_12%)]"
                            draggable={false}
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-black/5 max-md:hidden"
                        />
                    </div>

                    <div className="relative z-10 rounded-bl-[28px] bg-white px-6 pb-6 pt-5 md:absolute md:bottom-0 md:left-0 md:max-w-[34rem] md:rounded-tr-[28px] md:p-8 lg:max-xl:p-6">
                        <InverseCorner className="bottom-full left-0" />
                        <InverseCorner className="bottom-0 left-full" />

                        <h1 className="text-[clamp(2.75rem,1.5rem+3.8vw,5rem)] font-bold lg:max-xl:text-[3rem] leading-[0.9] tracking-[-0.04em] text-gray-900">
                            {["Stefan", "Thottunkal"].map((line, i) => (
                                <span key={line} className="block overflow-hidden pb-[0.06em]">
                                    <span className="enter-word block" style={enterAfter(0.2 + i * 0.09)}>
                                        {line}
                                    </span>
                                </span>
                            ))}
                        </h1>

                        <p
                            style={enterAfter(0.4)}
                            className="enter mt-3 text-balance leading-snug text-gray-600 md:max-w-[22rem] md:text-lg lg:max-xl:max-w-[19rem] lg:max-xl:text-base"
                        >
                            Medical student and Stanford researcher. I work on AI that helps doctors prescribe by your genes,
                            and with health startups.
                        </p>
                        <p style={enterAfter(0.48)} className="enter mt-2 flex gap-x-6 font-semibold text-gray-900">
                            {[
                                { to: "/cv", label: "See my CV" },
                                { to: "/experience", label: "What I can do" },
                            ].map(({ to, label }) => (
                                <Link key={to} to={to} className="text-link inline-flex min-h-11 items-center">
                                    {label}
                                </Link>
                            ))}
                        </p>
                    </div>
                </div>

                {/* Side column */}
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:flex lg:w-[clamp(232px,31svh,300px)] lg:shrink-0 lg:flex-col">
                    {/* Papers disc. Short laptop screens get a tile. */}
                    <Link
                        to="/research#papers"
                        style={enterAfter(0.2)}
                        className={`${TILE} @container aspect-square items-center justify-center rounded-full bg-gradient-to-br from-tan to-tan-deep text-center text-gray-900 squat:aspect-auto squat:flex-1 squat:rounded-[28px]`}
                    >
                        <span className="text-[34cqw] font-bold leading-[0.85] tracking-[-0.05em] squat:text-[4rem]">
                            {publications.length}
                        </span>
                        <span className="mt-[3cqw] max-w-[72cqw] text-balance text-[max(15px,7cqw)] font-semibold leading-tight squat:max-w-none">
                            papers, cited {scholarMetrics.citations} times
                        </span>
                        <span className="mt-[2.5cqw] text-[max(13px,5cqw)] leading-tight text-gray-800">
                            Scholar, {scholarMetrics.verified}
                        </span>
                    </Link>

                    {/* GenieRX, with the helix from its cover in the room the words leave */}
                    <Link
                        to="/project/pgx-llm-copilot"
                        style={enterAfter(0.3)}
                        className={`${TILE} on-ink aspect-square rounded-[28px] bg-gray-900 text-white lg:aspect-auto lg:min-h-0 lg:flex-[1.15]`}
                    >
                        <span className="p-4 pb-3 md:p-5 md:pb-3">
                            <span className={TILE_TITLE}>2nd in the US, 7th of 3,500 teams</span>
                            <span className="mt-1.5 block text-sm leading-snug text-white/80">
                                GenieRX<span className="max-md:hidden">, our prescribing AI,</span> in a Harvard competition
                            </span>
                        </span>
                        <span className="relative block min-h-0 flex-1 overflow-hidden">
                            <img
                                src={helix}
                                alt=""
                                width={1280}
                                height={720}
                                decoding="async"
                                className="absolute inset-0 h-full w-full object-cover object-[30%_50%] transition-transform duration-500 ease-out group-hover:scale-[1.03] short:hidden"
                            />
                        </span>
                        <TileArrow className="absolute bottom-4 right-4 hidden md:bottom-5 md:right-5 md:grid lg:[@media(max-height:690px)]:hidden" />
                    </Link>

                    {/* Government work */}
                    <Link
                        to="/policy"
                        style={enterAfter(0.4)}
                        className={`${TILE} on-ink col-span-2 justify-between gap-3 rounded-[28px] bg-gradient-to-b from-oxblood to-oxblood-deep p-5 text-white md:col-span-1 md:aspect-square lg:aspect-auto lg:min-h-0 lg:flex-1`}
                    >
                        <span className={TILE_TITLE}>Policy officer in the Australian government</span>
                        <span className="flex items-end justify-between gap-3">
                            <span className="text-pretty text-sm leading-snug text-white/80">
                                Disability, and redress for abuse survivors, <span className="whitespace-nowrap">2021–2022</span>
                            </span>
                            <TileArrow className="grid short:hidden" />
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
