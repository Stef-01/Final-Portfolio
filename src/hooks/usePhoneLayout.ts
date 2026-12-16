import { useMediaQuery } from "./useMediaQuery";

/**
 * True below Tailwind's md breakpoint (768px), the same line the CSS uses.
 *
 * This used to also require a touch pointer, portrait orientation, and a
 * mobile user agent. That left phones in landscape, small tablets, and
 * narrow desktop windows on the desktop layouts, which scale a 3,800px
 * canvas down until the text can't be read. Width alone is what decides
 * whether those layouts fit.
 */
export function usePhoneLayout() {
    return useMediaQuery("(max-width: 767.98px)");
}
