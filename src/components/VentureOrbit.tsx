import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Building2,
  ChefHat,
  Droplets,
  Eye,
  Glasses,
  Handshake,
  Pill,
  Sprout,
} from "lucide-react";
import { useWindowWidth } from "../hooks/useWindowWidth";

/**
 * VentureOrbit
 * ---------------------------------------------------------------------------
 * Minimal radial map of the industry work: "Industry" sits at the center and
 * the nine ventures ring it as plain white bubbles joined by hairlines. No
 * color — the only signal is weight and contrast. Hovering / focusing a
 * bubble lifts it, darkens its hairline, and writes the real role into the
 * caption under the center title, so nothing floats or shifts the layout.
 *
 * Absolutely-positioned bubbles over an SVG hairline layer, from tablets up.
 * The Industry page hides it on phones, where the cards below say the same.
 */

type Cat = "Building" | "Consulting" | "Advising";

interface Venture {
  id: string;
  /** Short label printed under the bubble. */
  label: string;
  /** Full name, written into the caption. */
  name: string;
  role: string;
  cat: Cat;
  Icon: LucideIcon;
}

const RAW: Venture[] = [
  {
    id: "coethia",
    label: "Coethia",
    name: "Coethia",
    role: "Partnerships and Strategy Officer",
    cat: "Building",
    Icon: Handshake,
  },
  {
    id: "casa",
    label: "Casa",
    name: "Casa",
    role: "Founder of an app that helps people cook",
    cat: "Building",
    Icon: ChefHat,
  },
  {
    id: "genierx",
    label: "GenieRX",
    name: "GenieRX",
    role: "Team Leader, then Director. 2nd in the US, 7th of 3,500 teams worldwide",
    cat: "Building",
    Icon: Pill,
  },
  {
    id: "adcem",
    label: "Adcem Fidson",
    name: "Adcem Fidson JV",
    role: "Product intern, on home dialysis for Nigeria",
    cat: "Building",
    Icon: Droplets,
  },
  {
    id: "aether",
    label: "Aether AI",
    name: "Aether AI",
    role: "Student Project Manager, on clinical AI as a business",
    cat: "Consulting",
    Icon: Bot,
  },
  {
    id: "hfte",
    label: "HFTE",
    name: "Healthcare from the Eye",
    role: "Student Project Manager on an oculomics device",
    cat: "Consulting",
    Icon: Eye,
  },
  {
    id: "consulting",
    label: "Stanford Consulting",
    name: "Stanford Health Consulting",
    role: "Student Consultant, on cutting readmissions",
    cat: "Consulting",
    Icon: Building2,
  },
  {
    id: "xr",
    label: "Stanford XR",
    name: "Stanford XR Hack the Bay",
    role: "Team Lead. 1st place for Social Good",
    cat: "Building",
    Icon: Glasses,
  },
  {
    id: "nora",
    label: "NORA",
    name: "NORA",
    role: "Advisor to an early-stage health venture",
    cat: "Advising",
    Icon: Sprout,
  },
];

/**
 * Ellipse radii as a share of the stage box. Narrow viewports get a taller,
 * rounder stage so the nine bubbles keep their breathing room; the same radii
 * drive the bubbles and the hairlines, so the two can never disagree.
 */
const WIDE = { rx: 41, ry: 35.5, aspect: "1040 / 690" };
const NARROW = { rx: 36, ry: 39, aspect: "1 / 1" };

const UNITS = RAW.map((v, i) => {
  const a = ((-90 + i * (360 / RAW.length)) * Math.PI) / 180;
  return { ...v, cos: Math.cos(a), sin: Math.sin(a) };
});

const layout = (compact: boolean) => {
  const { rx, ry } = compact ? NARROW : WIDE;
  return UNITS.map((v) => ({
    ...v,
    // Rounded, because Node and browsers can differ in the last digit.
    left: Number((50 + rx * v.cos).toFixed(3)),
    top: Number((50 + ry * v.sin).toFixed(3)),
  }));
};

const DEFAULT_CAPTION = "Nine ventures I founded, helped build, or advised";

export function VentureOrbit() {
  const width = useWindowWidth();
  const [active, setActive] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const current = active ?? pinned;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinned(null);
        setActive(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ----- Desktop: radial map -----
  const compact = width > 0 && width < 900;
  const nodes = layout(compact);
  const cur = current ? nodes.find((v) => v.id === current) ?? null : null;

  return (
    <div className="vo-wrap">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div
        className={`vo-stage${compact ? " vo-compact" : ""}${cur ? " vo-dim" : ""}`}
        style={{ aspectRatio: compact ? NARROW.aspect : WIDE.aspect }}
      >
        <svg
          className="vo-lines"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {nodes.map((v) => (
            <line
              key={v.id}
              x1="50"
              y1="50"
              x2={v.left}
              y2={v.top}
              className={`vo-line${current === v.id ? " vo-on" : ""}`}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <div className="vo-center">
          <h2 className="vo-title">Industry</h2>
          <p className={`vo-sub${cur ? " vo-sub-role" : ""}`}>
            {cur ? (
              <>
                <span className="vo-sub-cat">{cur.cat}</span>
                <span className="vo-sub-name">{cur.name}</span>
                <span className="vo-sub-line">{cur.role}</span>
              </>
            ) : (
              DEFAULT_CAPTION
            )}
          </p>
        </div>

        {nodes.map((v) => (
          <div
            key={v.id}
            className={`vo-node${current === v.id ? " vo-active" : ""}`}
            style={{ left: `${v.left}%`, top: `${v.top}%` }}
          >
            <button
              type="button"
              className="vo-bubble"
              aria-pressed={pinned === v.id}
              aria-label={`${v.name}: ${v.role}`}
              onMouseEnter={() => setActive(v.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(v.id)}
              onBlur={() => setActive(null)}
              onClick={() => setPinned((p) => (p === v.id ? null : v.id))}
            >
              <v.Icon className="vo-ico" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <span className="vo-label">{v.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const CSS = `
.vo-wrap { width: 100%; }

.vo-title {
  margin: 0;
  font-size: clamp(2rem, 1.4rem + 2.6vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.04;
  color: var(--color-gray-900);
}
.vo-sub {
  margin: 10px 0 0;
  font-size: 16px;
  line-height: 1.45;
  color: var(--color-gray-600);
}

/* ----- Desktop stage ----- */
.vo-stage {
  position: relative;
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
}
.vo-lines { position: absolute; inset: 0; width: 100%; height: 100%; }
.vo-line { stroke: var(--color-gray-300); stroke-width: 1; transition: stroke .2s ease; }
.vo-stage.vo-dim .vo-line { stroke: var(--color-gray-200); }
.vo-line.vo-on { stroke: var(--color-oxblood); }

/* Only the title is centered on the hub, so the caption can grow from one line
   to three on hover without nudging it. */
.vo-center {
  position: absolute;
  left: 50%; top: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  z-index: 2;
  pointer-events: none;
}
/* Fades the hairlines out before they reach the words in the middle. */
.vo-center::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: -90px -200px -140px;
  background: radial-gradient(closest-side, var(--color-paper) 72%, transparent);
}
.vo-stage.vo-compact .vo-center::before { inset: -50px -110px -100px; }
.vo-center .vo-sub {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  width: min(460px, 52vw);
  margin: 0;
}
.vo-sub-role { display: flex; flex-direction: column; gap: 1px; }
.vo-sub-cat { font-size: 14px; color: var(--color-gray-600); }
.vo-sub-name { font-weight: 600; color: var(--color-gray-900); }
.vo-sub-line { font-size: 15px; color: var(--color-gray-700); }

/* The node box is exactly the bubble, so the hairline meets the bubble's
   center; the label hangs off it absolutely and never shifts that anchor. */
.vo-node {
  position: absolute;
  transform: translate(-50%, -50%);
  z-index: 3;
  width: clamp(72px, 7.2vw, 96px);
  aspect-ratio: 1;
  transition: opacity .2s ease;
}
.vo-stage.vo-dim .vo-node:not(.vo-active) { opacity: .5; }

.vo-bubble {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #ffffff;
  cursor: pointer;
  transition: transform .2s ease, background-color .2s ease;
}
.vo-bubble:hover, .vo-node.vo-active .vo-bubble {
  transform: translateY(-3px);
  background: var(--color-sand);
}
.vo-bubble:focus-visible { outline: 2px solid var(--color-oxblood); outline-offset: 3px; }
.vo-ico { width: 26px; height: 26px; color: var(--color-gray-900); }

.vo-label {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
  max-width: 150px;
  padding: 0 6px;
  background: var(--color-paper);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
  color: var(--color-gray-700);
  transition: color .2s ease;
}
.vo-node.vo-active .vo-label { color: var(--color-gray-900); }

.vo-stage.vo-compact .vo-label { max-width: 116px; font-size: 14px; }
.vo-stage.vo-compact .vo-node { width: 66px; }
.vo-stage.vo-compact .vo-ico { width: 22px; height: 22px; }
.vo-stage.vo-compact .vo-center .vo-sub { width: min(300px, 60vw); }

@media (prefers-reduced-motion: reduce) {
  .vo-line, .vo-node, .vo-bubble, .vo-label { transition: none; }
}
`;
