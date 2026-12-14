import type { StyleEntry, StylePreviewConfig, UseId } from "../data/styles";
import { isLayoutId, LAYOUTS, type LayoutId } from "./layouts";
import { sampleLines } from "./sampleLines";
import { specFor } from "./spec";

const ORDER: LayoutId[] = ["form", "list", "poster", "split", "rows", "quote", "chat", "center"];

const HANDMADE: Record<string, LayoutId> = {
  "swiss-poster": "poster",
  "sunday-editorial": "essay",
  "concrete-brutal": "split",
  "beige-workstation": "window",
  "phosphor-desk": "log",
  "deco-ticket": "ticket",
  "ledger-form": "ledger",
  "column-newsprint": "columns",
  "split-campaign": "split",
  "ops-tape": "rows",
  "field-manual": "manual",
  "start-here": "form",
  "product-air": "center",
  "big-box": "shop",
  "night-grid": "covers",
  "orange-list": "list",
  "grouped-settings": "groups",
  "parts-table": "table",
  "plain-listings": "list",
  "one-field": "search",
  "message-lane": "chat",
};

export function layoutOf(style: StyleEntry): LayoutId {
  const previewLayout = style.preview?.layout;
  if (previewLayout && isLayoutId(previewLayout)) return previewLayout;
  return HANDMADE[style.id] ?? "poster";
}

export function otherFormats(
  style: StyleEntry,
  colors?: { page: string; ink: string; accent?: string },
): { layout: LayoutId; label: string; preview: StylePreviewConfig }[] {
  const current = layoutOf(style);
  const spec = specFor(style);
  const page = colors?.page ?? style.preview?.page ?? spec.page;
  const ink = colors?.ink ?? style.preview?.ink ?? spec.ink;
  const accent = colors?.accent ?? style.preview?.accent ?? "#9c3418";
  const picks = ORDER.filter((layout) => layout !== current).slice(0, 2);
  return picks.map((layout) => ({
    layout,
    label: LAYOUTS[layout].label,
    preview: {
      layout,
      page,
      ink,
      accent,
      font: style.preview?.font,
      radius: style.preview?.radius,
      lines: sampleLines(layout, style.name, "The same colors, in another arrangement."),
    },
  }));
}

export function isUseId(value: string): value is UseId {
  return [
    "landing",
    "dashboard",
    "form-heavy",
    "marketing",
    "docs",
    "shop",
    "social",
    "reading",
    "settings",
    "search",
  ].includes(value);
}
