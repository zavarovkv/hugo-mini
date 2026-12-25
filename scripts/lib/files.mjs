import { mkdir, readFile, writeFile, rename, rm } from "node:fs/promises";
import { dirname } from "node:path";
import { randomUUID } from "node:crypto";

export const validCount = (value) => Number.isSafeInteger(value) && value >= 0;

export async function readCounts(file) {
  let counts;
  try { counts = JSON.parse(await readFile(file, "utf8")); }
  catch (error) {
    if (error.code === "ENOENT") return {};
    throw error;
  }
  if (!counts || Array.isArray(counts) || typeof counts !== "object" ||
      Object.values(counts).some((count) => !validCount(count))) {
    throw new Error(`${file} must contain non-negative integer counts.`);
  }
  return counts;
}

// A failed or interrupted refresh must not truncate the last good snapshot.
export async function writeJSON(file, value) {
  const text = JSON.stringify(value, null, 2) + "\n";
  const temporary = `${file}.${randomUUID()}.tmp`;
  await mkdir(dirname(file), { recursive: true });
  try {
    await writeFile(temporary, text, { encoding: "utf8", flag: "wx" });
    await rename(temporary, file);
  } finally {
    await rm(temporary, { force: true });
  }
}
