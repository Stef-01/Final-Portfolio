import type { Project } from "../types/project";
import { scholarMetrics } from "../types/publications";

export const SITE = "https://drstefan.com.au";
export const NAME = "Stefan Thottunkal";

export interface PageMeta {
    title: string;
    description: string;
}

export const pages: Record<string, PageMeta> = {
    "/": {
        title: `${NAME} | Precision medicine, clinical AI, and global health`,
        description: `${NAME} is a medical student at Macquarie University and a researcher at Stanford in precision medicine, clinical AI, and global health, with ${scholarMetrics.publications} peer-reviewed papers.`,
    },
    "/research": {
        title: `Research | ${NAME}`,
        description: `${scholarMetrics.publications} peer-reviewed papers and current research on gene-guided prescribing, lung cancer, AI diagnostics, and Indigenous health.`,
    },
    "/policy": {
        title: `Policy | ${NAME}`,
        description:
            "Policy work at Australia's Department of Social Services on the NDIS and the National Redress Scheme, and at the Parliamentary Library.",
    },
    "/industry": {
        title: `Industry | ${NAME}`,
        description:
            "Nine ventures and projects founded, built, or advised, including Casa, GenieRX (7th of 3,500 teams at Harvard HSIL), and home dialysis in Nigeria.",
    },
    "/education": {
        title: `Teaching | ${NAME}`,
        description:
            "Teaching and mentoring at Stanford and the Australian National University, and an entrepreneurship bootcamp in Nigeria.",
    },
    "/presentations": {
        title: `Talks | ${NAME}`,
        description:
            "Conference and invited talks on pharmacogenomics, oculomics, Indigenous health, and biosecurity, including Stanford grand rounds.",
    },
    "/cv": {
        title: `CV | ${NAME}`,
        description: `The CV of ${NAME}: education, research and policy roles, ${scholarMetrics.publications} peer-reviewed papers, teaching, talks, and awards. It prints to a PDF.`,
    },
    "/bio": {
        title: `Bio | ${NAME}`,
        description: `Education, awards, research areas, and a bio of ${NAME}, a medical student at Macquarie University and researcher at Stanford.`,
    },
};

export const notFound: PageMeta = {
    title: `Page not found | ${NAME}`,
    description: "This page doesn't exist.",
};

/** A project's title and description, from the same words its page shows first. */
export const projectMeta = (project: Project): PageMeta => ({
    title: `${project.title} | ${NAME}`,
    description: `${project.subtitle} ${project.brief.result}`,
});

/** The same for its full write-up. */
export const writeupMeta = (project: Project): PageMeta => ({
    title: `${project.title} in full | ${NAME}`,
    description: `${project.subtitle} The full write-up: how it works, what I did, and where it stands.`,
});
