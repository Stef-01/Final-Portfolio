import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False in the prerendered HTML, true once the page runs in a browser. */
export const useIsClient = () =>
    useSyncExternalStore(
        subscribe,
        () => true,
        () => false,
    );
