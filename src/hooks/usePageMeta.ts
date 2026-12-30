import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { notFound, pages, SITE } from "../lib/pageMeta";
import type { PageMeta } from "../lib/pageMeta";

const setMeta = (selector: string, attribute: string, value: string) =>
    document.querySelector(selector)?.setAttribute(attribute, value);

/** Keeps the tab title, description, and canonical address in step with the
 *  page. Pages with an entry in `pages` need no `meta` of their own. */
export function usePageMeta(meta?: PageMeta) {
    const { pathname } = useLocation();
    const path = pathname.replace(/(.)\/+$/, "$1");
    const { title, description } = meta ?? pages[path] ?? notFound;

    useEffect(() => {
        document.title = title;
        setMeta('meta[name="description"]', "content", description);
        setMeta('link[rel="canonical"]', "href", SITE + path);
    }, [title, description, path]);
}
