import { readFileSync } from "node:fs";

const text = readFileSync(new URL("../src/data/extra-styles.ts", import.meta.url), "utf8");
const uses = ["landing", "dashboard", "form-heavy", "marketing", "docs", "shop", "social", "reading", "settings", "search"];
for (const use of uses) {
  const needle = `"${use}"`;
  const count = text.split(`"uses": [\n      ${needle}`).length - 1;
  console.log(use, count);
}
console.log("ids", text.match(/"id":/g).length);
