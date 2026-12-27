// Builds the eight CV files in public/ from cv/content.mjs with Chrome or Edge.
// `npm run cv` writes them. Nothing is written if a text does not fit its page.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { headings, person, profiles } from "./content.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((path) => path && existsSync(path));

const esc = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const photo = `data:image/jpeg;base64,${readFileSync(join(here, "photo.jpg")).toString("base64")}`;

export function html(profile, lang) {
  const t = (text) => esc(typeof text === "string" ? text : text[lang]);
  const list = (items) => `<ul>${items.map((item) => `<li>${t(item)}</li>`).join("")}</ul>`;
  const lines = (items) => items.map((item) => `<p>${t(item)}</p>`).join("");
  const side = {
    contact: () =>
      `<p>${person.city}<br><a href="tel:+46${person.phone.replace("-", "").slice(1)}">${person.phone}</a><br><a href="mailto:${person.email}">${person.email}</a></p>` +
      `<p class="links">${person.links.map(([label, url]) => `${label}: <a href="https://${url}">${url}</a>`).join("<br>")}</p>`,
    strengths: () => list(profile.strengths),
    skills: () => profile.skills.map(([label, text]) => `<h4>${t(label)}</h4><p>${t(text)}</p>`).join(""),
    education: () => lines(profile.education),
    languages: () => lines(profile.languages),
    other: () => lines(profile.other),
  };
  const job = ({ title, place, stack, points }) =>
    `<article><h3>${t(title)}</h3><p class="place">${t(place)}</p>${stack ? `<p class="stack">${t(stack)}</p>` : ""}` +
    `${points.length > 1 ? list(points) : lines(points)}</article>`;
  const pages = profile.pages.map(
    (page, index) => `<section class="page"><aside>${index ? "" : `<img src="${photo}" alt="">`}
${page.side.map((name) => `<h2>${t(headings[name])}</h2>${side[name]()}`).join("")}</aside><main>
${index ? "" : `<h1>${person.name.join("<br>")}</h1><p class="role">${t(profile.title)}</p><p class="summary">${t(profile.summary)}</p>`}
${page.main.map(([name, jobs]) => `<h2>${t(headings[name])}</h2>${jobs.map(job).join("")}`).join("")}</main></section>`,
  );
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>Erik Sturesson – ${t(profile.title)}</title>
<style>${readFileSync(join(here, "style.css"), "utf8")}</style><body>${pages.join("")}
<script>document.body.dataset.overflow = [...document.querySelectorAll("aside, main")].filter((box) => box.scrollHeight > box.clientHeight || box.scrollWidth > box.clientWidth).length;</script></body></html>`;
}

function run(profileDir, ...args) {
  return execFileSync(browser, ["--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${profileDir}`, ...args], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
    timeout: 60000,
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!browser) throw new Error("Chrome or Edge is needed. Set CHROME_PATH.");
  const work = mkdtempSync(join(tmpdir(), "cv-"));
  const built = [];
  for (const profile of profiles) {
    for (const lang of ["sv", "en"]) {
      const page = join(work, `${built.length}.html`);
      const pdf = join(work, `${built.length}.pdf`);
      writeFileSync(page, html(profile, lang));
      const url = pathToFileURL(page).href;
      const overflow = run(join(work, "browser"), "--dump-dom", url).match(/data-overflow="(\d+)"/)?.[1];
      if (overflow !== "0") throw new Error(`The text does not fit: ${profile.file[lang]}`);
      run(join(work, "browser"), "--no-pdf-header-footer", `--print-to-pdf=${pdf}`, url);
      built.push([pdf, join(here, "..", "public", profile.file[lang])]);
    }
  }
  for (const [from, to] of built) copyFileSync(from, to);
  console.log(`${built.length} CV files written to public/`);
}
