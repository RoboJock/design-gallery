import { previewSpec, type PreviewSpec } from "../components/previews/copy";
import type { StyleEntry } from "../data/styles";

export function specFor(style: StyleEntry): PreviewSpec {
  const handmade = previewSpec[style.id];
  if (handmade) return handmade;
  const preview = style.preview;
  if (!preview) return { page: "#ffffff", ink: "#111111", fields: [] };
  return { page: preview.page, ink: preview.ink, fields: preview.lines };
}

export function linesFor(style: StyleEntry) {
  return Object.fromEntries(specFor(style).fields.map((field) => [field.key, field.text]));
}
