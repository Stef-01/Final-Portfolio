import { Fragment } from "react";
import { enterAfter } from "../lib/motion";

/**
 * Page-title reveal: each word rises out of its own clipped line box, 40ms
 * apart, matching the hero name. It plays once when the page opens. Headings
 * further down are plain text.
 */
export function RevealText({ text, delay = 0 }: { text: string; delay?: number }) {
    const words = text.split(/\s+/).filter(Boolean);

    return (
        <>
            {words.map((word, i) => (
                <Fragment key={i}>
                    {/* Padding keeps descenders from being clipped; the matching
                        negative margin keeps the spacing. */}
                    <span className="-mx-[0.05em] -mb-[0.14em] inline-block overflow-hidden px-[0.05em] pb-[0.14em] align-bottom">
                        <span className="enter-word inline-block" style={enterAfter(delay + i * 0.04)}>
                            {word}
                        </span>
                    </span>
                    {i < words.length - 1 && " "}
                </Fragment>
            ))}
        </>
    );
}
