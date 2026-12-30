import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
    window.addEventListener("resize", onChange);
    return () => window.removeEventListener("resize", onChange);
};

/** Window width in px, or 0 while the page is being prerendered. */
export const useWindowWidth = () =>
    useSyncExternalStore(
        subscribe,
        () => window.innerWidth,
        () => 0,
    );
