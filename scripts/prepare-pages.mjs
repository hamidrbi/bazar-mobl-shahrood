import { copyFile, readdir, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";

const root = "out";
const files = await readdir(root, { recursive: true, withFileTypes: true });
// Next export stores dynamic segment payloads under a folder. Its client also
// requests the flattened URL, which GitHub Pages serves without rewrites.
for (const entry of files) {
  const segment = basename(entry.parentPath);
  if (entry.isFile() && entry.name === "__PAGE__.txt" && segment === "__next.$c$segments") {
    await copyFile(join(entry.parentPath, entry.name), join(dirname(entry.parentPath), segment + "." + entry.name));
  }
}
await writeFile(join(root, ".nojekyll"), "");
