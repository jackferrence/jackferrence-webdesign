import { access, readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const projects = [
  "ferrence-supply",
  "atlas-chat",
  "global-warrior",
  "thermasight",
  "get-results-med",
  "ufc-predictor",
  "surf-exe",
  "harbor-point",
];

const expected = [
  ...projects.flatMap((id) => [`dist/work/${id}/index.html`, `dist/projects/${id}.webp`]),
  "dist/projects/listing-sample.csv",
  "dist/index.html",
  "dist/automation/index.html",
  "dist/projects/consignment-sample.webp",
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
assert.match(home, /Technical Sales, Solutions Consulting &amp; AI Operations/);
assert.match(home, /"@type":"Person"/);
assert.match(home, /href="https:\/\/github\.com\/jack-ferrence"/);
assert.match(home, /href="\/resume\/"/);
assert.match(home, /href="\/web-design\/"/);
const linkedin = 'href="https://www.linkedin.com/in/jack-ferrence-765610210/"';
assert.ok(home.includes(linkedin));
for (const id of projects) {
  assert.ok(home.includes(`href="/work/${id}/"`));
  const page = await readFile(`dist/work/${id}/index.html`, "utf8");
  assert.ok(page.includes(`src="/projects/${id}.webp"`));
  assert.match(page, /My contribution/);
}

const resume = await readFile("dist/resume/index.html", "utf8");
assert.match(resume, /https:\/\/jackferrence\.com\/resume\//);
assert.match(resume, /<h2[^>]*>Selected experience<\/h2>/);

assert.ok(resume.includes(linkedin));

const webDesign = await readFile("dist/web-design/index.html", "utf8");
assert.match(webDesign, /See your new website/);

const contact = await readFile("dist/contact/index.html", "utf8");
assert.match(contact, /data-netlify="true"/);
assert.match(contact, /name="demo-request"/);

const services = await readFile("dist/services/index.html", "utf8");
assert.match(services, /"@type":"FAQPage"/);
assert.match(services, /"@type":"Service"/);


assert.ok(home.includes('href="/automation/"'));
const automation = await readFile("dist/automation/index.html", "utf8");
for (const fragment of ['href="/work/ferrence-supply/"', 'href="mailto:', 'href="tel:', 'id="export"', 'https://jackferrence.com/automation/', linkedin]) {
  assert.ok(automation.includes(fragment), 'Missing automation page content ' + fragment);
}
console.log(`Verified ${expected.length} production files, portfolio links, automation and web design markup.`);
