// Prints the /resume page to public/Analiese-Ukeje-CV.pdf, so the page and the file
// always say the same thing. Playwright isn't a dependency of the site, so either run
//   npm run build && npm run preview
//   npx --package=playwright node scripts/build-cv.mjs http://localhost:4173
// or open /resume in Chrome and choose Print, then Save as PDF.
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const site = process.argv[2] ?? "http://localhost:4173";

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`${site}/resume`, { waitUntil: "networkidle" });
await page.pdf({ path: "public/Analiese-Ukeje-CV.pdf", preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();
console.log("Wrote public/Analiese-Ukeje-CV.pdf");
