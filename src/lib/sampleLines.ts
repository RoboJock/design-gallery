import type { PreviewLine } from "../data/styles";
import type { LayoutId } from "./layouts";

function field(key: string, label: string, text: string, rows?: number): PreviewLine {
  return rows ? { key, label, text, rows } : { key, label, text };
}

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function sampleLines(layout: LayoutId, name: string, body: string, ref = "Gallery"): PreviewLine[] {
  const safeName = name.trim() || "Untitled";
  const kicker = safeName.split(" ")[0]?.toUpperCase() || "NEW";
  const short = safeName.includes(" ") ? safeName.replace(" ", "\n") : safeName;
  const rows = [1, 2, 3, 4, 5].map((n) => `${kicker}|OK|${n * 4}`);
  const table = [1, 2, 3].map((n) => `${kicker}${n}|Item ${n}|$${n * 6}`);
  switch (layout) {
    case "poster":
      return [field("kicker", "Kicker", kicker), field("title", "Title", short, 2), field("body", "Body", body, 2), field("link", "Link", "Open")];
    case "split":
      return [field("title", "Line", short, 2), field("button", "Button", "Open")];
    case "center":
      return [field("title", "Name", safeName), field("line", "Line", body, 2)];
    case "ticket":
      return [field("place", "Place", kicker), field("when", "When", short, 2), field("admit", "Ticket", "ADMIT ONE")];
    case "form":
      return [field("title", "Task", safeName), field("hint", "Hint", body, 2), field("button", "Button", "Continue")];
    case "stack":
      return [field("kicker", "Kicker", kicker), field("title", "Title", safeName), field("a", "Line 1", body, 2), field("b", "Line 2", `Seen on ${ref}.`), field("c", "Line 3", safeName)];
    case "rows":
      return [field("h1", "Column 1", "LINE"), field("h2", "Column 2", "STATE"), field("h3", "Column 3", "N"), ...rows.map((text, i) => field(`r${i + 1}`, `Row ${i + 1}`, text))];
    case "window":
      return [field("title", "Window", safeName), field("name", "Field 1", body.split(" ").slice(0, 3).join(" ")), field("desk", "Field 2", "Ready"), field("status", "Status", "3 items")];
    case "log":
      return [field("a", "Line 1", `$ open ${slug(safeName)}`), field("b", "Line 2", body, 2), field("c", "Line 3", "ok"), field("d", "Line 4", "done"), field("e", "Line 5", "$")];
    case "board":
      return [field("title", "Board", safeName), field("c1", "Column 1", `Now|${kicker}|Next`), field("c2", "Column 2", `Doing|${ref}|Wait`), field("c3", "Column 3", "Done|Sent|Filed")];
    case "stats":
      return [field("title", "Title", safeName), field("a", "Stat 1", "Open|12"), field("b", "Stat 2", "Late|3"), field("c", "Stat 3", "Done|40")];
    case "table":
      return [field("title", "Title", safeName), ...table.map((text, i) => field(`p${i + 1}`, `Row ${i + 1}`, text))];
    case "manual":
      return [field("a", "Contents 1", "1. Start"), field("b", "Contents 2", "2. Next"), field("c", "Contents 3", "3. Check"), field("title", "Section", "2. Next"), field("body", "Step", body, 2)];
    case "columns":
      return [field("title", "Headline", safeName), field("col1", "Column 1", body, 3), field("col2", "Column 2", "The second column keeps the same story going."), field("col3", "Column 3", "The third column ends the item.")];
    case "list":
      return [field("title", "Heading", safeName), field("a", "Link 1", body, 2), field("b", "Link 2", `${ref} notes`), field("c", "Link 3", `${safeName} guide`), field("d", "Link 4", "Related page")];
    case "shop":
      return [field("name", "Product", kicker), field("price", "Price", "$24"), field("fact", "Fact", body, 2), field("button", "Button", "Add")];
    case "receipt":
      return [field("title", "Receipt", safeName), field("a", "Line 1", `${kicker}|$12`), field("b", "Line 2", "Tax|$1"), field("c", "Line 3", "Bag|$0"), field("total", "Total", "Total|$13")];
    case "quote":
      return [field("quote", "Quote", body, 3), field("by", "Name", safeName)];
    case "essay":
      return [field("kicker", "Kicker", kicker), field("title", "Headline", safeName), field("deck", "Deck", body, 2)];
    case "letter":
      return [field("who", "To", "Dear reader"), field("title", "Subject", safeName), field("body", "Letter", body, 3)];
    case "chat":
      return [field("a", "Message 1", body, 2), field("b", "Message 2", "Yes."), field("c", "Message 3", "On my way.")];
    case "feed":
      return [field("name", "Name", safeName), field("body", "Post", body, 2), field("meta", "Meta", "2h")];
    case "covers":
      return [field("hello", "Greeting", safeName), field("section", "Section", kicker), field("a", "Cover 1", "One"), field("b", "Cover 2", "Two"), field("c", "Cover 3", "Three"), field("d", "Cover 4", "Four")];
    case "groups":
      return [field("title", "Title", safeName), field("group", "Group", "General"), field("row1", "Row 1", "Name"), field("val1", "Value 1", kicker), field("row2", "Row 2", "Status"), field("val2", "Value 2", "On")];
    case "search":
      return [field("word", "Word", kicker), field("hint", "Hint", body, 2), field("search", "Button 1", "Search"), field("lucky", "Button 2", "Lucky")];
    case "profile":
      return [field("name", "Name", safeName), field("handle", "Handle", `@${slug(safeName)}`), field("line", "Line", body, 2)];
    case "ledger":
      return [field("form", "Form", kicker), field("no", "Number", "NO. 19"), field("l1", "Label 1", "1. Name"), field("v1", "Value 1", safeName), field("l2", "Label 2", "2. Note"), field("v2", "Value 2", body.split(" ").slice(0, 3).join(" "))];
    case "wire":
      return [field("b1", "Header", "header|4|4|92|12"), field("b2", "Hero", "hero|4|20|92|40"), field("b3", "Cards", "cards|4|66|92|28")];
  }
}
