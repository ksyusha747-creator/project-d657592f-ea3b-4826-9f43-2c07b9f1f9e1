// GitHub Pages serves a project site from a subpath (https://<user>.github.io/<repo>/).
// With `base: "./"` the prerendered HTML still comes out with "/./assets/..." URLs, and a
// browser resolves those against the domain root, so the app bundle 404s under a subpath.
// Rewriting them to "./assets/..." makes every URL relative to the HTML document itself,
// which works both at the domain root and under any project subpath.
//
// Usage: node scripts/fix-pages-urls.mjs [dir-with-built-html]
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const target = process.argv[2] ?? ".output/public";

async function htmlFiles(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await htmlFiles(path)));
    else if (entry.name.endsWith(".html")) found.push(path);
  }
  return found;
}

let changed = 0;
for (const file of await htmlFiles(target)) {
  const html = await readFile(file, "utf8");
  const fixed = html.replaceAll("/./assets/", "./assets/");
  if (fixed !== html) {
    await writeFile(file, fixed);
    changed++;
  }
}

console.log(`[fix-pages-urls] rewrote asset URLs in ${changed} file(s) under ${target}`);
