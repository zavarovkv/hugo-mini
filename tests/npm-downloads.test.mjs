import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fetchNpmDownloads } from "../scripts/fetch-npm-downloads.mjs";

const pkg = "@example/mini";
const id = encodeURIComponent(pkg);
const point = "https://api.npmjs.org/downloads/point/";
const last = "2024-03-01";
const json = (data) => ({ ok: true, json: async () => data });
const period = (downloads, start = "2024-02-29", end = last) => ({ package: pkg, downloads, start, end });

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), "npm-downloads-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const calls = [];
  const run = (finalResponse, earlier = 2020) => fetchNpmDownloads({
    root, packages: [pkg, pkg], warn: () => {},
    fetchImpl: async (url, { signal }) => {
      assert.ok(signal instanceof AbortSignal);
      calls.push(url);
      if (url === `https://registry.npmjs.org/${id}`) {
        return json({ name: pkg, time: { created: "2023-03-01T23:59:00Z" } });
      }
      if (url === `${point}last-day/${id}`) return json(period(0, last));
      if (url === `${point}2023-03-01:2024-02-28/${id}`) return json(period(earlier, "2023-03-01", "2024-02-28"));
      if (url === `${point}2024-02-29:2024-03-01/${id}`) return finalResponse;
      throw new Error(`Unexpected request ${url}`);
    },
  });
  return { run, calls, path: join(root, "data/npm_downloads.json") };
}

test("npm totals include the creation and last available day, with contiguous ranges over leap years", async t => {
  const { run, calls, path } = await fixture(t);
  assert.deepEqual(await run(json(period(40))), { [pkg]: 2060 });
  assert.equal(calls.length, 4);
  assert.deepEqual(JSON.parse(await readFile(path, "utf8")), { [pkg]: 2060 });
  const before = (await stat(path)).mtimeMs;
  await run(json(period(40)));
  assert.equal((await stat(path)).mtimeMs, before);
});

test("failed, incomplete or regressing npm totals never overwrite a good snapshot", async t => {
  const { run, path } = await fixture(t);
  assert.deepEqual(await run({ ok: false, status: 503 }), {});
  await assert.rejects(stat(path), { code: "ENOENT" });
  assert.deepEqual(await run(json(period(0)), 0), { [pkg]: 0 });
  await run(json(period(40)));
  for (const response of [
    { ok: false, status: 429 }, json(period(200, last)), json(period(-1)),
    json(period("65")), json(period(0)), json({ ...period(75), package: "other" }),
  ]) {
    assert.deepEqual(await run(response), { [pkg]: 2060 });
    assert.deepEqual(JSON.parse(await readFile(path, "utf8")), { [pkg]: 2060 });
  }
  await assert.rejects(fetchNpmDownloads({ packages: ["../invalid"] }), /package names/);
});
