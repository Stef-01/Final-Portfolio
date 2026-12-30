import { EMAIL, LINKEDIN_URL, SCHOLAR_URL } from "../lib/contact";
import { NAME, pages, SITE } from "../lib/pageMeta";
import { awards, education, expertise, press, researchAreas, thirdPersonBio } from "../types/bio";
import { projects } from "../types/project";
import type { Project, ProjectMedia } from "../types/project";
import { publications, researchPipeline, scholarMetrics } from "../types/publications";
import { educationRoles, industryRoles, policyRoles, researchRoles } from "../types/roles";
import type { Role } from "../types/roles";
import { conferenceTalks, invitedTalks } from "../types/talks";
import type { Talk } from "../types/talks";
import { programs } from "../types/timeline";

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
        "## Projects",
        list(projects.map((project) => `[${project.title}](${SITE}/project/${project.id}.txt): ${project.subtitle} ${project.brief.result}`)),
        "## Papers",
        list(publications.map((paper) => `[${paper.title}](${paper.paperUrl}): ${paper.journal}, ${paper.year}. ${paper.authorRole}.`)),
        "## Contact",
        list([`Email: ${EMAIL}`, `[LinkedIn](${LINKEDIN_URL})`, `[Google Scholar](${SCHOLAR_URL})`]),
    ) + "\n";

const role = (entry: Role) =>
    join(
        `### ${entry.title}, ${entry.organization}`,
        [entry.period, entry.location].filter(Boolean).join(", "),
        entry.summary,
        entry.detail,
        list(entry.deliverables),
        `Topics: ${entry.tags.join(", ")}`,
    );

const caption = (media: ProjectMedia) => `Picture: ${media.alt}. ${media.caption}`;

const project = (entry: Project) =>
    join(
        `## ${entry.title}`,
        entry.subtitle,
        list([
            `Page: ${SITE}/project/${entry.id}`,
            `Role: ${entry.role}`,
            `With: ${entry.client}`,
            `When: ${entry.duration}`,
            `Result: ${entry.brief.result}`,
            ...(entry.brief.status ? [`Status: ${entry.brief.status}`] : []),
            ...entry.stats.map((stat) => `${stat.label}: ${stat.value}`),
            `Methods and tools: ${entry.tools.join(", ")}`,
            ...(entry.links ?? []).map((link) => `[${link.label}](${link.url})`),
        ]),
        entry.description,
        entry.outcome,
        ...entry.brief.points.map((point) => `### ${point.title}\n\n${point.text}`),
        ...entry.highlights.map((highlight) => `### ${highlight.title}\n\n${highlight.text}`),
        ...entry.sections.map((section) =>
            join(`### ${section.title}`, ...section.body, section.media && caption(section.media)),
        ),
        entry.caseStudy &&
            join(
                `### ${entry.caseStudy.question}`,
                entry.caseStudy.framing,
                `### ${entry.caseStudy.processHeading}`,
                entry.caseStudy.processSummary,
                ...entry.caseStudy.steps.map((step) => join(`#### ${step.title}`, step.rationale, step.execution)),
            ),
        entry.media.length > 0 && join("### Pictures", list(entry.media.map((media) => `${media.alt}. ${media.caption}`))),
        entry.video && `Video, ${entry.video.title}: ${entry.video.caption}`,
    );

/** One project's full write-up, for the plain-text file its page links to. */
export const projectTxt = (entry: Project) =>
    join(
        `# ${entry.title}, by ${NAME}`,
        `Written in the first person by ${NAME}. More at ${SITE}/llms-full.txt`,
        project(entry),
    ) + "\n";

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
        "### Expertise",
        list(expertise),
        "### Research areas",
        list(researchAreas),
        "### Education",
        list(
            education.map(
                (entry) =>
                    `${entry.degree}, ${entry.institution}, ${entry.period}.${entry.detail ? ` ${entry.detail}.` : ""} ${entry.note}`,
            ),
        ),
        "### Awards",
        list(awards.map((award) => `${award.title}, ${award.period}. ${award.detail}`)),
        "### In the press",
        list(press.map((item) => `[${item.title}](${item.url}): ${item.outlet}, ${item.date}`)),
        "### Programs and training",
        list(programs.map((entry) => `${entry.title}, ${entry.school}, ${entry.period}. ${entry.detail}`)),
        "# Papers",
        `${scholarMetrics.publications} peer-reviewed papers, ${scholarMetrics.citations} citations, h-index ${scholarMetrics.hIndex}, i10-index ${scholarMetrics.i10Index} (Google Scholar, ${scholarMetrics.verified}).`,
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
        list(researchPipeline.map((paper) => `${paper.title}. ${paper.status}, ${paper.venue}.`)),
        "# Research roles",
        ...researchRoles.map(role),
        "# Policy roles",
        ...policyRoles.map(role),
        "# Industry and venture roles",
        ...industryRoles.map(role),
        "# Teaching and education roles",
        ...educationRoles.map(role),
        "# Projects",
        ...projects.map(project),
        "# Talks",
        "## Conference presentations",
        list(conferenceTalks.map(talk)),
        "## Invited talks and grand rounds",
        list(invitedTalks.map(talk)),
        "# Contact",
        list([`Email: ${EMAIL}`, `LinkedIn: ${LINKEDIN_URL}`, `Google Scholar: ${SCHOLAR_URL}`]),
    ) + "\n";
