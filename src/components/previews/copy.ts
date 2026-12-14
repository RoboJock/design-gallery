export type PreviewField = {
  key: string;
  label: string;
  text: string;
  rows?: number;
};

export type PreviewSpec = {
  page: string;
  ink: string;
  fields: PreviewField[];
};

export const previewSpec: Record<string, PreviewSpec> = {
  "swiss-poster": {
    page: "#f4f4f1",
    ink: "#111111",
    fields: [
      { key: "num", label: "Number", text: "01" },
      { key: "city", label: "City", text: "Zürich" },
      { key: "title", label: "Title", text: "FORM\nFOLLOWS", rows: 2 },
      { key: "body", label: "Body", text: "Spring lectures. One idea on the page. Nothing else.", rows: 2 },
      { key: "link", label: "Link", text: "View dates" },
    ],
  },
  "sunday-editorial": {
    page: "#f3ead7",
    ink: "#231c14",
    fields: [
      { key: "kicker", label: "Kicker", text: "The Sunday Review" },
      { key: "title", label: "Headline", text: "A quieter kind of luxury" },
      { key: "deck", label: "Deck", text: "The harbor hotel left one wall empty. That was the whole design.", rows: 2 },
      { key: "by", label: "Byline", text: "By Lena Ortiz" },
      { key: "quote", label: "Quote", text: "Leave one wall empty. That is the trick.", rows: 2 },
    ],
  },
  "concrete-brutal": {
    page: "#111111",
    ink: "#ffffff",
    fields: [
      { key: "head", label: "Banner", text: "OPEN CALL // NO. 14" },
      { key: "left", label: "Left block", text: "RAW TYPE" },
      { key: "right", label: "Right block", text: "HARD EDGES" },
      { key: "button", label: "Button", text: "ENTER THE SHOW" },
    ],
  },
  "beige-workstation": {
    page: "#d4d0c8",
    ink: "#000000",
    fields: [
      { key: "title", label: "Window title", text: "Records — Inbox" },
      { key: "name", label: "Name", text: "Ada Marsh" },
      { key: "desk", label: "Desk", text: "4B" },
      { key: "status", label: "Status", text: "3 items" },
    ],
  },
  "phosphor-desk": {
    page: "#100e08",
    ink: "#ffb000",
    fields: [
      { key: "ls", label: "List command", text: "desk:/manual$ ls" },
      { key: "files", label: "Files", text: "install.txt    keys.txt    notes.txt" },
      { key: "cat", label: "Read command", text: "desk:/manual$ cat notes.txt" },
      { key: "note", label: "Note", text: "Keep commands short. Echo the result. Do not decorate the log.", rows: 2 },
      { key: "prompt", label: "Prompt", text: "desk:/manual$" },
    ],
  },
  "deco-ticket": {
    page: "#0e3b32",
    ink: "#c6a56a",
    fields: [
      { key: "place", label: "Place", text: "THE GRAND" },
      { key: "when", label: "When", text: "SATURDAY\nAT EIGHT", rows: 2 },
      { key: "admit", label: "Ticket", text: "ADMIT ONE" },
    ],
  },
  "ledger-form": {
    page: "#f6f0e2",
    ink: "#1d1a16",
    fields: [
      { key: "form", label: "Form name", text: "INTAKE" },
      { key: "no", label: "Number", text: "NO. 2041" },
      { key: "nameLabel", label: "Field 1", text: "1. Full name" },
      { key: "name", label: "Name", text: "Jordan Hale" },
      { key: "cityLabel", label: "Field 2", text: "2. City" },
      { key: "city", label: "City", text: "Dayton" },
      { key: "reasonLabel", label: "Field 3", text: "3. Reason" },
      { key: "reason", label: "Reason", text: "New keys" },
      { key: "stamp", label: "Stamp", text: "FILED" },
    ],
  },
  "column-newsprint": {
    page: "#e4e0d6",
    ink: "#161616",
    fields: [
      { key: "title", label: "Headline", text: "Harbor board delays the vote" },
      { key: "col1", label: "Column 1", text: "The board met past ten and still did not call the question. Two members asked to read the pier report again.", rows: 3 },
      { key: "col2", label: "Column 2", text: "Residents who waited in the hall wanted a date, not another summary. The chair said the count was not ready.", rows: 3 },
      { key: "col3", label: "Column 3", text: "A decision is now set for Thursday. Until then the old schedule stays posted on the dock door.", rows: 3 },
    ],
  },
  "split-campaign": {
    page: "#ffffff",
    ink: "#111111",
    fields: [
      { key: "title", label: "Line", text: "GO\nOUTSIDE", rows: 2 },
      { key: "button", label: "Button", text: "Shop the drop" },
    ],
  },
  "ops-tape": {
    page: "#0c0c0c",
    ink: "#f2f2f2",
    fields: [
      { key: "h1", label: "Column 1", text: "LINE" },
      { key: "h2", label: "Column 2", text: "STATE" },
      { key: "h3", label: "Column 3", text: "MS" },
      { key: "r1", label: "Row 1", text: "EAST|OK|12" },
      { key: "r2", label: "Row 2", text: "NORTH|OK|18" },
      { key: "r3", label: "Row 3", text: "PIER|SLOW|240" },
      { key: "r4", label: "Row 4", text: "YARD|OK|9" },
      { key: "r5", label: "Row 5", text: "DOCK|OK|15" },
    ],
  },
  "field-manual": {
    page: "#ffffff",
    ink: "#1b1b1b",
    fields: [
      { key: "a", label: "Contents 1", text: "1. Start" },
      { key: "b", label: "Contents 2", text: "2. Parts" },
      { key: "c", label: "Contents 3", text: "3. Fix" },
      { key: "title", label: "Section", text: "2. Parts" },
      { key: "body", label: "Step", text: "Use the short screw on the hinge. The long one binds the lid.", rows: 2 },
      { key: "link", label: "Figure", text: "figure 4" },
    ],
  },
  "start-here": {
    page: "#ffffff",
    ink: "#0b0c0c",
    fields: [
      { key: "title", label: "Task", text: "Apply for a parking permit" },
      { key: "hint", label: "Hint", text: "Takes about 5 minutes." },
      { key: "button", label: "Button", text: "Start now" },
    ],
  },
  "product-air": {
    page: "#ffffff",
    ink: "#1d1d1f",
    fields: [
      { key: "title", label: "Name", text: "Note" },
      { key: "line", label: "Line", text: "A quieter phone, with a brighter screen." },
    ],
  },
  "big-box": {
    page: "#ffdb00",
    ink: "#111111",
    fields: [
      { key: "name", label: "Product", text: "LAMP" },
      { key: "price", label: "Price", text: "$12.99" },
      { key: "fact", label: "Facts", text: "Cotton shade. Steel base." },
      { key: "button", label: "Button", text: "Add to bag" },
    ],
  },
  "night-grid": {
    page: "#121212",
    ink: "#ffffff",
    fields: [
      { key: "hello", label: "Greeting", text: "Good evening" },
      { key: "section", label: "Section", text: "Made for you" },
      { key: "a", label: "Cover 1", text: "Daily" },
      { key: "b", label: "Cover 2", text: "Focus" },
      { key: "c", label: "Cover 3", text: "Night" },
      { key: "d", label: "Cover 4", text: "Drive" },
    ],
  },
  "orange-list": {
    page: "#f6f6ef",
    ink: "#000000",
    fields: [
      { key: "bar", label: "Bar", text: "Front" },
      { key: "t1", label: "Story 1", text: "A smaller language for logs" },
      { key: "m1", label: "Meta 1", text: "142 points · bay.example" },
      { key: "t2", label: "Story 2", text: "Why the pier vote slipped" },
      { key: "m2", label: "Meta 2", text: "88 points · harbor.example" },
      { key: "t3", label: "Story 3", text: "Show your work in the margin" },
      { key: "m3", label: "Meta 3", text: "61 points · desk.example" },
    ],
  },
  "grouped-settings": {
    page: "#f2f2f7",
    ink: "#000000",
    fields: [
      { key: "title", label: "Title", text: "Settings" },
      { key: "group", label: "Group", text: "General" },
      { key: "row1", label: "Row 1", text: "Language" },
      { key: "val1", label: "Value 1", text: "English" },
      { key: "row2", label: "Row 2", text: "Region" },
    ],
  },
  "parts-table": {
    page: "#ffffff",
    ink: "#111111",
    fields: [
      { key: "title", label: "Category", text: "Socket head screws" },
      { key: "p1", label: "Part 1", text: "91290A112|M3 × 8 mm|$6.41" },
      { key: "p2", label: "Part 2", text: "91290A115|M3 × 12 mm|$6.88" },
      { key: "p3", label: "Part 3", text: "91290A150|M4 × 10 mm|$7.12" },
    ],
  },
  "plain-listings": {
    page: "#ffffff",
    ink: "#000000",
    fields: [
      { key: "title", label: "Heading", text: "for sale" },
      { key: "a", label: "Listing 1", text: "oak desk|(downtown)" },
      { key: "b", label: "Listing 2", text: "city bike|(east side)" },
      { key: "c", label: "Listing 3", text: "lamp, works|(near park)" },
      { key: "d", label: "Listing 4", text: "winter coat|(uptown)" },
    ],
  },
  "one-field": {
    page: "#ffffff",
    ink: "#3c4043",
    fields: [
      { key: "word", label: "Word", text: "Look" },
      { key: "search", label: "Button 1", text: "Search" },
      { key: "lucky", label: "Button 2", text: "Lucky" },
    ],
  },
  "message-lane": {
    page: "#efeef3",
    ink: "#000000",
    fields: [
      { key: "a", label: "Message 1", text: "You still coming by?" },
      { key: "b", label: "Message 2", text: "Yes. After six." },
      { key: "c", label: "Message 3", text: "Door's open." },
    ],
  },
};

export function fieldText(id: string, key: string) {
  return previewSpec[id]?.fields.find((field) => field.key === key)?.text ?? "";
}

export function blankLines(id: string) {
  const spec = previewSpec[id];
  return Object.fromEntries(spec.fields.map((field) => [field.key, field.text]));
}
