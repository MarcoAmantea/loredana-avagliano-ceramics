// Next's Windows export may put page segments in folders. The static client
// requests their dot-separated equivalents. Retain the originals as well.
import { copyFileSync, existsSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";

for (const file of readdirSync("out", { recursive: true })) {
  const parts = file.split(sep);
  const start = parts.findIndex(segment => segment.startsWith("__next."));
  if (start === -1 || start === parts.length - 1 || !file.endsWith(".txt")) continue;
  const target = join("out", ...parts.slice(0, start), parts.slice(start).join("."));
  if (!existsSync(target)) copyFileSync(join("out", file), target);
}
