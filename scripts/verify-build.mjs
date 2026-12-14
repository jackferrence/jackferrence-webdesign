import { access, readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const expected = [
  "dist/index.html",
  "dist/resume/index.html",
  "dist/web-design/index.html",
  "dist/services/index.html",
  "dist/process/index.html",
  "dist/about/index.html",
  "dist/contact/index.html",
  "dist/thanks/index.html",
  "dist/404.html",
  "dist/portfolio-card.png",
  "dist/portfolio-mark.svg",
  "dist/robots.txt",
  "dist/llms.txt",
  "dist/sitemap-index.xml",
];

await Promise.all(expected.map((path) => access(path)));

const home = await readFile("dist/index.html", "utf8");
assert.match(home, /Technical Sales &amp; Solutions Consulting/);
assert.match(home, /"@type":"Person"/);
assert.match(home, /href="https:\/\/github\.com\/jack-ferrence"/);
assert.match(home, /href="\/resume\/"/);
assert.match(home, /href="\/web-design\/"/);

const resume = await readFile("dist/resume/index.html", "utf8");
assert.match(resume, /https:\/\/jackferrence\.com\/resume\//);
assert.match(resume, /<h2[^>]*>Experience<\/h2>/);

const webDesign = await readFile("dist/web-design/index.html", "utf8");
assert.match(webDesign, /See your new website/);

const contact = await readFile("dist/contact/index.html", "utf8");
assert.match(contact, /data-netlify="true"/);
assert.match(contact, /name="demo-request"/);

const services = await readFile("dist/services/index.html", "utf8");
assert.match(services, /"@type":"FAQPage"/);
assert.match(services, /"@type":"Service"/);

console.log(`Verified ${expected.length} production files, portfolio links and metadata, and web design markup.`);
