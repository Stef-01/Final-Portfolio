import { EMAIL, LINKEDIN_URL, SCHOLAR_URL } from "../lib/contact";
import { NAME, SITE } from "../lib/pageMeta";
import type { PageMeta } from "../lib/pageMeta";
import { awards, education, expertise, press, thirdPersonBio } from "../types/bio";
import type { Project } from "../types/project";
import { publications } from "../types/publications";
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
    sameAs: [LINKEDIN_URL, SCHOLAR_URL],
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
};

/** The JSON-LD for one page. */
export const structuredData = (path: string, meta: PageMeta, project?: Project, image?: string) => {
    const url = SITE + path;
    const page = {
        "@type": pageType[path] ?? "WebPage",
        "@id": `${url}#page`,
        url,
        name: meta.title,
        description: meta.description,
        isPartOf: { "@id": WEBSITE },
        ...(path === "/bio" ? { mainEntity: me } : { about: me }),
        ...(project ? { mainEntity: { "@id": `${url}#project` } } : {}),
    };
    const breadcrumbs =
        path === "/"
            ? []
            : [
                  {
                      "@type": "BreadcrumbList",
                      itemListElement: [
                          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
                          { "@type": "ListItem", position: 2, name: meta.title.split(" | ")[0], item: url },
                      ],
                  },
              ];
    const work = project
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
            ...(path === "/research" ? papers : []),
            ...(path === "/presentations" ? talks : []),
        ],
    };
};
