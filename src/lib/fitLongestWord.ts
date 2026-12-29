import type { CSSProperties } from "react";

/** Widest average letter in the bold headings, in em. */
const LETTER_WIDTH = 0.6;

/**
 * Caps a heading's size so its longest word fits the screen. `reserved` is the
 * width already taken by page margins, padding, and anything beside the text.
 */
export const fitLongestWord = (title: string, reserved: string): CSSProperties => {
    const longest = Math.max(...title.split(/\s+/).map((word) => word.length));
    return { "--fit": `calc((100vw - ${reserved}) / ${(longest * LETTER_WIDTH).toFixed(2)})` } as CSSProperties;
};
