import { useEffect, useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const STORE = "scroll-positions";

// Kept for the tab's lifetime, so a reload also comes back to the same spot.
const positions = new Map<string, number>(
    (() => {
        try {
            return JSON.parse(sessionStorage.getItem(STORE) ?? "[]") as Array<[string, number]>;
        } catch {
            return [];
        }
    })(),
);

const persist = () => {
    try {
        sessionStorage.setItem(STORE, JSON.stringify([...positions].slice(-50)));
    } catch {
        // Private windows can refuse storage. Back still works within the visit.
    }
};

/**
 * New pages start at the top. Back and Forward return to where the reader was.
 * Pages load lazily, so the saved spot may not exist yet when the route changes;
 * the restore keeps trying as the page grows, and stops as soon as the reader
 * scrolls for themselves.
 */
export const ScrollToTop = () => {
    const { key, hash } = useLocation();
    const navigationType = useNavigationType();

    useEffect(() => {
        window.history.scrollRestoration = "manual";
        window.addEventListener("pagehide", persist);
        return () => window.removeEventListener("pagehide", persist);
    }, []);

    // Remember the spot for this history entry while it is on screen. This has to
    // be a layout effect: it stops listening before the next page scrolls to its
    // top. A plain effect cleans up later, and on a slow phone it would record
    // that jump as the reader's place on the page they just left.
    useLayoutEffect(() => {
        const save = () => positions.set(key, window.scrollY);
        window.addEventListener("scroll", save, { passive: true });
        return () => window.removeEventListener("scroll", save);
    }, [key]);

    useLayoutEffect(() => {
        const saved = navigationType === "POP" ? positions.get(key) : undefined;
        const findTop = () => {
            if (saved !== undefined) return saved;
            const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
            return target ? target.getBoundingClientRect().top + window.scrollY : hash ? null : 0;
        };

        let frame = 0;
        const deadline = performance.now() + 4000;
        const stop = () => cancelAnimationFrame(frame);
        const attempt = () => {
            const top = findTop();
            if (top !== null) window.scrollTo({ top, left: 0, behavior: "instant" });
            const arrived = top !== null && Math.abs(window.scrollY - top) < 2;
            if (!arrived && performance.now() < deadline) frame = requestAnimationFrame(attempt);
        };
        attempt();

        const intents = ["wheel", "touchstart", "keydown"] as const;
        intents.forEach((name) => window.addEventListener(name, stop, { passive: true }));
        return () => {
            stop();
            intents.forEach((name) => window.removeEventListener(name, stop));
        };
    }, [key, hash, navigationType]);

    return null;
};
