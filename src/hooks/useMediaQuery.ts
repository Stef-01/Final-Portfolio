import { useCallback, useSyncExternalStore } from "react";

/**
 * Live result of a CSS media query, so JS layout choices use the same
 * breakpoints as the Tailwind classes. The prerendered page is built with every
 * query false; the browser starts from that and switches right away, so the two
 * always agree when React takes over the page.
 */
export function useMediaQuery(query: string): boolean {
    const subscribe = useCallback(
        (onChange: () => void) => {
            const mql = window.matchMedia(query);
            mql.addEventListener("change", onChange);
            return () => mql.removeEventListener("change", onChange);
        },
        [query],
    );

    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(query).matches,
        () => false,
    );
}
