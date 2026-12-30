// Writes the finished HTML of every page into dist/, so the text is there
// before any script runs. People see it sooner, and the AI crawlers that don't
// run JavaScript can read all of it. Runs after both Vite builds.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

process.env.NODE_ENV = "production";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const serverBuild = path.join(root, "node_modules/.prerender");

const { prerender, projectFiles, llmsTxt, llmsFullTxt, SITE } = await import(
  pathToFileURL(path.join(serverBuild, "entry.js")).href
);
const template = await readFile(path.join(dist, "index.html"), "utf8");
const textFiles = projectFiles();
const manifest = JSON.parse(await readFile(path.join(dist, ".vite/manifest.json"), "utf8"));

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Replaces exactly one match, so a changed template fails the build. */
const swap = (html, pattern, replacement) => {
  if (html.split(pattern).length !== 2) throw new Error(`Expected one match for ${pattern} in index.html`);
  return html.replace(pattern, () => replacement);
};

/** The page's own script and everything it imports, minus what the template loads already. */
const chunksFor = (module) => {
  const found = new Set();
  const visit = (key) => {
    const chunk = manifest[key];
    if (!chunk || chunk.isEntry || found.has(chunk.file)) return;
    found.add(chunk.file);
    chunk.imports?.forEach(visit);
  };
  visit(module);
  return [...found].filter((file) => !template.includes(file));
};

const build = (page, { noindex = false } = {}) => {
  const url = SITE + page.path;
  const title = escape(page.title);
  const description = escape(page.description);
  const head = [
    noindex
      ? '<meta name="robots" content="noindex" />'
      : `<script type="application/ld+json">${JSON.stringify(page.data).replace(/</g, "\\u003c")}</script>`,
    ...chunksFor(page.module).map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`),
  ];

  let html = template;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  for (const [attribute, name, value] of [
    ["name", "description", description],
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["property", "og:url", url],
  ]) {
    html = swap(html, new RegExp(`<meta ${attribute}="${name}"[^>]*>`), `<meta ${attribute}="${name}" content="${value}" />`);
  }
  html = swap(html, /<link rel="canonical"[^>]*>/, noindex ? "" : `<link rel="canonical" href="${url}" />`);
  // A project page points at its own write-up; every other page keeps the whole site's.
  const fullText = textFiles.find((file) => file.path === `${page.path}.txt`);
  if (fullText) {
    html = swap(html, /<link rel="alternate"[^>]*>/, `<link rel="alternate" type="text/plain" href="${fullText.path}" title="Full write-up of this project" />`);
  }
  html = swap(html, "</head>", `${head.join("\n      ")}\n    </head>`);
  return swap(html, '<div id="root"></div>', `<div id="root">${page.html}</div>`);
};

const write = async (file, contents) => {
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, contents);
};

const { pages, notFound } = await prerender();

await Promise.all([
  ...pages.map((page) => write(path.join(page.path, "index.html"), build(page))),
  ...textFiles.map((file) => write(file.path, file.text)),
  write("404.html", build(notFound, { noindex: true })),
  write("llms.txt", llmsTxt()),
  write("llms-full.txt", llmsFullTxt()),
  write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`),
  write(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...pages, ...textFiles]
      .map((page) => `  <url><loc>${SITE}${page.path}</loc></url>`)
      .join("\n")}\n</urlset>\n`,
  ),
]);

// Only this script needs these.
await rm(path.join(dist, ".vite"), { recursive: true });
await rm(serverBuild, { recursive: true });

console.log(`Prerendered ${pages.length} pages, ${textFiles.length} project text files, 404.html, llms.txt, llms-full.txt, robots.txt, and sitemap.xml`);
