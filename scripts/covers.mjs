// Draws the project covers in src/assets/covers. Run `node scripts/covers.mjs`
// after a change. Each one shows the idea behind a project, in the site's
// palette. They're illustrations: no screenshots, no patient data, no results.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "../src/assets/covers");

const c = {
    paper: "#f6f6f1",
    white: "#ffffff",
    sand: "#f7e9cb",
    tan: "#c9a97a",
    tanDeep: "#ad906c",
    ink: "#1d1917",
    inkSoft: "#3a332e",
    oxblood: "#8e2c36",
    oxbloodDeep: "#5c1820",
    turmeric: "#dba544",
    leaf: "#68724a",
    leafLight: "#98a26f",
    chili: "#b9473a",
    ice: "#dbe4e1",
};

const r1 = (n) => Math.round(n * 10) / 10;
const circle = (x, y, r, fill, extra = "") => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" ${extra}/>`;
const path = (d, fill = "none", extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (d, stroke, width, extra = "") =>
    `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

/** Small seeded generator, so a redraw gives the same picture. */
const seeded = (seed) => () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
};

const cover = (background, body, defs = "") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">${defs ? `<defs>${defs}</defs>` : ""}<rect width="1280" height="720" fill="${background}"/>${body}</svg>\n`;

/* Casa: the plate is the window of the house. */
function casa() {
    const fork = [
        ...[-20, 0, 20].map((dx) => line(`M${462 + dx} 352V412`, c.sand, 9)),
        line("M442 412Q442 446 462 446Q482 446 482 412", c.sand, 9),
        line("M462 446V560", c.sand, 12),
    ].join("");
    const knife = path("M806 352q0-8 8-4 34 26 30 112h-38Z", c.sand, `stroke="${c.sand}" stroke-width="5" stroke-linejoin="round"`) + line("M818 462V560", c.sand, 13);
    return cover(
        c.sand,
        [
            path("M0 640H1280V720H0Z", c.tan),
            path("M838 150h64v150h-64z", c.oxbloodDeep),
            ...[0, 1].map((i) => line(`M${858 + i * 30} 118c-16-20 16-34 0-56`, c.tan, 9)),
            path("M640 92 366 318Q352 332 372 336H396V640H884V336H908Q928 332 914 318Z", c.oxblood, `stroke="${c.oxblood}" stroke-width="14" stroke-linejoin="round"`),
            fork,
            knife,
            circle(640, 446, 134, c.white),
            circle(640, 446, 100, "none", `stroke="${c.sand}" stroke-width="7"`),
            // Dinner: greens, grain, and something in a sauce.
            path("M640 446m-78 0a78 78 0 0 1 78-78v78z", c.leaf),
            path("M640 446m0-78a78 78 0 0 1 67.5 117L640 446z", c.turmeric),
            path("M640 446l67.5 39a78 78 0 0 1-145.5-39z", c.chili),
            ...[[590, 420], [612, 398], [618, 430]].map(([x, y]) => circle(x, y, 7, c.leafLight)),
            ...[[664, 398], [688, 424], [662, 428], [690, 452]].map(([x, y]) => circle(x, y, 6, c.sand)),
        ].join(""),
    );
}

/* SWAAD: a thali, seen from above. */
function swaad() {
    const bowl = (x, y, r, food, bits, bit) =>
        circle(x, y, r, c.white) +
        circle(x, y, r - 11, food) +
        bits.map(([dx, dy, s]) => circle(x + dx, y + dy, s, bit)).join("");
    const rand = seeded(11);
    const toast = Array.from({ length: 13 }, () => {
        const a = rand() * Math.PI * 2;
        const d = Math.sqrt(rand()) * 84;
        return circle(548 + Math.cos(a) * d, 446 + Math.sin(a) * d, 5 + rand() * 8, c.tanDeep, 'opacity="0.75"');
    });
    const rice = Array.from({ length: 34 }, () => {
        const a = rand() * Math.PI * 2;
        const d = Math.sqrt(rand()) * 66;
        const x = 748 + Math.cos(a) * d;
        const y = 474 + Math.sin(a) * d * 0.82;
        const t = rand() * 180;
        return `<rect x="${r1(x - 9)}" y="${r1(y - 3)}" width="18" height="6" rx="3" fill="${c.tan}" opacity="0.7" transform="rotate(${r1(t)} ${r1(x)} ${r1(y)})"/>`;
    });
    return cover(
        c.oxblood,
        [
            circle(640, 372, 326, c.oxbloodDeep, 'opacity="0.55"'),
            circle(640, 360, 316, c.tan),
            circle(640, 360, 286, "#dcc299"),
            circle(548, 446, 112, "#ecd3a0"),
            ...toast,
            path("M664 478C660 420 700 396 750 398S838 428 836 480 800 548 746 546 668 530 664 478Z", c.white),
            ...rice,
            bowl(452, 268, 66, c.turmeric, [[-18, -10, 6], [14, -20, 5], [20, 14, 6], [-8, 20, 5]], c.sand),
            bowl(578, 176, 66, c.leaf, [[-20, -8, 15], [16, -14, 13], [4, 20, 14]], c.sand),
            bowl(722, 178, 66, c.chili, [[-16, -12, 12], [18, -4, 13], [-4, 20, 11]], c.turmeric),
            bowl(842, 274, 66, c.sand, [[-14, -14, 5], [18, 6, 5], [-6, 20, 5]], c.leaf),
            // Lemon and a chili, tucked where the thali has room.
            path("M640 300a46 46 0 0 1 46 46h-92a46 46 0 0 1 46-46Z", c.turmeric, 'transform="translate(34 -8) rotate(-14 640 340)"'),
            path("M640 311a35 35 0 0 1 35 35h-70a35 35 0 0 1 35-35Z", c.sand, 'transform="translate(34 -8) rotate(-14 640 340)"'),
        ].join(""),
    );
}

/* NOURISH: half vegetables, a quarter protein, and the last quarter arriving. */
function nourish() {
    const cx = 600;
    const cy = 360;
    const r = 222;
    const rand = seeded(29);
    const leaves = Array.from({ length: 78 }, (_, i) => [cx - 20 - (i % 6) * 38 - rand() * 16, cy - 212 + Math.floor(i / 6) * 34 + rand() * 18, rand() * 360, 0.75 + rand() * 0.5])
        .filter(([x, y]) => Math.hypot(x - cx, y - cy) < r - 14)
        .map(
            ([x, y, t, s], i) =>
                `<path d="M0-26C16-14 16 12 0 26C-16 12-16-14 0-26Z" fill="${i % 3 ? c.leafLight : "#b7bf90"}" transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(t)}) scale(${r1(s)})"/>`,
        );
    const beans = [[668, 222], [716, 250], [662, 286], [752, 300], [706, 318], [650, 338], [776, 338]].map(
        ([x, y], i) => `<rect x="${x - 21}" y="${y - 12}" width="42" height="24" rx="12" fill="${i % 2 ? c.sand : c.tan}" transform="rotate(${i * 47} ${x} ${y})"/>`,
    );
    const half = `M${cx - 8} ${cy - r}A${r} ${r} 0 0 0 ${cx - 8} ${cy + r}Z`;
    const slide = [cx + 178, cy + 86];
    const grain = [[34, 40], [82, 34], [134, 42], [54, 88], [106, 84], [160, 78], [38, 138], [84, 134], [128, 124], [46, 182]].map(([dx, dy]) =>
        circle(slide[0] + dx, slide[1] + dy, 12, c.sand),
    );
    return cover(
        "#59633f",
        [
            circle(cx, cy + 12, 290, c.ink, 'opacity="0.18"'),
            circle(cx, cy, 284, c.white),
            circle(cx, cy, 246, c.paper),
            path(half, c.leaf),
            `<g clip-path="url(#half)">${leaves.join("")}</g>`,
            path(`M${cx + 8} ${cy - r}A${r} ${r} 0 0 1 ${cx + 8 + r} ${cy - 8}H${cx + 8}Z`, c.oxblood),
            ...beans,
            // The gap it's meant for.
            line(`M${cx + 14} ${cy + 14}H${cx + r - 2}A${r - 8} ${r - 8} 0 0 1 ${cx + 14} ${cy + r - 4}Z`, c.tanDeep, 5, 'stroke-dasharray="4 17"'),
            path(`M${slide[0]} ${slide[1] + 12}h${r}A${r} ${r} 0 0 1 ${slide[0]} ${slide[1] + r + 12}Z`, c.ink, 'opacity="0.2"'),
            path(`M${slide[0]} ${slide[1]}h${r}A${r} ${r} 0 0 1 ${slide[0]} ${slide[1] + r}Z`, c.turmeric),
            ...grain,
        ].join(""),
        `<clipPath id="half"><path d="${half}"/></clipPath>`,
    );
}

/* Pharmacogenomics: a helix whose rungs are capsules. */
function pgx() {
    const mid = 360;
    const amp = 196;
    const period = 620;
    const phase = -0.55;
    const y = (x, k) => mid + k * amp * Math.sin((x / period) * Math.PI * 2 + phase);
    const depth = (x, k) => k * Math.cos((x / period) * Math.PI * 2 + phase);
    const strand = (k, front) => {
        let d = "";
        let pen = false;
        for (let x = -20; x <= 1300; x += 10) {
            const on = front ? depth(x, k) >= -0.03 : depth(x, k) <= 0.03;
            d += on ? `${pen ? "L" : "M"}${x} ${r1(y(x, k))}` : "";
            pen = on;
        }
        return d;
    };
    const tones = [
        [c.oxblood, c.sand],
        [c.turmeric, c.white],
        [c.chili, c.sand],
        [c.tan, c.white],
    ];
    const rungs = [];
    for (let x = 26, i = 0; x < 1290; x += 62, i++) {
        const top = Math.min(y(x, 1), y(x, -1)) + 17;
        const h = Math.abs(y(x, 1) - y(x, -1)) - 34;
        if (h < 64) continue;
        const [a, b] = tones[i % tones.length];
        rungs.push(
            path(`M${x - 17} ${r1(top + h / 2)}V${r1(top + 17)}a17 17 0 0 1 34 0V${r1(top + h / 2)}Z`, a),
            path(`M${x - 17} ${r1(top + h / 2)}V${r1(top + h - 17)}a17 17 0 0 0 34 0V${r1(top + h / 2)}Z`, b),
            line(`M${x - 7} ${r1(top + 20)}V${r1(top + h / 2 - 12)}`, c.white, 5, 'opacity="0.32"'),
        );
    }
    return cover(
        c.ink,
        [
            line(strand(1, false), "#7d6a53", 23),
            line(strand(-1, false), "#7d6a53", 23),
            ...rungs,
            line(strand(1, true), c.tan, 23).replace('"round"', '"butt"'),
            line(strand(-1, true), c.tan, 23).replace('"round"', '"butt"'),
        ].join(""),
    );
}

/* NeurAgility: a muscle signal running through a headset. */
function neuragility() {
    const rand = seeded(5);
    let trace = "M-20 372";
    for (let x = 0; x <= 1300; x += 13) {
        const burst = Math.exp(-(((x - 650) / 168) ** 2));
        const sign = (x / 13) % 2 ? 1 : -1;
        trace += `L${x} ${r1(372 + sign * (4 + burst * (62 + rand() * 78)))}`;
    }
    return cover(
        c.turmeric,
        [
            circle(640, 372, 330, "#e4b55c"),
            circle(640, 372, 262, "#ebc375"),
            // Strap, then the visor.
            path("M392 318C400 176 520 118 640 118S880 176 888 318H826C818 224 736 178 640 178S462 224 454 318Z", c.inkSoft),
            path("M322 338q0-46 46-46h544q46 0 46 46v92q0 128-128 128h-62q-46 0-72-38l-20-28q-36-46-72 0l-20 28q-26 38-72 38h-62q-128 0-128-128Z", c.ink),
            path("M352 346q0-26 26-26h524q26 0 26 26v80q0 104-104 104h-52q-34 0-54-30l-20-28q-58-74-116 0l-20 28q-20 30-54 30h-52q-104 0-104-104Z", c.inkSoft),
            line(trace, c.sand, 9),
            circle(640, 118, 13, c.oxblood),
            circle(410, 292, 10, c.oxblood),
            circle(870, 292, 10, c.oxblood),
        ].join(""),
    );
}

/* Healthcare from the Eye: the back of an eye, the way a retinal photo shows it. */
function eye() {
    const cx = 640;
    const cy = 360;
    const R = 306;
    const disc = [772, 352];
    const rand = seeded(83);
    const vessels = [];
    const grow = (x, y, angle, width, steps, bend, tone, order = 0) => {
        const points = [[x, y]];
        for (let i = 0; i < steps; i++) {
            angle += bend + (rand() - 0.5) * 0.2;
            x += Math.cos(angle) * 14;
            y += Math.sin(angle) * 14;
            points.push([x, y]);
            if (Math.hypot(x - cx, y - cy) > R + 10) break;
            if (order < 2 && i > 3 && rand() < (order ? 0.12 : 0.2)) {
                const side = rand() < 0.5 ? -1 : 1;
                grow(x, y, angle + side * (0.5 + rand() * 0.35), width * 0.5, 6 + Math.floor(rand() * 8), -side * 0.03, tone, order + 1);
            }
        }
        let d = `M${r1(points[0][0])} ${r1(points[0][1])}`;
        for (let i = 1; i < points.length - 1; i++) {
            const [px, py] = points[i];
            const [nx, ny] = points[i + 1];
            d += `Q${r1(px)} ${r1(py)} ${r1((px + nx) / 2)} ${r1((py + ny) / 2)}`;
        }
        vessels.push(line(d, tone, r1(width)));
    };
    const [dx, dy] = disc;
    const vein = "#6e1b22";
    const artery = "#a63a33";
    // Upper and lower arcades sweep around the macula; the others run nasally.
    grow(dx - 6, dy - 12, -1.75, 11, 34, -0.052, vein);
    grow(dx - 6, dy + 12, 1.75, 11, 34, 0.052, vein);
    grow(dx + 4, dy - 14, -1.35, 7, 32, -0.062, artery);
    grow(dx + 4, dy + 14, 1.35, 7, 32, 0.062, artery);
    grow(dx + 12, dy - 10, -0.75, 7, 18, 0.012, vein);
    grow(dx + 12, dy + 10, 0.75, 7, 18, -0.012, vein);
    grow(dx + 14, dy - 2, -0.22, 5, 14, 0.01, artery);
    const corner = (x, y, sx, sy) => line(`M${x} ${y + sy * 62}V${y}H${x + sx * 62}`, c.sand, 9);
    return cover(
        "#350d12",
        [
            circle(cx, cy, R + 13, "#4a141a"),
            circle(cx, cy, R, "url(#fundus)"),
            `<g clip-path="url(#round)">${circle(548, 366, 62, "url(#macula)")}${vessels.join("")}</g>`,
            circle(dx, dy, 42, "#f0c583"),
            circle(dx + 3, dy, 22, "#fbe6bd"),
            corner(250, 74, 1, 1),
            corner(1030, 74, -1, 1),
            corner(250, 646, 1, -1),
            corner(1030, 646, -1, -1),
        ].join(""),
        `<radialGradient id="fundus" cx="56%" cy="49%" r="60%"><stop offset="0" stop-color="#eb9f63"/><stop offset="0.55" stop-color="#d87547"/><stop offset="1" stop-color="#ad4433"/></radialGradient>` +
            `<radialGradient id="macula"><stop offset="0" stop-color="#8f3327"/><stop offset="1" stop-color="#8f3327" stop-opacity="0"/></radialGradient>` +
            `<clipPath id="round"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>`,
    );
}

/* PainGone PainGuin: the penguin from the concept, with a sore throat and a drink. */
function penguin() {
    return cover(
        c.ice,
        [
            path("M0 604H1280V720H0Z", c.white),
            `<ellipse cx="620" cy="640" rx="214" ry="20" fill="${c.ink}" opacity="0.12"/>`,
            path("M516 604q-52 6-54 34h116q0-34-62-34Z", c.turmeric),
            path("M724 604q52 6 54 34H662q0-34 62-34Z", c.turmeric),
            // Body and wings.
            path("M620 82C494 82 440 176 440 292c0 60-32 104-32 178 0 104 88 158 212 158s212-54 212-158c0-74-32-118-32-178 0-116-54-210-180-210Z", c.ink),
            path("M430 356c-56 46-88 112-74 168 34 6 74-24 92-66Z", c.ink),
            path("M780 330C820 372 872 402 934 398q14-2 12-16C930 340 868 318 800 300Z", c.ink),
            path("M600 90q-8-34 8-48 6 16 14 20 6-20 26-24-6 26-14 50Z", c.ink),
            path("M620 382c-94 0-138 58-138 118 0 68 56 104 138 104s138-36 138-104c0-60-44-118-138-118Z", c.white),
            // Face.
            path("M620 210c-24-50-112-46-116 26-4 66 48 104 116 104s120-38 116-104c-4-72-92-76-116-26Z", c.white),
            circle(562, 236, 15, c.ink),
            circle(678, 236, 15, c.ink),
            circle(567, 231, 5, c.white),
            circle(683, 231, 5, c.white),
            path("M584 268q36-28 72 0-14 34-36 34t-36-34Z", c.turmeric),
            circle(534, 276, 15, "#e9a79b", 'opacity="0.7"'),
            circle(706, 276, 15, "#e9a79b", 'opacity="0.7"'),
            // Scarf.
            path("M452 338q168 78 336 0 14 32 4 62-172 74-344 0-10-30 4-62Z", c.oxblood),
            path("M520 398l64 18-10 132-60-8Z", c.oxbloodDeep),
            ...[0, 1, 2].map((i) => line(`M${524 + i * 20} ${540 + i * 3}v18`, c.oxbloodDeep, 8)),
            // The drink.
            line("M944 300l-16-92 40-18", c.oxblood, 11),
            path("M888 300h112l-14 128q-2 16-18 16h-48q-16 0-18-16Z", c.white, `stroke="${c.tan}" stroke-width="7"`),
            path("M897 346h94l-8 80q-2 10-12 10h-54q-10 0-12-10Z", c.turmeric),
            path("M880 352c22 2 44 12 52 26 4 10-4 18-16 16-22-2-42-12-60-24Z", c.ink),
        ].join(""),
    );
}

/* Dialysis at home: one bag runs in, another drains, four times a day. */
function dialysis() {
    const w = 212;
    const h = 262;
    const bag = (x, y, level, fluid) => {
        const bottom = y + h;
        const top = bottom - (h - 40) * level;
        return [
            path(`M${x} ${y + 26}q0-26 26-26h${w - 52}q26 0 26 26v${h - 72}q0 46-46 46h-${w - 92}q-46 0-46-46Z`, c.white),
            path(`M${x + 14} ${r1(top)}q46-13 92 0t92 0V${bottom - 46}q0 32-34 32h-116q-34 0-34-32Z`, fluid),
        ].join("");
    };
    const sun = (x, y, tone) => {
        const rays = Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return `M${r1(x + Math.cos(a) * 34)} ${r1(y + Math.sin(a) * 34)}L${r1(x + Math.cos(a) * 45)} ${r1(y + Math.sin(a) * 45)}`;
        });
        return circle(x, y, 23, tone) + line(rays.join(""), tone, 7);
    };
    return cover(
        c.tan,
        [
            circle(600, 372, 304, "#d6bb90"),
            // Stand, with the full bag hung from it.
            line("M276 672H440", c.ink, 14),
            line("M358 672V62H506V96", c.ink, 14),
            line("M506 380C506 520 684 540 700 424S606 258 572 344 668 478 744 392 840 282 840 396", c.oxblood, 13),
            bag(400, 96, 0.86, "#efd9a8"),
            path("M491 352h30v34h-30Z", c.oxblood),
            circle(506, 116, 8, c.tan),
            bag(734, 410, 0.46, c.turmeric),
            path("M825 392h30v34h-30Z", c.oxblood),
            line("M660 682H1016", c.ink, 14),
            // Morning, midday, evening, night.
            sun(918, 104, c.sand),
            sun(1016, 146, c.white),
            sun(1086, 226, c.oxblood),
            path("M1118 300a34 34 0 1 0 16 58 28 28 0 0 1-16-58Z", c.ink),
        ].join(""),
    );
}

/* Research: one patient, then two, then four, until it's a population. The
   same person stays red all the way across. */
function research() {
    const columns = [1, 2, 4, 8, 16, 32];
    const height = 560;
    const top = (720 - height) / 2;
    let x = 72;
    let path = 0.42;
    const dots = [];
    for (const count of columns) {
        const pitch = height / count;
        const r = Math.min(pitch * 0.4, 168);
        const wide = count < 8 ? 1 : count / 8 + 1;
        const chosen = Math.floor(path * count);
        for (let across = 0; across < wide; across++) {
            for (let down = 0; down < count; down++) {
                const mine = across === 0 && down === chosen;
                dots.push(circle(x + r, top + pitch * (down + 0.5), r, mine ? c.oxblood : c.tan, mine ? "" : 'opacity="0.8"'));
            }
            x += across === wide - 1 ? r * 2 : pitch;
        }
        x += 34;
    }
    return cover(c.sand, dots.join(""));
}

/* Policy: Parliament House in Canberra, with its flag mast over the grass roof. */
function policy() {
    const columns = Array.from({ length: 9 }, (_, i) => `<rect x="${442 + i * 46}" y="462" width="18" height="118" fill="${c.white}"/>`);
    const wing = (x) =>
        `<rect x="${x}" y="490" width="236" height="90" fill="${c.sand}"/>` +
        Array.from({ length: 5 }, (_, i) => `<rect x="${x + 22 + i * 42}" y="514" width="22" height="66" fill="${c.tanDeep}" opacity="0.55"/>`).join("");
    return cover(
        c.ice,
        [
            circle(640, 330, 270, c.white, 'opacity="0.6"'),
            // The hill the building sits under.
            path("M0 584C210 560 330 428 640 428S1070 560 1280 584V720H0Z", c.leafLight),
            path("M0 620C300 584 980 584 1280 620V720H0Z", c.leaf),
            wing(180),
            wing(864),
            `<rect x="416" y="436" width="448" height="30" fill="${c.sand}"/>`,
            `<rect x="416" y="466" width="448" height="114" fill="${c.inkSoft}"/>`,
            ...columns,
            `<rect x="400" y="576" width="480" height="18" fill="${c.sand}"/>`,
            // Four legs that meet under the flag.
            line("M500 436C560 400 606 330 628 214", c.ink, 9),
            line("M780 436C720 400 674 330 652 214", c.ink, 9),
            line("M566 434C600 392 622 320 634 214", c.ink, 6),
            line("M714 434C680 392 658 320 646 214", c.ink, 6),
            line("M628 214H652", c.ink, 9),
            line("M640 214V74", c.ink, 8),
            path("M644 78C684 62 714 96 772 80V158C714 174 684 140 644 156Z", c.oxblood),
        ].join(""),
    );
}

/* Talks: a lectern, a screen, and the front rows. */
function talks() {
    const rand = seeded(29);
    const row = (y, r, gap, offset, fill) =>
        Array.from({ length: Math.ceil(1280 / gap) + 1 }, (_, i) => {
            const x = i * gap + offset;
            const lift = rand() * 14;
            return (
                circle(x, y - lift, r, fill) +
                path(`M${r1(x - r * 1.7)} ${y + r * 3.4}C${r1(x - r * 1.7)} ${r1(y + r * 1.3)} ${r1(x + r * 1.7)} ${r1(y + r * 1.3)} ${r1(x + r * 1.7)} ${y + r * 3.4}Z`, fill)
            );
        }).join("");
    const bars = [92, 148, 120, 196].map(
        (h, i) => `<rect x="${640 + i * 78}" y="${372 - h}" width="48" height="${h}" rx="6" fill="${i === 3 ? c.oxblood : c.tan}"/>`,
    );
    return cover(
        c.oxbloodDeep,
        [
            path("M330 0L120 560H620L410 0Z", c.sand, 'opacity="0.14"'),
            `<rect x="556" y="96" width="472" height="322" rx="18" fill="${c.white}"/>`,
            ...bars,
            line("M614 374H972", c.ink, 7),
            // The speaker.
            circle(368, 226, 48, c.tan),
            path("M320 226C312 168 346 160 372 162C408 160 424 186 416 226C404 196 342 192 320 226Z", c.ink),
            path("M276 470C276 332 310 292 368 292S460 332 460 470Z", c.ink),
            path("M350 292L368 346L386 292Z", c.white),
            path("M362 306h12l6 64-12 18-12-18Z", c.chili),
            line("M452 366C488 352 512 322 532 286", c.ink, 30),
            circle(536, 276, 17, c.tan),
            // The lectern and its microphone.
            path("M258 426H478L456 620H280Z", c.turmeric),
            `<rect x="244" y="410" width="248" height="26" rx="8" fill="${c.sand}"/>`,
            line("M330 410C330 384 340 366 352 352", c.sand, 7),
            circle(355, 348, 11, c.sand),
            row(600, 32, 118, 20, "#3d1117"),
            row(668, 40, 142, 74, c.ink),
        ].join(""),
    );
}

/* Teaching: a board with a lesson from each class: evidence, food, a first idea. */
function teaching() {
    const study = (y, x, half, size) =>
        line(`M${x - half} ${y}H${x + half}`, c.sand, 6) +
        `<rect x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" fill="${c.sand}"/>`;
    return cover(
        c.turmeric,
        [
            `<rect x="132" y="86" width="1016" height="520" rx="26" fill="${c.sand}"/>`,
            `<rect x="158" y="112" width="964" height="468" rx="12" fill="#3c4630"/>`,
            // A forest plot, the picture at the end of a meta-analysis.
            line("M318 172V508", c.sand, 4, 'stroke-dasharray="2 14" opacity="0.8"'),
            study(206, 352, 62, 22),
            study(262, 296, 84, 18),
            study(318, 368, 44, 28),
            study(374, 338, 70, 20),
            path("M298 446L352 418L406 446L352 474Z", c.chili),
            // A balanced plate.
            circle(640, 346, 124, "none", `stroke="${c.sand}" stroke-width="8"`),
            path("M632 246V446A100 100 0 0 1 632 246Z", c.leafLight),
            path("M648 246A100 100 0 0 1 748 338H648Z", c.turmeric),
            path("M648 354H748A100 100 0 0 1 648 446Z", c.chili),
            // A bulb.
            path("M930 196A92 92 0 0 1 984 362C970 374 966 388 966 404H894C894 388 890 374 876 362A92 92 0 0 1 930 196Z", "none", `stroke="${c.sand}" stroke-width="8" stroke-linejoin="round"`),
            line("M906 322L922 286L938 322L954 286", c.turmeric, 8),
            line("M922 322V400M938 322V400", c.turmeric, 6, 'opacity="0.9"'),
            line("M900 430H960M908 456H952", c.sand, 8),
            line("M802 214L778 196M1058 214L1082 196M792 300H762M1068 300H1098", c.sand, 7),
            // The ledge, with chalk.
            `<rect x="108" y="600" width="1064" height="30" rx="8" fill="${c.tan}"/>`,
            `<rect x="470" y="586" width="74" height="14" rx="7" fill="${c.white}"/>`,
            `<rect x="560" y="586" width="52" height="14" rx="7" fill="${c.chili}"/>`,
            `<rect x="742" y="572" width="96" height="28" rx="6" fill="${c.oxblood}"/>`,
        ].join(""),
    );
}

mkdirSync(OUT, { recursive: true });
const covers = { casa, swaad, nourish, pgx, neuragility, eye, penguin, dialysis, research, policy, talks, teaching };
for (const [name, draw] of Object.entries(covers)) {
    writeFileSync(join(OUT, `${name}.svg`), draw());
}
console.log(`Drew ${Object.keys(covers).length} covers`);
