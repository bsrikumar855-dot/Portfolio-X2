// Builds public/assets/stack-icons.svg: one SVG sprite holding every stack brand mark (simple-icons, CC0).
// Pages reference a mark with <use href="/assets/stack-icons.svg#slug"/>, so the path data is fetched once
// and cached instead of being repeated in every page and in the JavaScript.
//
// Run after changing src/data/stack-icons.json:   node tools/make_stack_sprite.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import * as si from "simple-icons";

const map = JSON.parse(readFileSync("src/data/stack-icons.json", "utf8"));
const slugs = [...new Set(Object.values(map))].sort();

const symbols = slugs.map((slug) => {
  const icon = si["si" + slug[0].toUpperCase() + slug.slice(1)];
  if (!icon) throw new Error(`simple-icons has no mark for "${slug}"`);
  return `<symbol id="${slug}" viewBox="0 0 24 24"><title>${icon.title}</title><path d="${icon.path}"/></symbol>`;
});

mkdirSync("public/assets", { recursive: true });
writeFileSync("public/assets/stack-icons.svg", `<svg xmlns="http://www.w3.org/2000/svg">\n${symbols.join("\n")}\n</svg>\n`);
console.log(`stack-icons.svg: ${slugs.length} marks`);
