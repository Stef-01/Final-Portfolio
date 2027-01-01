import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { EASE_OUT } from "../lib/motion";
import { NavPill } from "./SiteHeader";

/** How far the reader has to scroll back up before the menu returns. */
const TURN = 24;

/**
 * A slim copy of the header that comes back when the reader scrolls up, so the
 * menu and Contact are never a whole page away. It leaves again on the way down.
 */
export const ReturningHeader = ({ onContact }: { onContact: () => void }) => {
    const [shown, setShown] = useState(false);
    const turn = useRef(0);

    useEffect(() => {
        turn.current = window.scrollY;
        let last = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            // The page's own header is still near.
            if (y < window.innerHeight * 0.8) setShown(false);
            else if (y > last) setShown(false);
            else if (turn.current - y > TURN) setShown(true);
            if (y > last) turn.current = y;
            last = y;
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <AnimatePresence>
            {shown && (
                <motion.div
                    data-testid="returning-header"
                    initial={{ y: "-100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                    className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-2 bg-paper px-3 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))] shadow-[0_1px_0_rgb(29_25_23/0.1)] md:px-5"
                >
                    <Link to="/" className="hidden min-h-11 items-center gap-2.5 rounded-full font-bold tracking-tight md:flex">
                        Stefan Thottunkal
                    </Link>
                    <NavPill
                        label="Quick menu"
                        tight
                        className="flex min-w-0 flex-1 items-center rounded-full bg-sand p-1 md:flex-none md:gap-0.5"
                    />
                    <button
                        type="button"
                        onClick={onContact}
                        className="btn btn-ink max-md:w-11 max-md:shrink-0 max-md:justify-center max-md:gap-0 max-md:px-0 max-[359px]:hidden"
                    >
                        <Mail className="h-4 w-4 md:hidden" aria-hidden="true" />
                        <span className="max-md:sr-only">Contact</span>
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
