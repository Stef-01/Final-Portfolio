import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartPulse,
  Hospital,
  Landmark,
  Laptop,
  Megaphone,
  Network,
  Pill,
  Rocket,
  Stethoscope,
  TrendingUp,
  Truck,
  UserRound,
  Wallet,
} from "lucide-react";
import { usePhoneLayout } from "../hooks/usePhoneLayout";

/**
 * StakeholderEcosystem
 * ---------------------------------------------------------------------------
 * Interactive healthcare-stakeholder ecosystem map for the Systems Map
 * section. Hovering / focusing / tapping a stakeholder spotlights it and its
 * connections; stakeholders tied to a real role (see ROLES) reveal a small
 * role label card.
 *
 * Desktop: an inline SVG node-graph (responsive via viewBox, keyboard
 * accessible, Esc clears the pinned selection).
 * Mobile (portrait phones): a stacked, zone-grouped list where the
 * role-bearing stakeholders show their role inline, so nothing needs a hover.
 *
 * Zero external dependencies beyond the repo's usePhoneLayout hook.
 */

type Zone = "fin" | "inn" | "care" | "pat";

interface NodeDef {
  id: string;
  x: number;
  y: number;
  Icon: LucideIcon;
  label: string[];
  zone: Zone;
}

// A real role played at a stakeholder: actual title + the institution.
interface RoleRef {
  title: string;
  org: string;
}

const NODES: NodeDef[] = [
  { id: "investors", x: 168, y: 170, Icon: TrendingUp, label: ["Investors", "and capital"], zone: "fin" },
  { id: "regulators", x: 429, y: 170, Icon: Landmark, label: ["Regulatory", "agencies"], zone: "fin" },
  { id: "pubhealth", x: 690, y: 170, Icon: Globe, label: ["Public health", "and NGOs"], zone: "fin" },
  { id: "payers", x: 951, y: 170, Icon: Wallet, label: ["Payers"], zone: "fin" },
  { id: "distributor", x: 225, y: 400, Icon: Truck, label: ["Distributors and", "wholesalers"], zone: "inn" },
  { id: "pharma", x: 100, y: 510, Icon: Pill, label: ["Pharmaceuticals"], zone: "inn" },
  { id: "biotech", x: 225, y: 510, Icon: FlaskConical, label: ["Biotech"], zone: "inn" },
  { id: "meddev", x: 350, y: 510, Icon: Stethoscope, label: ["Medical", "devices"], zone: "inn" },
  { id: "research", x: 100, y: 620, Icon: GraduationCap, label: ["Research and", "academia"], zone: "inn" },
  { id: "tech", x: 225, y: 620, Icon: Rocket, label: ["Accelerators and", "incubators"], zone: "inn" },
  { id: "healthit", x: 350, y: 620, Icon: Laptop, label: ["Health IT and", "digital health"], zone: "inn" },
  { id: "hospitals", x: 522, y: 400, Icon: Hospital, label: ["Hospitals"], zone: "care" },
  { id: "physicians", x: 709, y: 400, Icon: UserRound, label: ["Physicians"], zone: "care" },
  { id: "primarycare", x: 522, y: 620, Icon: Network, label: ["Primary care", "networks"], zone: "care" },
  { id: "employers", x: 950, y: 400, Icon: Building2, label: ["Employers"], zone: "pat" },
  { id: "patients", x: 950, y: 510, Icon: HeartPulse, label: ["Patients"], zone: "pat" },
  { id: "advocacy", x: 950, y: 620, Icon: Megaphone, label: ["Patient", "advocacy"], zone: "pat" },
];

const EDGES: Array<[string, string]> = [
  ["payers", "employers"], ["payers", "hospitals"], ["patients", "advocacy"],
  ["physicians", "patients"], ["hospitals", "primarycare"], ["hospitals", "physicians"],
  ["distributor", "hospitals"], ["distributor", "pharma"], ["distributor", "meddev"],
  ["distributor", "biotech"], ["tech", "meddev"], ["tech", "healthit"],
  ["healthit", "primarycare"], ["tech", "biotech"], ["tech", "pharma"],
  ["research", "meddev"], ["research", "biotech"], ["research", "pharma"],
];

// The real roles played at each stakeholder — up to 3 per node, each its own
// card. Titles and institutions are taken verbatim from the role record; edit
// here to tweak wording. Keep each entry to a real title + the institution.
const ROLES: Record<string, RoleRef[]> = {
  // Financing · Oversight · Public Health
  // (Investors & Capital intentionally left empty.)
  regulators: [
    { title: "Policy Officer", org: "Department of Social Services, NDIS Outcomes and Research Strategy" },
    { title: "Policy Officer", org: "Department of Social Services, NDIS Financial Policy and Strategy" },
    { title: "Intern", org: "Parliamentary Library, Parliament of Australia" },
  ],
  pubhealth: [
    { title: "Research Assistant and Consultant", org: "WHO GOARN" },
    { title: "Research Assistant", org: "NCEPH, Australian National University" },
  ],
  // Innovation & Supply
  // (Pharmaceuticals and Biotech intentionally left empty.)
  distributor: [
    { title: "Product and Business Development Intern", org: "Adcem Fidson JV and Stanford Seed" },
  ],
  meddev: [
    { title: "Student Project Manager", org: "Microsoft and Stanford Medicine HFTE" },
  ],
  research: [
    { title: "Research Assistant", org: "Han Lab, Stanford QSU" },
    { title: "Research Collaborator", org: "Harvard HSIL" },
  ],
  tech: [
    { title: "Program Lead", org: "TLIA Entrepreneurship Bootcamp, Nigeria" },
    { title: "Mentor", org: "SCPKU Hackathon" },
    { title: "Finalist and Category Winner", org: "Stanford XR Hack the Bay" },
  ],
  healthit: [
    { title: "GenieRX Team Leader", org: "Harvard HSIL" },
    { title: "M.S. Thesis", org: "AI in pharmacogenomic prescribing, Stanford" },
  ],
  // Care Delivery — Providers
  hospitals: [
    { title: "Student Consultant", org: "Stanford Medicine Readmissions project" },
  ],
  physicians: [
    { title: "Clinical Education Project Lead", org: "NOURISH Resident Curriculum" },
    { title: "Doctor of Medicine Student", org: "Macquarie University" },
  ],
  primarycare: [
    { title: "Lead Research Coordinator", org: "NOURISH, Stanford Medicine" },
    { title: "Research Officer", org: "ANU, Aboriginal and Torres Strait Islander preventive health" },
  ],
  // Patients & Community
  patients: [
    { title: "Nursing Assistant", org: "Baxter International, Belconnen Community Health" },
  ],
  advocacy: [
    { title: "Policy Officer", org: "Department of Social Services, National Redress Scheme" },
    { title: "Treasurer", org: "ANU BIPOC Department" },
  ],
};

const ZONES: Array<{ id: Zone; name: string }> = [
  { id: "fin", name: "Funding, oversight, and public health" },
  { id: "inn", name: "Innovation and supply" },
  { id: "care", name: "Care delivery" },
  { id: "pat", name: "Patients and community" },
];

const VB_W = 1120;
const VB_H = 790;
const NODE_BY_ID: Record<string, NodeDef> = NODES.reduce(
  (acc, n) => {
    acc[n.id] = n;
    return acc;
  },
  {} as Record<string, NodeDef>,
);

export function StakeholderEcosystem() {
  const isPhoneLayout = usePhoneLayout();
  const [active, setActive] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  // Hover/focus (active) takes priority so the card reveals on hover; a click
  // pins a selection (handy for touch + keyboard) that persists once the
  // pointer leaves.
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

  // ----- Mobile: stacked, zone-grouped list (roles shown inline) -----
  if (isPhoneLayout) {
    return (
      <div className="se-wrap">
        <style>{CSS}</style>
        <div className="se-m">
          {ZONES.map((z) => (
            <div key={z.id} className="se-m-zone">
              <div className="se-m-ztitle">{z.name}</div>
              <ul className="se-m-list">
                {NODES.filter((n) => n.zone === z.id).map((n) => {
                  const roles = ROLES[n.id];
                  return (
                    <li key={n.id} className="se-m-row">
                      <n.Icon className="se-m-icon" strokeWidth={1.6} aria-hidden="true" />
                      <div className="se-m-text">
                        <span className="se-m-name">{n.label.join(" ")}</span>
                        {roles && (
                          <div className="se-m-roles">
                            {roles.map((r, i) => (
                              <div key={i} className="se-m-rolebox">
                                <span className="se-m-rt">{r.title}</span>
                                <span className="se-m-ro">{r.org}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ----- Desktop: interactive SVG node-graph -----
  const neighbours = new Set<string>();
  const activeEdges = new Set<number>();
  if (current) {
    EDGES.forEach(([a, b], i) => {
      if (a === current || b === current) {
        activeEdges.add(i);
        neighbours.add(a === current ? b : a);
      }
    });
  }

  const toggle = (id: string) => {
    setPinned((p) => (p === id ? null : id));
  };

  const cardNode = current ? NODE_BY_ID[current] : null;
  const cardRoles = current ? ROLES[current] : undefined;

  let cardStyle: CSSProperties = {};
  if (cardNode && cardRoles) {
    const leftPct = (cardNode.x / VB_W) * 100;
    const topPct = (cardNode.y / VB_H) * 100;
    if (cardNode.zone === "pat") {
      cardStyle = { left: `calc(${leftPct}% - 16px)`, top: `${topPct}%`, transform: "translate(-100%, -50%)" };
    } else if (cardNode.zone === "fin") {
      const tx = cardNode.x < 240 ? "-12%" : cardNode.x > 880 ? "-88%" : "-50%";
      cardStyle = { left: `${leftPct}%`, top: `calc(${topPct}% + 34px)`, transform: `translate(${tx}, 0)` };
    } else {
      cardStyle = { left: `calc(${leftPct}% + 16px)`, top: `${topPct}%`, transform: "translate(0, -50%)" };
    }
  }

  return (
    <div className="se-wrap">
      <style>{CSS}</style>
      <div className="se-stage">
        <svg
          className={`se-map${current ? " se-dim" : ""}`}
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          width="100%"
          role="group"
          aria-label="Map of the groups in a health system. Select a group to see what it connects to and any role I had there."
        >
          <title>Who is who in a health system</title>

          <rect x={37} y={82} width={1045} height={160} rx={28} fill="#ffffff" />
          <rect x={37} y={254} width={375} height={456} rx={28} fill="#ffffff" />
          <rect x={428} y={254} width={375} height={456} rx={28} fill="#ffffff" />
          <rect x={819} y={254} width={263} height={456} rx={28} fill="#ffffff" />

          <g>
            {EDGES.map(([a, b], i) => {
              const na = NODE_BY_ID[a];
              const nb = NODE_BY_ID[b];
              const on = activeEdges.has(i);
              return (
                <line
                  key={i}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  className={`se-edge${on ? " se-on" : ""}`}
                />
              );
            })}
          </g>

          {/* After the lines, so their white outline breaks any line behind them. */}
          <text className="se-h" x={560} y={112} textAnchor="middle">Funding, oversight, and public health</text>
          <text className="se-h" x={224} y={284} textAnchor="middle">Innovation and supply</text>
          <text className="se-h" x={616} y={284} textAnchor="middle">Care delivery</text>
          <text className="se-h" x={950} y={284} textAnchor="middle">Patients and community</text>

          <g>
            {NODES.map((n) => {
              const isActive = current === n.id;
              const isNear = neighbours.has(n.id);
              const cls = "se-node" + (isActive ? " se-active" : "") + (isNear ? " se-near" : "");
              const roles = ROLES[n.id];
              return (
                <g
                  key={n.id}
                  className={cls}
                  role="button"
                  tabIndex={0}
                  aria-label={n.label.join(" ") + (roles ? `: ${roles.map((r) => r.title).join(", ")}` : "")}
                  onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(n.id); }}
                  onPointerLeave={(e) => { if (e.pointerType === "mouse") setActive(null); }}
                  onFocus={() => setActive(n.id)}
                  onBlur={() => setActive(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(n.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle(n.id);
                    }
                  }}
                >
                  <circle className="se-ring" cx={n.x} cy={n.y} r={33} />
                  <circle className="se-disc" cx={n.x} cy={n.y} r={28} />
                  <n.Icon className="se-icon" x={n.x - 13} y={n.y - 13} width={26} height={26} strokeWidth={1.6} aria-hidden="true" />
                  <text className="se-lab" x={n.x} y={n.y + 48} textAnchor="middle">
                    {n.label.map((ln, i) => (
                      <tspan key={i} x={n.x} dy={i === 0 ? 0 : 16}>
                        {ln}
                      </tspan>
                    ))}
                  </text>
                  {roles && (
                    <circle className="se-dot" cx={n.x + 21} cy={n.y - 21} r={4.5} fill="#ad906c" stroke="#fff" strokeWidth={1.5} />
                  )}
                </g>
              );
            })}
          </g>
        </svg>

        {cardNode && cardRoles && (
          <div className="se-cardstack se-show" style={cardStyle}>
            {cardRoles.map((r, i) => (
              <div className="se-card" key={i}>
                <div className="se-title">{r.title}</div>
                <div className="se-org">{r.org}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const CSS = `
.se-wrap { width: 100%; }
.se-stage { position: relative; width: 100%; max-width: 1100px; margin: 0 auto; }
.se-map { display: block; width: 100%; height: auto; }
.se-node { cursor: pointer; outline: none; transition: opacity .18s; }
.se-node .se-disc { fill: #f6f6f1; transition: transform .18s; transform-box: fill-box; transform-origin: center; }
.se-node .se-ring { fill: none; stroke: transparent; stroke-width: 2.5; transition: stroke .18s; transform-box: fill-box; transform-origin: center; }
.se-node .se-icon { color: var(--color-gray-700); transition: color .18s; }
.se-node .se-lab { font: 600 14px var(--font-sans); fill: var(--color-gray-800); stroke: #fff; stroke-width: 5px; stroke-linejoin: round; paint-order: stroke; }
.se-node.se-active .se-icon, .se-node.se-near .se-icon { color: var(--color-oxblood); }
.se-node:focus-visible .se-ring { stroke: var(--color-oxblood); }
.se-node.se-active .se-disc { fill: var(--color-sand); transform: scale(1.1); }
.se-node.se-active .se-ring { stroke: var(--color-oxblood); }
.se-map.se-dim .se-node:not(.se-active):not(.se-near) { opacity: .4; }
.se-edge { stroke: #c9c1b1; stroke-width: 1.5; opacity: .8; transition: stroke .18s, opacity .18s; }
.se-edge.se-on { stroke: var(--color-oxblood); stroke-width: 2; opacity: .9; }
.se-map.se-dim .se-edge:not(.se-on) { opacity: .12; }
.se-h { font: 700 16px var(--font-sans); letter-spacing: -.01em; fill: var(--color-gray-900); stroke: #fff; stroke-width: 8px; stroke-linejoin: round; paint-order: stroke; }
/* Hover card stack — up to 3 solid boxes near the node */
.se-cardstack {
  position: absolute; z-index: 5; pointer-events: none;
  display: flex; flex-direction: column; gap: 7px;
  width: max-content; max-width: 280px;
  opacity: 0; transition: opacity .14s ease;
}
.se-cardstack.se-show { opacity: 1; }
.se-card {
  padding: 9px 13px; border-radius: 14px;
  background: var(--color-gray-900);
  box-shadow: 0 12px 30px rgb(29 25 23 / .22);
}
.se-card .se-title { font: 700 14px/1.3 var(--font-sans); color: #fff; }
.se-card .se-org { margin-top: 2px; font: 500 13px/1.35 var(--font-sans); color: rgb(255 255 255 / .8); }

/* ----- Mobile layout ----- */
.se-m { display: flex; flex-direction: column; gap: 14px; }
.se-m-zone { border-radius: 28px; background: #ffffff; padding: 18px 18px 8px; }
.se-m-ztitle { font: 700 20px/1.2 var(--font-sans); letter-spacing: -.02em; color: var(--color-gray-900); margin-bottom: 12px; }
.se-m-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.se-m-row { display: flex; align-items: flex-start; gap: 10px; padding: 8px 2px; margin-bottom: 8px; }
.se-m-icon { width: 22px; height: 22px; flex: 0 0 auto; margin-top: 1px; color: var(--color-oxblood); }
.se-m-text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.se-m-name { font: 600 16px/1.4 var(--font-sans); color: var(--color-gray-900); }
.se-m-roles { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
.se-m-rolebox { display: flex; flex-direction: column; }
.se-m-rt { font: 600 15px/1.4 var(--font-sans); color: var(--color-gray-800); }
.se-m-ro { font: 400 15px/1.4 var(--font-sans); color: var(--color-gray-600); }

@media (prefers-reduced-motion: reduce) {
  .se-node, .se-node .se-disc, .se-node .se-icon, .se-edge, .se-cardstack { transition: none; }
}
`;
