import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const root = process.cwd();
const chromePath =
  process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const outDir = path.join(root, "tmp", "portfolio-preview", "screenshots");
const reportPath = path.join(root, "tmp", "portfolio-preview", "visual-check.json");

const viewports = [
  { name: "desktop", width: 1365, height: 1600 },
  { name: "mobile", width: 390, height: 1200 },
];

const pages = [
  { name: "home", file: path.join(root, "tmp", "portfolio-preview", "index.html") },
  { name: "portfolio", file: path.join(root, "tmp", "portfolio-preview", "portfolio", "index.html") },
  {
    name: "nunbora",
    file: path.join(root, "tmp", "portfolio-preview", "portfolio", "nunbora", "index.html"),
  },
  {
    name: "zerosugar-rune",
    file: path.join(root, "tmp", "portfolio-preview", "portfolio", "zerosugar-rune", "index.html"),
  },
  {
    name: "2d-platformer",
    file: path.join(root, "tmp", "portfolio-preview", "portfolio", "2d-platformer", "index.html"),
  },
];

function fileUrl(file) {
  return pathToFileURL(file).href;
}

async function collectLayoutFacts(page) {
  return page.evaluate(() => {
    const visible = (node) => {
      const style = window.getComputedStyle(node);
      const rect = node.getBoundingClientRect();
      return style.visibility !== "hidden" && style.display !== "none" && rect.width > 0 && rect.height > 0;
    };

    const textOverflow = Array.from(
      document.querySelectorAll(
        ".portfolio-link, .portfolio-pill, .portfolio-file-list li, .portfolio-placeholder, h1, h2, h3",
      ),
    )
      .filter(visible)
      .filter((node) => node.scrollWidth > node.clientWidth + 2)
      .map((node) => ({
        tag: node.tagName.toLowerCase(),
        className: node.className,
        text: node.textContent.trim().slice(0, 120),
        scrollWidth: node.scrollWidth,
        clientWidth: node.clientWidth,
      }));

    return {
      title: document.title,
      bodyTextLength: document.body.innerText.length,
      hasCapturePlaceholder: document.body.innerText.includes("캡처 필요"),
      unresolvedLiquid: document.body.innerHTML.includes("{{") || document.body.innerHTML.includes("{%"),
      brokenImages: Array.from(document.images).filter((image) => !image.complete || image.naturalWidth === 0).length,
      textOverflow,
      bodyHeight: Math.ceil(document.body.getBoundingClientRect().height),
    };
  });
}

async function main() {
  await mkdir(outDir, { recursive: true });

  const browser = await chromium.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });

  const report = [];
  try {
    for (const pageSpec of pages) {
      for (const viewport of viewports) {
        const page = await browser.newPage({
          viewport: { width: viewport.width, height: viewport.height },
          deviceScaleFactor: 1,
        });
        const url = fileUrl(pageSpec.file);
        await page.goto(url, { waitUntil: "load" });
        await page.waitForLoadState("networkidle");

        const screenshotPath = path.join(outDir, `${pageSpec.name}-${viewport.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: true });

        const facts = await collectLayoutFacts(page);
        report.push({
          page: pageSpec.name,
          viewport: viewport.name,
          screenshot: path.relative(root, screenshotPath).replace(/\\/g, "/"),
          ...facts,
        });

        await page.close();
      }
    }
  } finally {
    await browser.close();
  }

  await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  console.log(`Captured ${report.length} screenshots`);
  console.log(path.relative(root, reportPath));

  const failures = report.filter(
    (item) =>
      item.unresolvedLiquid ||
      item.brokenImages > 0 ||
      item.textOverflow.length > 0 ||
      item.bodyTextLength < 200,
  );

  if (failures.length) {
    console.error(JSON.stringify(failures, null, 2));
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
