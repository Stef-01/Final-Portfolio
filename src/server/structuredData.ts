import { EMAIL, LINKEDIN_URL, ORCID_URL, SCHOLAR_URL, STANFORD_PROFILE_URL } from "../lib/contact";
import { NAME, SITE } from "../lib/pageMeta";
import type { PageMeta } from "../lib/pageMeta";
import { awards, education, expertise, press, thirdPersonBio } from "../types/bio";
import type { Project } from "../types/project";
import { publications } from "../types/publications";
import { writeups } from "../types/writeups";
import { conferenceTalks, invitedTalks } from "../types/talks";

const PERSON = `${SITE}/#stefan`;
const WEBSITE = `${SITE}/#website`;
const me = { "@id": PERSON };

const schools = [...new Set(education.map((entry) => entry.institution))];

/** Who the site is about. Every claim here is also on the Bio page. */
const person = {
    "@type": "Person",
    "@id": PERSON,
    name: NAME,
    url: `${SITE}/`,
    image: `${SITE}/og-image.jpg`,
    email: `mailto:${EMAIL}`,
    jobTitle: "Medical student and researcher",
    description: thirdPersonBio[0],
    affiliation: ["Stanford University", "Macquarie University"].map((name) => ({
        "@type": "CollegeOrUniversity",
        name,
    })),
    alumniOf: schools
        .filter((name) => name !== "Macquarie University")
        .map((name) => ({ "@type": "CollegeOrUniversity", name })),
    award: awards.map((award) => `${award.title}, ${award.period}`),
    knowsAbout: expertise,
    subjectOf: press.map((item) => ({
        "@type": "NewsArticle",
        headline: item.title,
        url: item.url,
        publisher: { "@type": "Organization", name: item.outlet },
    })),
    sameAs: [STANFORD_PROFILE_URL, ORCID_URL, SCHOLAR_URL, LINKEDIN_URL],
};

const website = {
    "@type": "WebSite",
    "@id": WEBSITE,
    url: `${SITE}/`,
    name: NAME,
    inLanguage: "en",
    about: me,
    publisher: me,
};

/** "Fan J., et al., including Thottunkal S." as a list of people. */
const authorsOf = (authors: string) =>
    authors
        .split(", ")
        .map((author) => author.replace(/^including /, ""))
        .filter((author) => !author.startsWith("et al"))
        .map((name) => (name.startsWith("Thottunkal") ? { ...me, "@type": "Person", name: NAME } : { "@type": "Person", name }));

const papers = publications.map((paper) => ({
    "@type": "ScholarlyArticle",
    headline: paper.title,
    name: paper.title,
    author: authorsOf(paper.authors),
    datePublished: String(paper.year),
    isPartOf: { "@type": "Periodical", name: paper.journal.split(",")[0] },
    abstract: paper.summary,
    about: paper.topic,
    url: paper.paperUrl,
    ...(paper.doi
        ? {
              sameAs: `https://doi.org/${paper.doi}`,
              identifier: { "@type": "PropertyValue", propertyID: "DOI", value: paper.doi },
          }
        : {}),
}));

const talks = [...conferenceTalks, ...invitedTalks].map((talk) => ({
    "@type": "CreativeWork",
    genre: "Talk",
    name: talk.topic,
    description: [talk.title, talk.venue, talk.location, talk.date].filter(Boolean).join(", "),
    dateCreated: talk.date,
    contributor: me,
}));

const pageType: Record<string, string> = {
    "/research": "CollectionPage",
    "/policy": "CollectionPage",
    "/industry": "CollectionPage",
    "/education": "CollectionPage",
    "/presentations": "CollectionPage",
    "/bio": "ProfilePage",
    "/cv": "ProfilePage",
};

interface ProjectPage {
    project: Project;
    image?: string;
    /** Set for the full write-up, which has its own page. */
    full?: boolean;
}

/** The JSON-LD for one page. */
export const structuredData = (path: string, meta: PageMeta, { project, image, full }: Partial<ProjectPage> = {}) => {
    const url = SITE + path;
    const projectUrl = project && `${SITE}/project/${project.id}`;
    const page = {
        "@type": pageType[path] ?? "WebPage",
        "@id": `${url}#page`,
        url,
        name: meta.title,
        description: meta.description,
        isPartOf: { "@id": WEBSITE },
        ...(path === "/bio" || path === "/cv" ? { mainEntity: me } : { about: me }),
        ...(project ? { mainEntity: { "@id": full ? `${url}#article` : `${url}#project` } } : {}),
    };
    const breadcrumbs =
        path === "/"
            ? []
            : [
                  {
                      "@type": "BreadcrumbList",
                      itemListElement: [
                          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
                          ...(project && full
                              ? [
                                    { "@type": "ListItem", position: 2, name: project.title, item: projectUrl },
                                    { "@type": "ListItem", position: 3, name: "Full write-up", item: url },
                                ]
                              : [{ "@type": "ListItem", position: 2, name: meta.title.split(" | ")[0], item: url }]),
                      ],
                  },
              ];
    const article =
        project && full
            ? [
                  {
                      "@type": "Article",
                      "@id": `${url}#article`,
                      headline: meta.title.split(" | ")[0],
                      description: project.description,
                      articleSection: writeups[project.id].map((section) => section.title),
                      keywords: [...project.tags, ...project.tools],
                      inLanguage: "en",
                      url,
                      author: { ...me, "@type": "Person", name: NAME },
                      about: { "@id": `${projectUrl}#project` },
                  },
              ]
            : [];
    const work = project && !full
        ? [
              {
                  "@type": "CreativeWork",
                  "@id": `${url}#project`,
                  name: project.title,
                  headline: project.subtitle,
                  description: project.description,
                  abstract: project.outcome,
                  keywords: project.tags,
                  url,
                  image,
                  subjectOf: { "@id": `${url}/full#article` },
                  contributor: { "@type": "Role", roleName: project.brief.role, contributor: me },
              },
          ]
        : [];

    return {
        "@context": "https://schema.org",
        "@graph": [
            person,
            website,
            page,
            ...breadcrumbs,
            ...work,
            ...article,
            ...(path === "/research" ? papers : []),
            ...(path === "/presentations" ? talks : []),
        ],
    };
};
