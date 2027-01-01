import type { ReactNode } from "react";
import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { App } from "../App";
import { notFound, pages, projectMeta, SITE, skillMeta, writeupMeta } from "../lib/pageMeta";
import { skills } from "../types/experience";
import { projects } from "../types/project";
import type { Project } from "../types/project";
import { llmsFullTxt, llmsTxt } from "./fullText";
import { structuredData } from "./structuredData";

/** What the build writes for one address. */
export interface PrerenderedPage {
    path: string;
    /** The source file of the page's own chunk, so the HTML can preload it. */
    module: string;
    title: string;
    description: string;
    data: object;
    /** The picture shown when someone shares the page. The site's own one when missing. */
    image?: { url: string; alt: string };
    html: string;
}

const modules: Record<string, string> = {
    "/": "src/screens/ScalehubStartupLp.tsx",
    "/research": "src/pages/Research.tsx",
    "/policy": "src/pages/Policy.tsx",
    "/industry": "src/pages/Industry.tsx",
    "/education": "src/pages/Education.tsx",
    "/presentations": "src/pages/Presentations.tsx",
    "/bio": "src/pages/Resume.tsx",
    "/cv": "src/pages/Cv.tsx",
    "/experience": "src/pages/Experience.tsx",
};

const render = (path: string) =>
    new Promise<string>((resolve, reject) => {
        const router = ({ children }: { children?: ReactNode }) => (
            <StaticRouter location={path}>{children}</StaticRouter>
        );
        let html = "";
        const sink = new Writable({
            write(chunk, _encoding, done) {
                html += chunk;
                done();
            },
        });
        sink.on("finish", () => resolve(html));
        const stream = renderToPipeableStream(<App router={router} />, {
            // Everything goes in order in one piece. By default React moves long
            // sections into hidden blocks that a script puts back.
            progressiveChunkSize: Number.POSITIVE_INFINITY,
            onAllReady: () => stream.pipe(sink),
            onError: reject,
        });
    });

/** public/og holds one picture per drawing in assets/covers. */
const shareImage = (project: Project) => ({
    url: `${SITE}/og/${project.id}.jpg`,
    alt: `Drawing for ${project.title}`,
});

const pagesWithDrawings = ["/research", "/policy", "/education", "/presentations"];
const experienceImage = {
    url: `${SITE}/og/experience.jpg`,
    alt: "Eight skills, each with a row of dots for the work behind it",
};
const pageImage = (path: string, title: string) =>
    path === "/experience"
        ? experienceImage
        : pagesWithDrawings.includes(path)
        ? { url: `${SITE}/og${path}.jpg`, alt: `Drawing for the ${title.split(" | ")[0].toLowerCase()} page` }
        : undefined;

/** Every page on the site as finished HTML, plus the "not found" page. */
export const prerender = async (): Promise<{ pages: PrerenderedPage[]; notFound: PrerenderedPage }> => {
    const listed = Object.entries(pages).map(async ([path, meta]) => ({
        path,
        module: modules[path],
        ...meta,
        image: pageImage(path, meta.title),
        data: structuredData(path, meta),
        html: await render(path),
    }));
    const skillPages = skills.map(async (skill) => {
        const path = `/experience/${skill.id}`;
        const meta = skillMeta(skill);
        return {
            path,
            module: "src/pages/SkillDetail.tsx",
            ...meta,
            image: experienceImage,
            data: structuredData(path, meta, { skill }),
            html: await render(path),
        };
    });
    const projectPages = projects.map(async (project) => {
        const path = `/project/${project.id}`;
        const meta = projectMeta(project);
        return {
            path,
            module: "src/screens/ProjectDetail.tsx",
            ...meta,
            image: shareImage(project),
            data: structuredData(path, meta, { project, image: shareImage(project).url }),
            html: await render(path),
        };
    });
    const writeupPages = projects.map(async (project) => {
        const path = `/project/${project.id}/full`;
        const meta = writeupMeta(project);
        return {
            path,
            module: "src/screens/ProjectWriteup.tsx",
            ...meta,
            image: shareImage(project),
            data: structuredData(path, meta, { project, full: true }),
            html: await render(path),
        };
    });

    return {
        pages: await Promise.all([...listed, ...skillPages, ...projectPages, ...writeupPages]),
        notFound: { path: "/404", module: "", ...notFound, data: {}, html: await render("/404") },
    };
};

export { llmsFullTxt, llmsTxt, SITE };
