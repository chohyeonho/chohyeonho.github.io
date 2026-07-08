import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const root = process.cwd();
const chromePath =
  process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const outDir = path.join(root, "tmp", "pdfs");

const drafts = [
  {
    name: "resume",
    input: path.join(root, "profile", "draft_resume_starpixie.html"),
    output: path.join(outDir, "draft_resume_starpixie_render_check.pdf"),
  },
  {
    name: "portfolio",
    input: path.join(root, "profile", "draft_portfolio_starpixie.html"),
    output: path.join(outDir, "draft_portfolio_starpixie_render_check.pdf"),
  },
];

async function main() {
  await mkdir(outDir, { recursive: true });

  const browser = await chromium.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });

  try {
    for (const draft of drafts) {
      const page = await browser.newPage();
      await page.goto(pathToFileURL(draft.input).href, { waitUntil: "load" });
      await page.emulateMedia({ media: "print" });
      await page.pdf({
        path: draft.output,
        format: "A4",
        printBackground: true,
        margin: { top: "0", right: "0", bottom: "0", left: "0" },
        preferCSSPageSize: true,
      });
      await page.close();
      console.log(`${draft.name}: ${path.relative(root, draft.output).replace(/\\/g, "/")}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
