import type { Project } from "../types/project";
import { publications } from "../types/publications";
import type { Skill } from "../types/experience";

export const SITE = "https://drstefan.com.au";
export const NAME = "Stefan Thottunkal";

export interface PageMeta {
    title: string;
    description: string;
}

export const pages: Record<string, PageMeta> = {
    "/": {
        title: `${NAME} | Clinical AI, health policy, and product work`,
        description: `${NAME} is a medical student, Stanford researcher, and former Australian government policy officer who works on clinical AI, precision medicine, and health products. ${publications.length} papers.`,
    },
    "/research": {
        title: `Research papers and roles | ${NAME}`,
        description: `${publications.length} papers and current research on gene-guided prescribing, lung cancer, AI diagnostics, and Indigenous health.`,
    },
    "/policy": {
        title: `Health and social policy roles in Australia | ${NAME}`,
        description:
            "Policy work at Australia's Department of Social Services on the NDIS and the National Redress Scheme, and at the Parliamentary Library.",
    },
    "/industry": {
        title: `Health product and strategy roles | ${NAME}`,
        description:
            "Product and strategy work on health startups and student projects: team lead on GenieRX (7th of 3,500 teams at Harvard HSIL), founder of Casa, and an intern on home dialysis in Nigeria.",
    },
    "/education": {
        title: `Teaching and mentoring | ${NAME}`,
        description:
            "Teaching and mentoring at Stanford and the Australian National University, and an entrepreneurship bootcamp in Nigeria.",
    },
    "/presentations": {
        title: `Talks and posters | ${NAME}`,
        description:
            "Conference and invited talks on pharmacogenomics, oculomics, Indigenous health, and biosecurity, including Stanford grand rounds.",
    },
    "/experience": {
        title: `Experience and skills | ${NAME}`,
        description: `What ${NAME} has done, task by task: product management, health policy, strategy, clinical AI, epidemiology, and global health, with every role and who led it.`,
    },
    "/cv": {
        title: `CV | ${NAME}`,
        description: `The CV of ${NAME}: education, research and policy roles, ${publications.length} papers, teaching, talks, and awards. It prints to a PDF.`,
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

/** One skill's own page. */
export const skillMeta = (skill: Skill): PageMeta => ({
    title: `${skill.searchTitle} | ${NAME}`,
    description: skill.description,
});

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
