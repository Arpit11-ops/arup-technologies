import { constants } from "node:fs";
import { copyFile, readFile, readdir } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";

// Next's Windows export can put prefetch payloads in nested __next.* folders.
// The client requests dot-delimited sibling filenames on static hosts.
const output = resolve("out");
let aliases = 0;

for (const entry of await readdir(output, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".txt")) continue;
  const source = join(entry.parentPath, entry.name);
  const parts = relative(output, source).split(sep);
  const segment = parts.slice(0, -1).findIndex((part) => part.startsWith("__next."));
  if (segment < 0) continue;

  const destination = join(output, ...parts.slice(0, segment), parts.slice(segment).join("."));
  try {
    await copyFile(source, destination, constants.COPYFILE_EXCL);
    aliases++;
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    const [original, existing] = await Promise.all([readFile(source), readFile(destination)]);
    if (!original.equals(existing)) throw new Error(`Conflicting export payload at ${destination}`);
  }
}

if (aliases) console.log(`Restored ${aliases} static prefetch paths.`);
