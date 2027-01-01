import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import headshot from "../assets/stefan-headshot.webp";
import helix from "../assets/covers/pgx.svg";
import { scholarMetrics } from "../types/publications";
import { SiteHeader } from "./SiteHeader";
import { enterAfter } from "../lib/motion";

const CARD = "#FFFFFF";
const CORNER_RADIUS = 28;
const PORTRAIT_BACKDROP = "linear-gradient(180deg, #E1E1D9 0%, #D9DBD6 45%, #CFD5D3 100%)";

/** Concave corner that rounds the main panel into the headline card. */
const InverseCorner = ({ className }: { className: string }) => (
    <span
        aria-hidden="true"
        className={`pointer-events-none absolute ${className}`}
        style={{
            width: CORNER_RADIUS,
            height: CORNER_RADIUS,
            background: `radial-gradient(circle at 100% 0, transparent ${CORNER_RADIUS - 0.5}px, ${CARD} ${CORNER_RADIUS}px)`,
        }}
    />
);

interface HeroBentoProps {
    onContact: () => void;
}

export function HeroBento({ onContact }: HeroBentoProps) {
    return (
        <section
            className="relative flex w-full flex-col gap-3 bg-paper px-3 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] md:gap-4 md:px-5 md:pb-5 md:pt-4 lg:h-[100svh] lg:min-h-[640px]"
        >
            <SiteHeader onContact={onContact} mobileNav />

            {/* Bento */}
            <div className="flex min-h-0 flex-1 flex-col gap-3 md:gap-4 lg:flex-row">
                {/* Main panel */}
                <div className="relative h-[66svh] min-h-[500px] lg:h-auto lg:min-h-0 lg:flex-1">
                    <div
                        className="enter-panel absolute inset-0 overflow-hidden"
                        style={{ ...enterAfter(0.1), borderRadius: CORNER_RADIUS }}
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
                            className="absolute inset-0 h-full w-full select-none object-cover object-[50%_42%] lg:left-auto lg:w-auto lg:max-w-none lg:object-contain lg:[mask-image:linear-gradient(to_right,transparent,black_12%)]"
                            draggable={false}
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-black/5"
                        />
                    </div>

                    {/* Headline cut-out */}
                    <div
                        className="absolute bottom-0 left-0 z-10 max-w-[90%] p-6 md:max-w-[34rem] md:p-8"
                        style={{
                            backgroundColor: CARD,
                            borderTopRightRadius: CORNER_RADIUS,
                            borderBottomLeftRadius: CORNER_RADIUS,
                        }}
                    >
                        <InverseCorner className="bottom-full left-0" />
                        <InverseCorner className="bottom-0 left-full" />

                        <h1 className="font-bold leading-[0.9] tracking-[-0.04em] text-gray-900 text-[clamp(2.75rem,1.5rem+3.8vw,5rem)]">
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
                            className="enter mt-3 max-w-[22rem] text-balance text-base leading-snug text-gray-600 md:text-lg"
                        >
                            Medical student at Macquarie and researcher at Stanford, in precision medicine, clinical AI, and global health.
                        </p>
                    </div>
                </div>

                {/* Side column */}
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:flex lg:w-[clamp(220px,31svh,300px)] lg:shrink-0 lg:flex-col">
                    {/* Papers disc */}
                    <Link
                        to="/research#papers"
                        style={enterAfter(0.2)}
                        className="enter @container group relative isolate flex aspect-square w-full shrink-0 flex-col items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-tan to-tan-deep text-center text-gray-900 transition-[scale] duration-150 active:scale-[0.99]"
                    >
                        <span className="text-[34cqw] font-bold leading-[0.85] tracking-[-0.05em] tabular-nums">
                            {scholarMetrics.publications}
                        </span>
                        <span className="mt-[3cqw] max-w-[72cqw] text-balance text-[max(15px,7cqw)] font-semibold leading-tight">
                            papers, cited {scholarMetrics.citations} times
                        </span>
                        <span className="mt-[2.5cqw] text-[max(13px,5cqw)] leading-tight text-gray-800">
                            Scholar, {scholarMetrics.verified}
                        </span>
                    </Link>

                    {/* GenieRX card, on the helix from its cover */}
                    <Link
                        to="/project/pgx-llm-copilot"
                        style={enterAfter(0.3)}
                        className="enter on-ink group relative isolate flex aspect-square w-full flex-col justify-between overflow-hidden rounded-[28px] bg-gray-900 p-4 text-white transition-[scale] duration-150 active:scale-[0.99] md:p-5 lg:aspect-auto lg:min-h-[150px] lg:flex-[1.15]"
                    >
                        <img
                            src={helix}
                            alt=""
                            width={1280}
                            height={720}
                            decoding="async"
                            className="absolute inset-x-0 bottom-0 -z-10 h-[40%] w-full object-cover object-[30%_50%] md:h-[52%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <span>
                            <span className="block text-lg font-bold leading-[1.12] tracking-tight md:text-[1.375rem]">
                                2nd in the US, 7th of 3,500 teams
                            </span>
                            <span className="mt-1.5 block text-sm leading-snug text-white/80">
                                GenieRX<span className="max-md:hidden">, our prescribing AI,</span> in a Harvard competition
                            </span>
                        </span>
                        <span className="hidden h-11 w-11 place-items-center self-end md:grid rounded-full bg-sand text-gray-900 transition-[rotate,background-color] duration-300 ease-out group-hover:-rotate-45 group-hover:bg-white">
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                    </Link>

                    {/* Government work */}
                    <Link
                        to="/policy"
                        style={enterAfter(0.4)}
                        className="enter on-ink group relative col-span-2 flex flex-col justify-between gap-4 overflow-hidden rounded-[28px] bg-gradient-to-b from-oxblood to-oxblood-deep p-5 text-white transition-[scale] duration-150 active:scale-[0.99] md:col-span-1 md:aspect-square lg:aspect-auto lg:min-h-[180px] lg:flex-1"
                    >
                        <span className="text-pretty text-xl font-bold leading-[1.15] tracking-tight md:text-[1.375rem]">
                            Worked on disability and redress policy for the Australian government
                        </span>
                        <span className="flex items-end justify-between gap-4">
                            <span className="text-sm leading-snug text-white/80">Department of Social Services, <span className="whitespace-nowrap">2021–2022</span></span>
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand text-gray-900 transition-[rotate,background-color] duration-300 ease-out group-hover:-rotate-45 group-hover:bg-white">
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </span>
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
