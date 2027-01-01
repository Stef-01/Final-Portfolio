import { projects } from "../types/project";

/** "See Casa" for "/project/casa". A role can link to a project that's only
 *  part of it, so the button says which one it opens. */
export const projectLabel = (link: string) => {
    const project = projects.find(({ id }) => link === `/project/${id}`);
    return `See ${project?.title ?? "the project"}`;
};
