import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const outRoot = path.join(root, "tmp", "portfolio-preview");

function parseScalar(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseProjects(yaml) {
  const projects = [];
  let current = null;
  let section = null;

  for (const rawLine of yaml.split(/\r?\n/)) {
    const line = rawLine.replace(/\s+$/, "");
    const start = line.match(/^- id:\s*(.+)$/);
    if (start) {
      current = { id: parseScalar(start[1]) };
      projects.push(current);
      section = null;
      continue;
    }

    if (!current || !line.trim()) continue;

    const keyValue = line.match(/^  ([A-Za-z0-9_]+):\s*(.*)$/);
    if (keyValue) {
      const [, key, value] = keyValue;
      if (value === "") {
        current[key] = key === "links" ? {} : [];
        section = key;
      } else {
        current[key] = parseScalar(value);
        section = null;
      }
      continue;
    }

    const listItem = line.match(/^    -\s*(.+)$/);
    if (listItem && Array.isArray(current[section])) {
      current[section].push(parseScalar(listItem[1]));
      continue;
    }

    const nestedKeyValue = line.match(/^    ([A-Za-z0-9_]+):\s*(.+)$/);
    if (nestedKeyValue && section === "links") {
      const [, key, value] = nestedKeyValue;
      current.links[key] = parseScalar(value);
    }
  }

  return projects;
}

function stripFrontMatter(source) {
  return source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
}

function extractTitle(source, fallback) {
  const match = source.match(/^title:\s*["']?(.+?)["']?\s*$/m);
  return match ? match[1] : fallback;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function replaceProjectFields(template, project) {
  let output = template;
  output = output.replace(
    /{{\s*project\.stack\s*\|\s*join:\s*"([^"]*)"\s*}}/g,
    (_, separator) => project.stack.join(separator),
  );
  output = output.replace(
    /{{\s*project\.links\.([A-Za-z0-9_]+)\s*\|\s*relative_url\s*}}/g,
    (_, key) => project.links[key] ?? "",
  );
  output = output.replace(
    /{{\s*project\.links\.([A-Za-z0-9_]+)\s*}}/g,
    (_, key) => project.links[key] ?? "",
  );
  output = output.replace(
    /{{\s*project\.([A-Za-z0-9_]+)\s*}}/g,
    (_, key) => project[key] ?? "",
  );
  return output;
}

function renderLoopItems(content, project) {
  return content
    .replace(
      /{%\s*for item in project\.stack\s*%}([\s\S]*?){%\s*endfor\s*%}/g,
      (_, block) =>
        project.stack
          .map((item) => block.replace(/{{\s*item\s*}}/g, escapeHtml(item)))
          .join(""),
    )
    .replace(
      /{%\s*for item in project\.highlights\s*%}([\s\S]*?){%\s*endfor\s*%}/g,
      (_, block) =>
        project.highlights
          .map((item) => block.replace(/{{\s*item\s*}}/g, escapeHtml(item)))
          .join(""),
    )
    .replace(
      /{%\s*for file in project\.evidence\s*%}([\s\S]*?){%\s*endfor\s*%}/g,
      (_, block) =>
        project.evidence
          .map((file) => block.replace(/{{\s*file\s*}}/g, escapeHtml(file)))
          .join(""),
    );
}

function renderProjectBlock(block, project) {
  return replaceProjectFields(renderLoopItems(block, project), project);
}

function renderIndex(content, projects) {
  return content.replace(
    /{%\s*for project in site\.data\.portfolio_projects\s*%}([\s\S]*?<\/article>)\s*{%\s*endfor\s*%}/g,
    (_, block) => projects.map((project) => renderProjectBlock(block, project)).join(""),
  );
}

function expandIncludes(content, includes) {
  return content.replace(
    /{%\s*include\s+([A-Za-z0-9_-]+\.html)\s*%}/g,
    (_, includeName) => includes.get(includeName) ?? "",
  );
}

function renderDetail(content, project) {
  return renderProjectBlock(
    content.replace(/{%\s*assign project = site\.data\.portfolio_projects[\s\S]*?%\}\r?\n?/g, ""),
    project,
  );
}

function applyCommonLiquid(content) {
  return content
    .replace(/{{\s*'\/portfolio\/nunbora\/'\s*\|\s*relative_url\s*}}/g, "/portfolio/nunbora/")
    .replace(/{{\s*"\/portfolio\/nunbora\/"\s*\|\s*relative_url\s*}}/g, "/portfolio/nunbora/")
    .replace(/{{\s*'\/portfolio\/'\s*\|\s*relative_url\s*}}/g, "/portfolio/")
    .replace(/{{\s*"\/portfolio\/"\s*\|\s*relative_url\s*}}/g, "/portfolio/")
    .replace(/{{\s*content\s*}}/g, "");
}

function extractPortfolioCss(layoutSource) {
  const match = layoutSource.match(/<style>([\s\S]*?)<\/style>/);
  return match ? match[1].trim() : "";
}

function htmlShell(title, css, body) {
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <style>
    ${css}
  </style>
</head>
<body class="layout-portfolio">
  <div class="portfolio-shell">
    <header class="portfolio-site-header">
      <div class="portfolio-site-header-inner">
        <a class="portfolio-site-brand" href="/">
          조현호 Portfolio
          <span>Gameplay Programmer</span>
        </a>
        <nav class="portfolio-site-nav" aria-label="Portfolio navigation">
          <a href="/">Portfolio</a>
          <a href="/portfolio/nunbora/">NUNBORA</a>
          <a href="/portfolio/zerosugar-rune/">Zerosugar Rune</a>
          <a href="/portfolio/2d-platformer/">2D Platformer</a>
          <a href="https://github.com/chohyeonho">GitHub</a>
        </nav>
      </div>
    </header>
    <main>
${body}
    </main>
    <footer class="portfolio-site-footer">
      <div class="portfolio-site-footer-inner">
        <span>조현호 · Gameplay Programmer Portfolio</span>
        <span><a href="mailto:roborobot17@gmail.com">roborobot17@gmail.com</a></span>
      </div>
    </footer>
  </div>
</body>
</html>
`;
}
async function writePreview(relativePath, title, css, body) {
  const outPath = path.join(outRoot, relativePath, "index.html");
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, htmlShell(title, css, body), "utf8");
  return outPath;
}

async function main() {
  const [
    layoutSource,
    dataSource,
    homeSource,
    indexSource,
    homeIncludeSource,
    nunboraSource,
    runeSource,
    platformerSource,
  ] =
    await Promise.all([
      readFile(path.join(root, "_layouts", "portfolio.html"), "utf8"),
      readFile(path.join(root, "_data", "portfolio_projects.yml"), "utf8"),
      readFile(path.join(root, "index.md"), "utf8"),
      readFile(path.join(root, "portfolio", "index.md"), "utf8"),
      readFile(path.join(root, "_includes", "portfolio-home-content.html"), "utf8"),
      readFile(path.join(root, "portfolio", "nunbora", "index.md"), "utf8"),
      readFile(path.join(root, "portfolio", "zerosugar-rune", "index.md"), "utf8"),
      readFile(path.join(root, "portfolio", "2d-platformer", "index.md"), "utf8"),
    ]);

  const css = extractPortfolioCss(layoutSource);
  const projects = parseProjects(dataSource);
  const byId = new Map(projects.map((project) => [project.id, project]));
  const includes = new Map([["portfolio-home-content.html", homeIncludeSource]]);

  await rm(outRoot, { recursive: true, force: true });

  const pages = [
    {
      path: ".",
      title: extractTitle(homeSource, "조현호 | Gameplay Programmer Portfolio"),
      body: renderIndex(expandIncludes(stripFrontMatter(homeSource), includes), projects),
    },
    {
      path: "portfolio",
      title: extractTitle(indexSource, "Portfolio"),
      body: renderIndex(expandIncludes(stripFrontMatter(indexSource), includes), projects),
    },
    {
      path: path.join("portfolio", "nunbora"),
      title: extractTitle(nunboraSource, "NUNBORA: Frostblind"),
      body: renderDetail(stripFrontMatter(nunboraSource), byId.get("nunbora")),
    },
    {
      path: path.join("portfolio", "zerosugar-rune"),
      title: extractTitle(runeSource, "Zerosugar Rune"),
      body: renderDetail(stripFrontMatter(runeSource), byId.get("zerosugar-rune")),
    },
    {
      path: path.join("portfolio", "2d-platformer"),
      title: extractTitle(platformerSource, "2D Platformer"),
      body: renderDetail(stripFrontMatter(platformerSource), byId.get("2d-platformer")),
    },
  ].map((page) => ({ ...page, body: applyCommonLiquid(page.body) }));

  const unresolved = pages.filter((page) => /{{|{%/.test(page.body));
  if (unresolved.length) {
    throw new Error(`Unresolved Liquid tags in: ${unresolved.map((page) => page.path).join(", ")}`);
  }

  const written = [];
  for (const page of pages) {
    written.push(await writePreview(page.path, page.title, css, page.body));
  }

  await writeFile(
    path.join(outRoot, "README.md"),
    [
      "# Portfolio Preview",
      "",
      "Generated from the Jekyll source files by `tools/render-portfolio-preview.mjs`.",
      "This is a local verification artifact, not a deploy artifact.",
      "",
      ...written.map((file) => `- ${path.relative(root, file).replace(/\\/g, "/")}`),
      "",
    ].join("\n"),
    "utf8",
  );

  console.log(`Generated ${written.length} preview pages under ${path.relative(root, outRoot)}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
