// Check clean bilingual builds that advertise a single root URL set.
// Includes unlisted reviews. Redirects and noindex pages must stay outside it.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse } from "parse5";

const [dir, baseURL] = process.argv.slice(2);
const read = file => readFileSync(join(dir, file), "utf8");
const pages = new Map();
const titles = new Map();
const descriptions = new Map();

function check(ok, message) {
  if (!ok) throw new Error(message);
}

function unique(values, value, page, key) {
  check(value?.trim(), page + ": missing " + key);
  check(!values.has(value), page + ": duplicate " + key + " with " + values.get(value));
  values.set(value, page);
}

for (const file of readdirSync(dir, { recursive: true })) {
  if (!/(^|\/)index\.html$/.test(file)) continue;
  const url = new URL(file.replace(/index\.html$/, ""), baseURL).href;
  const html = parse(read(file)).childNodes.find(n => n.tagName === "html");
  const head = html.childNodes.find(n => n.tagName === "head");
  const tags = head.childNodes.filter(n => n.tagName).map(n => ({
    tag: n.tagName, text: n.childNodes[0]?.value, ...Object.fromEntries(n.attrs.map(a => [a.name, a.value])),
  }));
  if (tags.some(t => t["http-equiv"] === "refresh" || (t.name === "robots" && /\bnoindex\b/i.test(t.content)))) continue;
  const one = (predicate, label) => {
    const matches = tags.filter(predicate);
    check(matches.length === 1, file + ": expected one " + label);
    return matches[0];
  };
  unique(titles, one(t => t.tag === "title", "title").text, file, "title");
  unique(descriptions, one(t => t.name === "description", "description").content, file, "description");
  check(one(t => t.rel === "canonical", "canonical").href === url, file + ": incorrect canonical");
  const lang = html.attrs.find(a => a.name === "lang")?.value;
  const alternates = new Map();
  for (const tag of tags.filter(t => t.rel === "alternate" && t.hreflang)) {
    check(!alternates.has(tag.hreflang), file + ": duplicate hreflang " + tag.hreflang);
    alternates.set(tag.hreflang, tag.href);
  }
  check(alternates.get(lang) === url, file + ": missing self hreflang");
  pages.set(url, { lang, alternates });
}

const defaults = pages.get(baseURL);
check(defaults?.alternates.size === 3, "Expected two languages and x-default on the homepage");
for (const [url, { lang, alternates }] of pages) {
  // A source page can ship while its translation is pending.
  if (alternates.size === 1) continue;
  for (const code of defaults.alternates.keys()) check(alternates.has(code), url + ": missing hreflang " + code);
  check(alternates.get("x-default") === alternates.get(defaults.lang), url + ": wrong x-default");
  for (const [code, href] of alternates) {
    const other = pages.get(href);
    check(other && (code === "x-default" || other.lang === code) && other.alternates.get(lang) === url,
      url + ": missing or inconsistent hreflang " + code + " → " + href);
  }
}

const xml = read("sitemap.xml");
check(read("robots.txt").split(/\r?\n/).includes("Sitemap: " + new URL("sitemap.xml", baseURL).href), "Incorrect sitemap in robots.txt");
check(pages.size && xml.includes("<urlset "), "Expected published pages and a root sitemap URL set");
const pending = new Set(pages.keys());
for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  check(pending.delete(loc.replaceAll("&amp;", "&")), "Unexpected or duplicate sitemap URL: " + loc);
}
check(!pending.size, "Missing sitemap URLs: " + [...pending].join(", "));
console.log("SEO checks passed for " + pages.size + " pages.");
