import { previewSpec } from "../components/previews/copy";
import { USES, type StyleEntry } from "../data/styles";

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function distance(a: string, b: string) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 3;
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j += 1) rows[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
    }
  }
  return rows[a.length][b.length];
}

function close(word: string, target: string) {
  if (word.length < 4 || target.length < 4) return word === target;
  const limit = word.length > 7 ? 2 : 1;
  return distance(word, target) <= limit;
}

export function styleText(style: StyleEntry) {
  const bits = [style.name, style.avoid, style.shortPrompt, style.fullPrompt];
  for (const use of style.uses) {
    bits.push(use.replace("-", " "), USES.find((item) => item.id === use)?.label ?? "");
  }
  for (const trait of style.traits) bits.push(trait.aspect, trait.text);
  for (const reference of style.references) bits.push(reference.name, reference.note);
  const lines = style.preview?.lines ?? previewSpec[style.id]?.fields ?? [];
  for (const line of lines) bits.push(line.label, line.text);
  return normalize(bits.join(" "));
}

export function matchesQuery(style: StyleEntry, query: string) {
  const q = normalize(query);
  if (!q) return true;
  const hay = styleText(style);
  if (hay.includes(q)) return true;
  const words = q.split(" ").filter(Boolean);
  const names = [normalize(style.name), ...style.references.map((reference) => normalize(reference.name))];
  const categories = style.uses.flatMap((use) => {
    const label = USES.find((item) => item.id === use);
    return [use.replace("-", " "), (label?.label ?? "").toLowerCase()];
  });

  return words.every((word) => {
    if (hay.includes(word)) return true;
    if (categories.some((category) => close(word, category))) return true;
    return names.some((name) => name.split(" ").some((token) => close(word, token)));
  });
}
