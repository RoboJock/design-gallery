import type { PreviewLine, StyleEntry, UseId } from "../data/styles";
import { isUseId } from "./formats";
import { isFontId, isLayoutId, LAYOUTS, type FontId, type LayoutId } from "./layouts";
import { sampleLines } from "./sampleLines";

export type PublishedDraft = {
  name: string;
  uses: UseId[];
  layout: LayoutId;
  page: string;
  ink: string;
  accent: string;
  font: FontId;
  radius: number;
  shortPrompt: string;
  fullPrompt: string;
  lines?: PreviewLine[];
};

const HEX = /^#[0-9a-fA-F]{6}$/;

export function publishedToStyle(id: string, data: Record<string, unknown>): StyleEntry | null {
  const name = data.name;
  const layout = data.layout;
  const page = data.page;
  const ink = data.ink;
  const accent = data.accent;
  const font = data.font;
  const radius = data.radius;
  const uses = data.uses;
  const shortPrompt = data.shortPrompt;
  const fullPrompt = data.fullPrompt;
  const ownerId = data.ownerId;
  const lines = data.lines;
  if (typeof name !== "string" || typeof layout !== "string" || !isLayoutId(layout)) return null;
  if (typeof page !== "string" || typeof ink !== "string" || typeof accent !== "string") return null;
  if (!HEX.test(page) || !HEX.test(ink) || !HEX.test(accent)) return null;
  if (typeof font !== "string" || !isFontId(font)) return null;
  if (typeof radius !== "number" || typeof shortPrompt !== "string" || typeof fullPrompt !== "string") return null;
  if (typeof ownerId !== "string" || !Array.isArray(uses) || !Array.isArray(lines)) return null;
  const safeUses = uses.filter((use): use is UseId => typeof use === "string" && isUseId(use));
  if (!safeUses.length) return null;
  const meta = LAYOUTS[layout];
  return {
    id,
    name,
    uses: safeUses,
    references: [],
    traits: [
      { aspect: "Layout", text: meta.layout },
      { aspect: "Type", text: meta.type },
      { aspect: "Color", text: `Page ${page}, type ${ink}, accent ${accent}.` },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: meta.density },
    ],
    avoid: meta.avoid,
    shortPrompt,
    fullPrompt,
    ownerId,
    preview: {
      layout,
      page,
      ink,
      accent,
      font,
      radius,
      lines: lines.flatMap((line) => {
        if (!line || typeof line !== "object") return [];
        const record = line as Record<string, unknown>;
        if (typeof record.key !== "string" || typeof record.label !== "string" || typeof record.text !== "string") return [];
        const previewLine = { key: record.key, label: record.label, text: record.text };
        return typeof record.rows === "number" ? [{ ...previewLine, rows: record.rows }] : [previewLine];
      }),
    },
  };
}

export function draftRecord(draft: PublishedDraft, ownerId: string) {
  const body = "A short line in this arrangement.";
  return {
    name: draft.name.trim(),
    uses: draft.uses,
    layout: draft.layout,
    page: draft.page,
    ink: draft.ink,
    accent: draft.accent,
    font: draft.font,
    radius: Math.round(draft.radius),
    lines: draft.lines?.length ? draft.lines : sampleLines(draft.layout, draft.name, body),
    shortPrompt: draft.shortPrompt.trim(),
    fullPrompt: draft.fullPrompt.trim(),
    ownerId,
  };
}
