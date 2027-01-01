import { EMAIL, LINKEDIN_URL, ORCID_URL, SCHOLAR_URL, STANFORD_PROFILE_URL } from "../lib/contact";
import { NAME, pages, SITE } from "../lib/pageMeta";
import { awards, education, press, thirdPersonBio } from "../types/bio";
import { parts, skills, tally } from "../types/experience";
import type { Skill } from "../types/experience";
import { projects } from "../types/project";
import type { Project, ProjectFigure } from "../types/project";
import { publications, researchPipeline, scholarMetrics } from "../types/publications";
import { communityRoles, educationRoles, industryRoles, policyRoles, projectRoles, researchRoles } from "../types/roles";
import type { Role } from "../types/roles";
import { subjects } from "../types/subjects";
import { conferenceTalks, invitedTalks } from "../types/talks";
import type { Talk } from "../types/talks";
import { programs } from "../types/timeline";
import { writeups } from "../types/writeups";

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");
const join = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join("\n\n");
const name = (title: string) => title.split(" | ")[0];

/** The short index for language models, in the llms.txt format. */
export const llmsTxt = () =>
    join(
        `# ${NAME}`,
        `> ${pages["/"].description}`,
        `Everything on the site in one file: [Full text](${SITE}/llms-full.txt)`,
        "## Pages",
        list(
            Object.entries(pages)
                .filter(([path]) => path !== "/")
                .map(([path, page]) => `[${name(page.title)}](${SITE}${path}): ${page.description}`),
        ),
        "## Skills, with every task and whose work it was",
        list(skills.map((entry) => `[${entry.name}](${SITE}/experience/${entry.id}): ${entry.line} ${entry.level}`)),
        "## Projects",
        list(projects.map((project) => `[${project.title}](${SITE}/project/${project.id}/full): ${project.subtitle} ${project.brief.result}`)),
        "## Papers",
        list(publications.map((paper) => `[${paper.title}](${paper.paperUrl}): ${paper.journal}, ${paper.year}. ${paper.authorRole}.`)),
        "## Contact",
        list([
            `Email: ${EMAIL}`,
            `[Stanford profile](${STANFORD_PROFILE_URL})`,
            `[ORCID](${ORCID_URL})`,
            `[Google Scholar](${SCHOLAR_URL})`,
            `[LinkedIn](${LINKEDIN_URL})`,
        ]),
    ) + "\n";

const role = (entry: Role) =>
    join(
        `### ${entry.title}, ${entry.organization}`,
        [entry.period, entry.location].filter(Boolean).join(", "),
        entry.summary,
        entry.detail,
        list(entry.deliverables),
        `My part: ${entry.ownership}`,
        `Topics: ${entry.tags.join(", ")}`,
    );

const skill = (entry: Skill) => {
    return join(
        `## ${entry.name}`,
        entry.line,
        list([
            `Page: ${SITE}/experience/${entry.id}`,
            `Level: ${entry.level}`,
            `Record: ${tally(entry)}`,
            `Kinds of role it fits: ${entry.jobs.join(", ")}`,
            `Methods and tools: ${entry.methods.join(", ")}`,
        ]),
        ...parts
            .map(({ part, title }) => ({ title, tasks: entry.tasks.filter((task) => task.part === part) }))
            .filter(({ tasks }) => tasks.length > 0)
            .map(({ title, tasks }) =>
                join(
                    `### ${title}`,
                    list(
                        tasks.map(
                            (task) => `${task.text} ${task.detail} (${[task.role, task.where, task.when].filter(Boolean).join(", ")}${task.stage ? `; ${task.stage.toLowerCase()}` : ""})`,
                        ),
                    ),
                ),
            ),
    );
};

/** A drawn figure as text. */
const figure = (entry: ProjectFigure) =>
    join(
        `### ${entry.title}`,
        list(
            entry.kind === "routes"
                ? entry.routes.map((route) => `${route.name}: ${route.steps.join("; ")}.${route.end ? ` ${route.end}.` : ""}`)
                : entry.rows.map((row) => `${row.label}: ${row.value}`),
        ),
        entry.note,
    );

const project = (entry: Project) =>
    join(
        `## ${entry.title}`,
        entry.subtitle,
        list([
            `Page: ${SITE}/project/${entry.id}`,
            `Role: ${entry.role}`,
            `My part: ${entry.brief.did}`,
            `With: ${entry.client}`,
            `When: ${entry.brief.when}`,
            `Result: ${entry.brief.result}`,
            ...(entry.brief.status ? [`Status: ${entry.brief.status}`] : []),
            `Methods and tools: ${entry.tools.join(", ")}`,
            ...(entry.links ?? []).map((link) => `[${link.label}](${link.url})`),
        ]),
        ...(entry.figures ?? []).map(figure),
        ...writeups[entry.id].map((section) => join(`### ${section.title}`, ...section.body)),
    );

const talk = (entry: Talk) =>
    `${entry.topic}. ${[entry.title, entry.venue, entry.location, entry.date].filter(Boolean).join(", ")}.${
        entry.role ? ` ${entry.role}.` : ""
    }${entry.collaborators ? ` Authors: ${entry.collaborators}` : ""}`;

/** The whole record in one Markdown file: every role, project, paper, and talk. */
export const llmsFullTxt = () =>
    join(
        `# ${NAME}: the full record`,
        `Source: ${SITE}. The roles and projects are written in the first person by ${NAME}.`,
        "## Bio",
        ...thirdPersonBio,
        "### Education",
        list(
            education.map(
                (entry) =>
                    `${entry.degree}, ${entry.institution}, ${entry.period}.${entry.detail ? ` ${entry.detail}.` : ""}${entry.note ? ` ${entry.note}` : ""}`,
            ),
        ),
        "### Awards",
        list(awards.map((award) => `${award.title}, ${award.period}.${award.detail ? ` ${award.detail}` : ""}`)),
        "### In the press",
        list(press.map((item) => `[${item.title}](${item.url}): ${item.outlet}, ${item.date}, ${item.about}`)),
        "### Programs and training",
        list(programs.map((entry) => `${entry.title}, ${entry.period}. ${entry.detail}`)),
        "# Skills",
        ...skills.map(skill),
        "# Work by subject",
        ...subjects.map((subject) => `## ${subject.name}\n\n${subject.record}`),
        "# Papers",
        `${publications.length} papers in peer-reviewed journals, ${scholarMetrics.citations} citations, h-index ${scholarMetrics.hIndex}, i10-index ${scholarMetrics.i10Index} (Google Scholar, ${scholarMetrics.verified}).`,
        ...publications.map((paper) =>
            join(
                `## ${paper.title}`,
                list([
                    `Authors: ${paper.authors}`,
                    `${NAME}'s part: ${paper.authorRole}`,
                    `Published: ${paper.journal}, ${paper.year}`,
                    `Topic: ${paper.topic}`,
                    `Link: ${paper.paperUrl}`,
                    ...(paper.documentUrl ? [`Full text: ${new URL(paper.documentUrl, SITE).href}`] : []),
                ]),
                paper.summary,
            ),
        ),
        "## In progress",
        list(researchPipeline.map((paper) => `${paper.title}. ${paper.status}, ${paper.venue}.${paper.url ? ` Conference version: ${paper.url}` : ""}`)),
        "# Research roles",
        ...researchRoles.map(role),
        "# Policy roles",
        ...policyRoles.map(role),
        "# Industry and venture roles",
        ...[...industryRoles, ...projectRoles].map(role),
        "# Teaching and education roles",
        ...educationRoles.map(role),
        "# Community and earlier roles",
        ...communityRoles.map(role),
        "# Projects",
        ...projects.map(project),
        "# Talks",
        "## Conference presentations",
        list(conferenceTalks.map(talk)),
        "## Invited talks and grand rounds",
        list(invitedTalks.map(talk)),
        "# Contact",
        list([
            `Email: ${EMAIL}`,
            `Stanford profile: ${STANFORD_PROFILE_URL}`,
            `ORCID: ${ORCID_URL}`,
            `Google Scholar: ${SCHOLAR_URL}`,
            `LinkedIn: ${LINKEDIN_URL}`,
        ]),
    ) + "\n";
