import { USES, type PreviewLine, type UseId } from "../data/styles";

export const BOX_KINDS = ["header", "hero", "cards", "text", "button"] as const;

export type BoxKind = (typeof BOX_KINDS)[number];

export const BOXES: Record<BoxKind, { label: string; note: string }> = {
  header: {
    label: "Header",
    note: "A slim bar across the top for the name and one action.",
  },
  hero: {
    label: "Hero",
    note: "One large block for the main claim.",
  },
  cards: {
    label: "Cards",
    note: "A row of equal cards.",
  },
  text: {
    label: "Text",
    note: "A short block of body copy.",
  },
  button: {
    label: "Button",
    note: "One accent button.",
  },
};

export type WireBox = {
  id: string;
  kind: BoxKind;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export function boxTitle(box: WireBox) {
  const custom = box.name.trim();
  return custom || BOXES[box.kind].label;
}

const STACK = [
  { x: 4, y: 4, w: 92, h: 12 },
  { x: 4, y: 20, w: 92, h: 40 },
  { x: 4, y: 66, w: 92, h: 28 },
];

export function isBoxKind(value: string): value is BoxKind {
  return (BOX_KINDS as readonly string[]).includes(value);
}

function round(value: number) {
  return Math.round(value * 10) / 10;
}

export function boxesToLines(boxes: WireBox[]): PreviewLine[] {
  return boxes.slice(0, 8).map((box, index) => {
    const title = boxTitle(box).replace(/\|/g, " ").slice(0, 40);
    return {
      key: `b${index + 1}`,
      label: title,
      text: `${box.kind}|${round(box.x)}|${round(box.y)}|${round(box.w)}|${round(box.h)}|${title}`,
    };
  });
}

export function linesToBoxes(lines: Record<string, string>): WireBox[] {
  return Object.entries(lines)
    .filter(([key]) => /^b\d+$/.test(key))
    .sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }))
    .flatMap(([key, value], index) => {
      const [kind, x, y, w, h, ...rest] = value.split("|");
      if (!isBoxKind(kind)) return [];
      const numbers = [x, y, w, h].map(Number);
      const spot = STACK[index] ?? { x: 8, y: Math.min(8 + index * 12, 72), w: 42, h: 18 };
      const placed = numbers.every((number) => Number.isFinite(number)) ? { x: numbers[0], y: numbers[1], w: numbers[2], h: numbers[3] } : spot;
      return [{ id: key, kind, name: rest.join("|").slice(0, 40), ...placed }];
    });
}

export function boxesInReadingOrder(boxes: WireBox[]) {
  return [...boxes].sort((a, b) => a.y - b.y || a.x - b.x);
}

export function writeBlockPrompt(input: {
  name: string;
  uses: UseId[];
  page: string;
  ink: string;
  accent: string;
  brief: string;
  boxes: WireBox[];
}) {
  const name = input.name.trim() || "Untitled";
  const brief = input.brief.replace(/\s+/g, " ").trim();
  const useLabel = input.uses
    .map((id) => USES.find((use) => use.id === id)?.label ?? id)
    .join(", ")
    .toLowerCase();
  const ordered = [...input.boxes].sort((a, b) => a.y - b.y || a.x - b.x);
  const regions = ordered.map((box) => boxTitle(box).toLowerCase());
  const regionList = regions.length ? regions.join(", ") : "none yet";
  const withBrief = brief ? ` Brief: ${brief.replace(/[.]+$/, "")}.` : "";
  const base = `Design a ${useLabel} screen called ${name}. Page ${input.page}, type ${input.ink}, accent ${input.accent}. Regions: ${regionList}.`;
  const shortCandidate = `Design a ${useLabel} screen called ${name}.${withBrief} Page ${input.page}, type ${input.ink}, accent ${input.accent}. Regions: ${regionList}.`;
  const shortPrompt = (shortCandidate.length <= 400 ? shortCandidate : base).slice(0, 400);

  const steps = ordered.length
    ? ordered
        .map((box, index) => {
          const place = `It sits ${Math.round(box.x)}% from the left and ${Math.round(box.y)}% from the top, about ${Math.round(box.w)}% wide and ${Math.round(box.h)}% tall.`;
          return `${index + 1}. ${boxTitle(box)}. ${BOXES[box.kind].note} ${place}`;
        })
        .join("\n")
    : "No regions yet.";
  const fullPrompt = [
    `Design a ${useLabel} screen called ${name}.`,
    "",
    "Brief",
    brief || "No brief yet.",
    "",
    "Colors",
    `Page ${input.page}. Type ${input.ink}. Accent ${input.accent}, used once.`,
    "",
    "Regions, top to bottom",
    steps,
    "",
    "Keep the boxes rough. Do not add extra sections.",
    `The visible words should include “${name}”.`,
  ]
    .join("\n")
    .slice(0, 2000);

  return { shortPrompt, fullPrompt };
}
