import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://drstefan.com.au";
const HOME_TITLE = "Stefan Thottunkal | Precision medicine, clinical AI, and global health";

/** Gives each page its own browser-tab title and canonical address. */
export function usePageTitle(title?: string) {
    const { pathname } = useLocation();

    useEffect(() => {
        document.title = title ? `${title} | Stefan Thottunkal` : HOME_TITLE;
        document
            .querySelector('link[rel="canonical"]')
            ?.setAttribute("href", SITE + pathname);
    }, [title, pathname]);
}
