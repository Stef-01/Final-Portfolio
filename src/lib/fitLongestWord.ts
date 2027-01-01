import type { CSSProperties } from "react";

/** Widest average letter in the bold headings, in em. */
const LETTER_WIDTH = 0.6;

/**
 * Caps a heading's size so its longest word fits. `reserved` is the width
 * already taken by page margins, padding, and anything beside the text, and
 * `whole` is what it's taken from: the screen, or 100cqw for a column that is
 * a container.
 */
export const fitLongestWord = (title: string, reserved: string, whole = "100vw"): CSSProperties => {
    const longest = Math.max(...title.split(/\s+/).map((word) => word.length));
    return { "--fit": `calc((${whole} - ${reserved}) / ${(longest * LETTER_WIDTH).toFixed(2)})` } as CSSProperties;
};
