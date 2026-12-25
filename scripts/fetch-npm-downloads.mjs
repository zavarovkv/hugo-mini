#!/usr/bin/env node
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { readCounts, validCount, writeJSON } from "./lib/files.mjs";

const packageName = /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/;
const day = 86_400_000;
const date = (ms) => new Date(ms).toISOString().slice(0, 10);

async function totalDownloads(name, fetchImpl) {
  const signal = AbortSignal.timeout(15_000);
  const get = async (url) => {
    const response = await fetchImpl(url, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  };
  const id = encodeURIComponent(name);
  const point = (period) => get(`https://api.npmjs.org/downloads/point/${period}/${id}`);
  // npm can lag behind UTC, so use the last published day, not today's date.
  const [pkg, last] = await Promise.all([get(`https://registry.npmjs.org/${id}`), point("last-day")]);
  const first = Math.floor(Date.parse(pkg.time.created) / day) * day;
  const end = Date.parse(last.end);
  if (pkg.name !== name || last.package !== name || last.start !== last.end || !validCount(last.downloads) ||
      !Number.isFinite(first) || date(end) !== last.end || first < Date.parse("2015-01-10") || first > end || end > Date.now()) {
    throw new Error("Incomplete npm download history");
  }
  // Both endpoints are inclusive. A year fits within npm's 18-month query limit.
  let total = 0;
  for (let start = first; start <= end; start += 365 * day) {
    const from = date(start);
    const through = date(Math.min(start + 364 * day, end));
    const result = await point(`${from}:${through}`);
    if (result.package !== name || result.start !== from || result.end !== through ||
        !validCount(result.downloads) || !validCount(total + result.downloads)) {
      throw new Error("Invalid npm download count or date range");
    }
    total += result.downloads;
  }
  return total;
}

export async function fetchNpmDownloads({
  root = process.cwd(), packages = [], fetchImpl = fetch, warn = console.warn,
} = {}) {
  if (!packages.length || packages.some((name) => !packageName.test(name))) {
    throw new Error("Pass one or more npm package names.");
  }
  const output = join(root, "data/npm_downloads.json");
  const counts = await readCounts(output);
  let changed = false;
  for (const name of new Set(packages)) {
    try {
      const total = await totalDownloads(name, fetchImpl);
      if (total < counts[name]) throw new Error("Total below previous count");
      if (total !== counts[name]) {
        counts[name] = total;
        changed = true;
      }
    } catch (error) {
      const fallback = Object.hasOwn(counts, name) ? "keeping the previous count" : "omitting the counter";
      warn(`npm downloads (${name}): ${error.message}, ${fallback}.`);
    }
  }
  if (changed) await writeJSON(output, counts);
  return counts;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const packages = process.argv.slice(2);
  const counts = await fetchNpmDownloads({ packages });
  for (const name of new Set(packages)) {
    if (Object.hasOwn(counts, name)) console.log(`${name}: ${counts[name]} npm downloads`);
  }
}
