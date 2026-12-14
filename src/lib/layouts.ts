export const LAYOUT_IDS = [
  "poster",
  "split",
  "center",
  "ticket",
  "form",
  "stack",
  "rows",
  "window",
  "log",
  "board",
  "stats",
  "table",
  "manual",
  "columns",
  "list",
  "shop",
  "receipt",
  "quote",
  "essay",
  "letter",
  "chat",
  "feed",
  "covers",
  "groups",
  "search",
  "profile",
  "ledger",
  "wire",
] as const;

export type LayoutId = (typeof LAYOUT_IDS)[number];

export type LayoutMeta = {
  label: string;
  layout: string;
  type: string;
  density: string;
  avoid: string;
};

export const LAYOUTS: Record<LayoutId, LayoutMeta> = {
  poster: { label: "Poster", layout: "A big word, a short line, and one mark.", type: "Grotesque, cropped tight.", density: "Sparse.", avoid: "Rounded cards, icon rows, and a second button." },
  split: { label: "Split", layout: "The frame is cut in half.", type: "One condensed line and one button.", density: "Extremely sparse.", avoid: "Feature grids and extra navigation." },
  center: { label: "Center", layout: "Everything is centered.", type: "A large name and one gray-or-quiet line.", density: "Mostly empty.", avoid: "Sidebars, borders, and a feature list." },
  ticket: { label: "Ticket", layout: "One centered frame.", type: "Display capitals.", density: "Ceremonial and sparse.", avoid: "Casual lowercase chrome and photos." },
  form: { label: "Form", layout: "A title, a hint, and one button.", type: "Plain sans. The button is a verb.", density: "Low. One task.", avoid: "More than one competing button." },
  stack: { label: "Stack", layout: "A kicker, a title, and three short lines.", type: "Mixed sizes, one column.", density: "Medium.", avoid: "A hero image and a card grid." },
  rows: { label: "Rows", layout: "Full-width rows of three facts.", type: "Small monospace. Numbers line up.", density: "Tight.", avoid: "Rounded KPI tiles and charts." },
  window: { label: "Window", layout: "A title bar, two fields, and a status line.", type: "Small system type.", density: "Compact.", avoid: "Pill buttons and a dark marketing hero." },
  log: { label: "Log", layout: "One column of log lines.", type: "Monospace only.", density: "Tight, like a log.", avoid: "Panels, glow, and serif headlines." },
  board: { label: "Board", layout: "Three columns of short tasks.", type: "Small labels, plain type.", density: "Medium.", avoid: "One giant chart and decorative icons." },
  stats: { label: "Stats", layout: "Three figures in a row.", type: "The number is larger than the label.", density: "Sparse.", avoid: "A dense table hiding the three numbers." },
  table: { label: "Table", layout: "A colored header and three tight rows.", type: "Small sans. Prices or codes line up.", density: "High.", avoid: "Lifestyle photos and huge heroes." },
  manual: { label: "Manual", layout: "A contents rail and one section.", type: "Serif title, plain steps.", density: "Medium.", avoid: "A marketing banner above the steps." },
  columns: { label: "Columns", layout: "A headline over three narrow columns.", type: "Small serif.", density: "High.", avoid: "A single wide marketing column." },
  list: { label: "List", layout: "A heading and a stack of links.", type: "Default-size links.", density: "Plain and tight.", avoid: "Thumbnails and colored cards." },
  shop: { label: "Shop", layout: "Name, price, one fact, one bar.", type: "The price is as loud as the name.", density: "Medium.", avoid: "A tiny gray price." },
  receipt: { label: "Receipt", layout: "A title and priced lines.", type: "Tabular amounts on the right.", density: "Medium.", avoid: "A product photo instead of the lines." },
  quote: { label: "Quote", layout: "One large quote and a name.", type: "Serif, italic quote.", density: "Airy.", avoid: "A row of logos under the quote." },
  essay: { label: "Essay", layout: "A kicker, a headline, and a deck.", type: "Old-style serif.", density: "Airy.", avoid: "Cards, buttons, and a bright accent." },
  letter: { label: "Letter", layout: "Who it is for, then a short letter.", type: "Serif, like paper mail.", density: "Medium.", avoid: "A web form chrome around the letter." },
  chat: { label: "Chat", layout: "Bubbles on the left and the right.", type: "Short system lines.", density: "A handful of messages.", avoid: "An email header and a card feed." },
  feed: { label: "Feed", layout: "A name, a post, and a meta line.", type: "Plain sans.", density: "One post, not a wall.", avoid: "An endless card wall in this specimen." },
  covers: { label: "Covers", layout: "A greeting and four squares.", type: "Bold name, small labels.", density: "Medium.", avoid: "White cards and a pastel page." },
  groups: { label: "Groups", layout: "A section label and setting rows.", type: "System sans. Value on the right.", density: "Comfortable rows.", avoid: "Desktop window chrome on every row." },
  search: { label: "Search", layout: "A word, one field, two buttons.", type: "The word carries the only color.", density: "As low as a homepage.", avoid: "Results and a sidebar on this screen." },
  profile: { label: "Profile", layout: "A name, a handle, and one line.", type: "The name is the largest type.", density: "Sparse.", avoid: "A photo grid before the name." },
  ledger: { label: "Ledger", layout: "Numbered rows on rules.", type: "Serif labels, monospace answers.", density: "Medium.", avoid: "Floating labels and icon buttons." },
  wire: { label: "Boxes", layout: "Rough boxes stacked in the order they were placed.", type: "Plain labels on the boxes.", density: "Whatever the boxes add up to.", avoid: "Extra sections that were not placed." },
};

export function isLayoutId(value: string): value is LayoutId {
  return (LAYOUT_IDS as readonly string[]).includes(value);
}

export const FONTS = [
  { id: "plex", label: "Plex Sans", family: 'var(--font-plex-sans), "Segoe UI", sans-serif' },
  { id: "news", label: "Newsreader", family: "var(--font-newsreader), Georgia, serif" },
  { id: "mono", label: "Plex Mono", family: "var(--font-plex-mono), ui-monospace, monospace" },
  { id: "archivo", label: "Archivo", family: 'var(--font-archivo), "Arial Narrow", sans-serif' },
  { id: "cinzel", label: "Cinzel", family: "var(--font-cinzel), Palatino, serif" },
  { id: "anton", label: "Anton", family: "var(--font-anton), Impact, sans-serif" },
] as const;

export type FontId = (typeof FONTS)[number]["id"];

export function isFontId(value: string): value is FontId {
  return FONTS.some((font) => font.id === value);
}

export function fontFamily(id: string | undefined) {
  return FONTS.find((font) => font.id === id)?.family;
}
