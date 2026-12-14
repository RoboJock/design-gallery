import { extraStyles } from "./extra-styles";

export const USES = [
  { id: "landing", label: "Landing" },
  { id: "dashboard", label: "Dashboard" },
  { id: "form-heavy", label: "Forms" },
  { id: "marketing", label: "Marketing" },
  { id: "docs", label: "Docs" },
  { id: "shop", label: "Shop" },
  { id: "social", label: "Social" },
  { id: "reading", label: "Reading" },
  { id: "settings", label: "Settings" },
  { id: "search", label: "Search" },
] as const;

export type UseId = (typeof USES)[number]["id"];

export type Trait = {
  aspect: "Layout" | "Type" | "Color" | "Motion" | "Density";
  text: string;
};

export type Reference = {
  name: string;
  url: string;
  note: string;
};

export type PreviewLine = {
  key: string;
  label: string;
  text: string;
  rows?: number;
};

export type StylePreviewConfig = {
  layout: string;
  page: string;
  ink: string;
  accent: string;
  lines: PreviewLine[];
  font?: string;
  radius?: number;
};

export type StyleEntry = {
  id: string;
  name: string;
  uses: UseId[];
  references: Reference[];
  traits: Trait[];
  avoid: string;
  shortPrompt: string;
  fullPrompt: string;
  preview?: StylePreviewConfig;
  ownerId?: string;
};

const baseStyles: StyleEntry[] = [
  {
    id: "swiss-poster",
    name: "Swiss Poster",
    uses: ["landing", "marketing"],
    references: [
      { name: "MoMA", url: "https://www.moma.org", note: "Exhibition pages sit on a grid, with black type and one red." },
      { name: "Vitsoe", url: "https://www.vitsoe.com", note: "The shop is mostly alignment, type, and empty space." },
    ],
    traits: [
      { aspect: "Layout", text: "Asymmetric blocks locked to a strict grid. Everything shares one left edge." },
      { aspect: "Type", text: "Grotesque sans. One word is enormous and slightly cropped." },
      { aspect: "Color", text: "White field, black type, a single flat red bar." },
      { aspect: "Motion", text: "None. It should feel like a printed poster." },
      { aspect: "Density", text: "Sparse. Empty space is the design." },
    ],
    avoid: "Rounded corners, drop shadows, gradients, icon rows, and stock photos.",
    shortPrompt:
      "Match a MoMA exhibition poster on the web: white field, black grotesque type, one red bar, a rigid grid, one huge cropped word, no shadows, no rounded corners, no icons, no photos.",
    fullPrompt:
      "Design a one-screen landing page in the Swiss International Typographic Style (Zurich, 1950s–60s). Use a strict grid and align every element to the same left edge, but place the big word off-center so the page is not a centered hero. Type is a grotesque sans (Akzidenz-Grotesk or Helvetica), black on white. One word is set enormous, tight leading, and cropped by the edge. The only color is a flat red rectangle, used once, as a bar or a small block, never as a gradient. Body copy is small and short. One text link, not a pill button. No photos, icons, illustrations, shadows, blur, or rounded corners. Motion: none. Density: mostly empty. Build a poster for a lecture series called Form Follows, with a city, a date line, and a single link to the dates.",
  },
  {
    id: "sunday-editorial",
    name: "Sunday Editorial",
    uses: ["reading", "marketing"],
    references: [
      { name: "The New Yorker", url: "https://www.newyorker.com", note: "One essay column, a serif headline, and a pull quote." },
      { name: "The New York Times Magazine", url: "https://www.nytimes.com/section/magazine", note: "A story, not a row of product features." },
    ],
    traits: [
      { aspect: "Layout", text: "One text column, a wide margin, and a pull quote." },
      { aspect: "Type", text: "Old-style serif headline. The quote is italic." },
      { aspect: "Color", text: "Warm paper and near-black ink. No accent color." },
      { aspect: "Motion", text: "None. It should feel printed." },
      { aspect: "Density", text: "Airy. One story, not a grid of features." },
    ],
    avoid: "Cards, a row of buttons, sans-serif chrome, and bright color blocks.",
    shortPrompt:
      "Match a New Yorker essay page: warm paper, near-black serif type, a wide left margin, one italic pull quote, a kicker and byline, no cards, no buttons, no accent color.",
    fullPrompt:
      "Design a marketing article page that feels like a Sunday newspaper magazine, not a startup landing page. Background is warm paper (#f3ead7 or similar). Ink is near-black. Use an old-style serif. Structure: a small kicker, a large headline with tight but readable leading, a two-line deck, a byline, then a pull quote in italic with a thin rule beside it. One column only. Generous left margin. No cards, no icon features, no pricing table, no pill buttons, no photos in this version, no bright accent. Motion: none. Density: airy, one idea. Write it as a short piece about a harbor hotel that left one wall empty on purpose. The only action is the article itself.",
  },
  {
    id: "concrete-brutal",
    name: "Concrete Brutal",
    uses: ["landing", "marketing"],
    references: [
      { name: "Balenciaga", url: "https://www.balenciaga.com", note: "The site has used raw blocks, default type, and almost no polish." },
      { name: "MSCHF", url: "https://mschf.com", note: "Loud rectangles. Little decoration between them." },
    ],
    traits: [
      { aspect: "Layout", text: "Blocks that touch. The border is the layout." },
      { aspect: "Type", text: "Plain Arial. Mixed sizes. Some lines are all caps." },
      { aspect: "Color", text: "Unmixed yellow, blue, black, and white. No tints." },
      { aspect: "Motion", text: "None. The blocks just sit there." },
      { aspect: "Density", text: "Loud and tight. Little padding inside each block." },
    ],
    avoid: "Blur, glass, soft shadows, muted gray palettes, and even polite spacing.",
    shortPrompt:
      "Match the raw Balenciaga web look: thick black borders, Arial, flat yellow, blue, and orange blocks that touch, no radius, no shadow, a shouty headline, and one hard rectangular button.",
    fullPrompt:
      "Design a landing section in web-brutalist style. The page is a stack of rectangles that share borders and touch, with no gap and no border-radius. Use Arial or another default system sans. Colors are unmixed and flat: black, white, a pure yellow, a pure blue, and a pure orange. Do not tint them, blend them, or put them in a gradient. Type is blunt, sometimes all caps, sometimes oversized. Padding inside blocks is small. One button is a full-width rectangle that looks like another block, not a pill. No photos, no icons, no glass, no blur, no drop shadow, no animation. The subject is an open call for a show, numbered, with two loud words and one button: Enter the show.",
  },
  {
    id: "beige-workstation",
    name: "Beige Workstation",
    uses: ["dashboard", "form-heavy", "settings"],
    references: [
      { name: "Windows", url: "https://www.microsoft.com/windows", note: "The gray dialog people learned first: a blue title bar, sunken fields, OK and Cancel." },
    ],
    traits: [
      { aspect: "Layout", text: "A window: title bar, menu, form, status bar." },
      { aspect: "Type", text: "Small system UI font. Labels sit beside the fields." },
      { aspect: "Color", text: "Gray chrome, white fields, a blue title bar." },
      { aspect: "Motion", text: "None. Buttons look pressed, not animated." },
      { aspect: "Density", text: "Compact. Several controls in one small window." },
    ],
    avoid: "Flat modern cards, pill buttons, dark mode, and large hero type.",
    shortPrompt:
      "Match a classic Windows dialog: gray beveled chrome, blue title bar, small labels beside white fields, outset OK and Cancel buttons, a status bar, no rounded corners, no dark mode.",
    fullPrompt:
      "Design a small records form that looks like a desktop window from about 1994. Outer chrome is the classic gray (#c0c0c0) with a beveled outset border (light on the top and left, dark on the bottom and right). Title bar is solid blue with white system text and plain minimize, maximize, and close marks. A one-line menu reads File, Edit, View. The form uses a small UI font (Tahoma or MS Sans Serif). Each label sits to the left of a sunken white text field. Two buttons, OK and Cancel, use the same bevel, not a flat or pill style. A status bar at the bottom says how many items. No rounded corners, no drop shadows, no gradients, no dark theme, no hero headline. Motion: none. Density: compact, like a utility, not a website.",
  },
  {
    id: "phosphor-desk",
    name: "Phosphor Desk",
    uses: ["docs", "dashboard"],
    references: [
      { name: "Terminal", url: "https://support.apple.com/guide/terminal/welcome/mac", note: "One column of monospace. A prompt, then the answer. No panels." },
      { name: "GitHub Actions", url: "https://github.com/features/actions", note: "A job log is the same idea: tight lines, no cards." },
    ],
    traits: [
      { aspect: "Layout", text: "One column of log lines. No panels or cards." },
      { aspect: "Type", text: "Monospace only, with a blinking block cursor." },
      { aspect: "Color", text: "Amber on a near-black field." },
      { aspect: "Motion", text: "Only the cursor blinks. Nothing else moves." },
      { aspect: "Density", text: "Tight line-height, like a log." },
    ],
    avoid: "Photos, serif headlines, cards, pastel colors, and glow effects.",
    shortPrompt:
      "Match a Terminal log: amber on near-black, monospace only, a prompt, a few file names, a short note, and a blinking block cursor. No panels, no glow, no cards.",
    fullPrompt:
      "Design a documentation view that is only a terminal log. Background is near-black with a warm bias, not pure blue-black. Text is amber (#ffb000), monospace, one size. Show a prompt, an ls result with two or three filenames, a cat of a short note, and a final prompt with a block cursor that blinks. That blink is the only motion. No window chrome, no tabs, no cards, no syntax-color rainbow, no scanline overlay, no text glow, no green-and-purple gradients. Line-height is tight. The note should say to keep commands short and not decorate the log. This is a reading surface for a manual, not a hacker movie poster.",
  },
  {
    id: "deco-ticket",
    name: "Deco Ticket",
    uses: ["landing", "marketing"],
    references: [
      { name: "The Metropolitan Opera", url: "https://www.metopera.org", note: "An invitation sits in the center. Formal type. No startup chrome." },
    ],
    traits: [
      { aspect: "Layout", text: "One centered panel, symmetrical, with a double frame." },
      { aspect: "Type", text: "Display capitals with wide letter-spacing." },
      { aspect: "Color", text: "Deep green and dull gold. No white cards." },
      { aspect: "Motion", text: "None. It should feel engraved." },
      { aspect: "Density", text: "Ceremonial and sparse. One announcement." },
    ],
    avoid: "Casual lowercase UI, photos, asymmetry, and playful illustrations.",
    shortPrompt:
      "Match a Met Opera invitation: deep green field, dull gold type, one centered symmetrical panel with a double-line frame, display capitals, wide tracking, no photos, no casual buttons.",
    fullPrompt:
      "Design a landing invitation in an art deco ticket style. The field is a deep green. All type and rules are a dull gold, not bright yellow and not metallic gradient. One panel sits in the center, perfectly symmetrical. Give it a double frame: a border plus a second line offset outside it. Type is a high-contrast display face in capitals, with letter-spacing. Content is only: a place name, a large two-line time (Saturday at eight), and the words Admit one. No photographs, no illustrations of people, no casual lowercase buttons, no asymmetric collage, no animation, no drop shadow. Density is sparse and formal. It should feel printed and engraved, not like a nightlife flyer with glow.",
  },
  {
    id: "ledger-form",
    name: "Ledger Form",
    uses: ["form-heavy"],
    references: [
      { name: "USPS forms", url: "https://www.usps.com", note: "Numbered lines on paper. You fill a row. A clerk stamps it." },
    ],
    traits: [
      { aspect: "Layout", text: "Numbered rows on rules, like a paper form." },
      { aspect: "Type", text: "A serif for labels. Tabular monospace for answers." },
      { aspect: "Color", text: "Cream paper, black rules, one red stamp." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "Medium. Every field has a number and a line." },
    ],
    avoid: "Floating labels, card groups, icon buttons, and placeholder-only fields.",
    shortPrompt:
      "Match a paper post-office form: cream page, numbered rows, black rules, serif labels, monospace answers already filled in, and one red stamped word. No floating labels, no cards, no icons.",
    fullPrompt:
      "Design a short intake form that looks like a paper ledger, not a web form. Background is cream. Each field is a numbered row (1. Full name, 2. City, 3. Reason) with a black rule under it. Labels are a serif. The answers are filled in, in tabular monospace, aligned to the right or sitting on the line. A header gives the form name and a number such as No. 2041. In a corner, a red stamp says FILED, rotated a few degrees, with a plain border, not a rubber-stamp texture pack. No floating labels, no placeholder gray, no card around each field, no icons, no rounded submit pill, no multi-column wizard. Motion: none. The form is already filled, as if a clerk just stamped it.",
  },
  {
    id: "column-newsprint",
    name: "Column Newsprint",
    uses: ["reading", "docs"],
    references: [
      { name: "The Washington Post", url: "https://www.washingtonpost.com", note: "A heavy headline, then narrow columns of small type." },
      { name: "The Guardian", url: "https://www.theguardian.com", note: "Built for reading a story, not scanning tiles." },
    ],
    traits: [
      { aspect: "Layout", text: "A headline, then three narrow columns." },
      { aspect: "Type", text: "Small serif body. A heavy headline over a thick rule." },
      { aspect: "Color", text: "Newsprint and black. No brand color." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "High. Built for reading, not for scanning tiles." },
    ],
    avoid: "A giant empty hero, big rounded buttons, and one wide marketing column.",
    shortPrompt:
      "Match a Washington Post story set in print columns: gray newsprint, a heavy serif headline, a thick rule, then three narrow columns of small body text. No hero, no buttons, no cards.",
    fullPrompt:
      "Design a reading page in newspaper style. Background is slightly gray newsprint, not pure white and not cream-magazine. A heavy serif headline sits on a thick black rule. Under it, three narrow columns of small serif text with tight leading. The story is a local item: a harbor board delaying a vote. Each column is a few sentences, continuing the same story. No photos, no drop cap required, no buttons, no subscription modal, no brand accent color, no cards, no sticky share bar. Motion: none. Density is high. The page should feel like it was set in columns for print, then shown on screen without being redesigned as a blog.",
  },
  {
    id: "split-campaign",
    name: "Split Campaign",
    uses: ["marketing", "landing"],
    references: [
      { name: "Nike", url: "https://www.nike.com", note: "A campaign page often gives you one line and one action, not a feature list." },
    ],
    traits: [
      { aspect: "Layout", text: "The frame is cut in half. Color on one side, type on the other." },
      { aspect: "Type", text: "One ultra-bold condensed line, plus one button." },
      { aspect: "Color", text: "A flat red field against black type on white." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "Extremely sparse. One message only." },
    ],
    avoid: "Feature grids, icon rows, three equal cards, and extra navigation.",
    shortPrompt:
      "Match a Nike campaign page: split the screen, leave one half a flat red field, put one huge condensed line and a single black button on the white half. No nav, no features, no icons.",
    fullPrompt:
      "Design a campaign landing page that is only a vertical split. One half is a flat red field with no type, no pattern, and no image. The other half is white. On the white side, one line of ultra-bold condensed type, black, very large, set in two short words such as GO OUTSIDE. Below it, one rectangular black button with white text, sharp corners, reading Shop the drop. Nothing else: no logo row, no nav, no feature list, no testimonials, no second color, no gradient, no photo, no motion. The red side must stay empty so the split itself is the layout. Density is as low as a poster.",
  },
  {
    id: "ops-tape",
    name: "Ops Tape",
    uses: ["dashboard"],
    references: [
      { name: "Bloomberg Terminal", url: "https://www.bloomberg.com/professional/products/bloomberg-terminal/", note: "A dense tape of names and numbers. Not a grid of rounded cards." },
    ],
    traits: [
      { aspect: "Layout", text: "Full-width rows: label, status, number. No tiles." },
      { aspect: "Type", text: "Monospace. Labels are small. Numbers line up." },
      { aspect: "Color", text: "Black field, white text, amber only for the numbers." },
      { aspect: "Motion", text: "None. Status is a word, not a pulsing dot." },
      { aspect: "Density", text: "Very tight. Many rows, little padding." },
    ],
    avoid: "Rounded KPI cards, decorative charts, illustrations, and soft shadows.",
    shortPrompt:
      "Match a Bloomberg-style tape: black rows, monospace, three columns (name, status word, amber number), hairline rules, no cards, no charts, no pulsing dots.",
    fullPrompt:
      "Design an operations dashboard that looks like a tape of rows, not a grid of KPI cards. Background is near-black. Type is monospace and small. A header row names the columns: Line, State, Ms. Each data row is full width with a hairline divider and three columns: a line name, a status word such as OK or SLOW, and a right-aligned number in amber. White is for names and status. Amber is only for the numbers. No sparkline, no donut chart, no icon, no card radius, no shadow, no gradient, no pulsing green dot. Motion: none. Pack enough rows that the panel feels dense, like a board you scan, not a report you present. Include one slow line so the status words are not all the same.",
  },
  {
    id: "field-manual",
    name: "Field Manual",
    uses: ["docs", "reading"],
    references: [
      { name: "iFixit", url: "https://www.ifixit.com", note: "A contents list, one numbered step, and a link to a figure." },
    ],
    traits: [
      { aspect: "Layout", text: "A narrow contents rail and one numbered section." },
      { aspect: "Type", text: "A plain sans for the steps. A serif for the section title." },
      { aspect: "Color", text: "White page, black text, blue only for links." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "Medium. Short steps, not a marketing page." },
    ],
    avoid: "Hero banners, card grids, decorative icons, and a dark code theme.",
    shortPrompt:
      "Match an iFixit guide: white page, a narrow contents list, one numbered step, a serif section title, plain sans instructions, and blue only on links. No hero, no cards, no icons.",
    fullPrompt:
      "Design a documentation page like an iFixit guide. White background. A narrow left rail lists three contents lines (1. Start, 2. Parts, 3. Fix), with the current one in heavier type. A hairline separates the rail from the section. The section title is a serif, numbered to match the rail (2. Parts). Body is a plain sans, short sentences, one inline link in blue and nothing else in color. Mention a figure by number instead of showing a decorative illustration. No hero, no search bar in this specimen, no cards, no icon bullets, no dark code block, no gradient header. Motion: none. It should feel like a page you follow with a screwdriver, not a product marketing doc.",
  },
  {
    id: "start-here",
    name: "Start Here",
    uses: ["form-heavy", "landing"],
    references: [
      { name: "GOV.UK", url: "https://www.gov.uk", note: "A start page is a heading, one sentence, and a green button." },
    ],
    traits: [
      { aspect: "Layout", text: "One task in a single column. A hint under the title, then the button." },
      { aspect: "Type", text: "Plain sans. The button label is a short verb." },
      { aspect: "Color", text: "White page, black text, one green button." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "Low. The page asks you to start, not to browse." },
    ],
    avoid: "Icon grids, a decorative header, and more than one button competing.",
    shortPrompt:
      "Match a GOV.UK start page: white background, black sans type, one heading, one short hint, and a single green button that says Start now. No icons, no hero image, no second button.",
    fullPrompt:
      "Design a service start page the way GOV.UK does. White background. Black text in a plain sans, left aligned, not centered. A large heading names the task, such as Apply for a parking permit. Under it, one hint sentence: Takes about 5 minutes. Then one green button, about #00703c, with white text that says Start now. The button is a rectangle with a small radius at most, not a pill and not a brand illustration. No header art, no icon row, no testimonials, no second call to action, no footer link farm in the specimen. Motion: none. The page should feel like a government form that respects your time.",
  },
  {
    id: "product-air",
    name: "Product Air",
    uses: ["marketing", "landing"],
    references: [
      { name: "Apple", url: "https://www.apple.com", note: "A product page is the name, one gray sentence, and a lot of white." },
    ],
    traits: [
      { aspect: "Layout", text: "Everything is centered. The product name is the page." },
      { aspect: "Type", text: "A light grotesque, very large, then one smaller gray line." },
      { aspect: "Color", text: "White, black, and gray. Almost no other color." },
      { aspect: "Motion", text: "None in this still. Do not add a fade or a float." },
      { aspect: "Density", text: "Extremely sparse." },
    ],
    avoid: "Feature grids, borders, dense navigation, and bright color fills.",
    shortPrompt:
      "Match an Apple product page: white, everything centered, a huge light product name, one gray sentence under it, and nothing else. No feature grid, no border, no bright color.",
    fullPrompt:
      "Design a product landing page in the manner of apple.com. The background is white. The product name is centered, very large, in a light-weight grotesque, black, tight but not crushed. One sentence under it is gray, about 21px, also centered. Leave most of the screen empty. Do not add a navigation bar, a feature grid, photos of people, a price table, icons, or a colored hero. Do not draw the Apple logo. Motion: none. Density: the name and the sentence should feel surrounded by air. Example name: Note. Example sentence: A quieter phone, with a brighter screen.",
  },
  {
    id: "big-box",
    name: "Big Box",
    uses: ["shop", "marketing"],
    references: [
      { name: "IKEA", url: "https://www.ikea.com", note: "Yellow, a heavy name, a big price, and a blue action." },
    ],
    traits: [
      { aspect: "Layout", text: "The price sits with the product name. The action is a full-width bar." },
      { aspect: "Type", text: "Heavy condensed sans. The price is as loud as the name." },
      { aspect: "Color", text: "Yellow field, black type, one blue bar." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "Medium. A name, a price, and a short fact." },
    ],
    avoid: "Thin luxury type, dark backgrounds, and a price set in tiny gray type.",
    shortPrompt:
      "Match an IKEA product block: yellow background, heavy black condensed type, the product name and a large price, one short fact, and a full-width blue bar. No thin serif, no dark mode, no lifestyle photo.",
    fullPrompt:
      "Design a product tile the way IKEA presents a cheap, useful object. Background is a flat yellow, about #ffdb00. Type is a heavy condensed sans, black. The name is one word, such as LAMP. The price is large, such as $12.99, not a quiet gray caption. One short line of facts under it, such as Cotton shade. Steel base. A full-width blue bar, about #0058a3, carries the action in white: Add to bag. Do not draw the IKEA logo. No lifestyle photography, no script type, no dark luxury treatment, no rounded card shadow. Motion: none.",
  },
  {
    id: "night-grid",
    name: "Night Grid",
    uses: ["social", "marketing"],
    references: [
      { name: "Spotify", url: "https://open.spotify.com", note: "A black page, a bold greeting, and a row of square covers." },
    ],
    traits: [
      { aspect: "Layout", text: "A title, then a horizontal row of squares." },
      { aspect: "Type", text: "A bold grotesque greeting. Small labels under each square." },
      { aspect: "Color", text: "Near-black field, white type, one green accent." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "Medium. A few covers, not a spreadsheet." },
    ],
    avoid: "White cards, serif headlines, and pastel backgrounds.",
    shortPrompt:
      "Match Spotify at night: near-black background, a bold white greeting, one green word, and a row of square covers with small labels under them. No white cards, no serif, no pastel page.",
    fullPrompt:
      "Design a home strip in the manner of Spotify’s dark library. Background is near-black, about #121212. A bold white grotesque says Good evening. One word in green, about #1ed760, can mark the section, such as Made for you. Under that, a row of four squares. Each square is a flat color, not a photo, with a short white label underneath in a smaller weight. Do not draw the Spotify logo or a wordmark. No white page, no serif, no card shadow, no rounded pastel tiles. Motion: none.",
  },
  {
    id: "orange-list",
    name: "Orange List",
    uses: ["reading", "social"],
    references: [
      { name: "Hacker News", url: "https://news.ycombinator.com", note: "A beige page, an orange bar, and a numbered list of small links." },
    ],
    traits: [
      { aspect: "Layout", text: "A thin bar, then a numbered list. Nothing else." },
      { aspect: "Type", text: "Small sans, about 13px. The title is the link." },
      { aspect: "Color", text: "Beige page, orange bar, black text." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "High. Many links, almost no padding." },
    ],
    avoid: "Cards, hero images, large type, and a custom display font.",
    shortPrompt:
      "Match Hacker News: a beige page, a thin orange bar, then a numbered list of small black links with a quieter points line under each. No cards, no images, no large type.",
    fullPrompt:
      "Design a link front page the way Hacker News does. Background is beige, about #f6f6ef. A thin orange bar, about #ff6600, sits at the top with a small label such as Front. Below it, a numbered list. Each item is a small sans title, about 13px, black, and under it a quieter line with points and a site name. Use Verdana or another default sans. Rows are tight. No cards, no thumbnails, no hero, no giant headline, no rounded buttons. Do not write the words Hacker News or Y Combinator. Motion: none. Show at least three stories so the density is obvious.",
  },
  {
    id: "grouped-settings",
    name: "Grouped Settings",
    uses: ["settings", "form-heavy"],
    references: [
      { name: "iPhone Settings", url: "https://support.apple.com/guide/iphone/use-the-settings-app-iph3c9943c7/ios", note: "Gray canvas, white inset groups, a label on the left and a value on the right." },
    ],
    traits: [
      { aspect: "Layout", text: "Inset groups of rows. A label, then a value or a chevron." },
      { aspect: "Type", text: "System sans. Section labels are small and gray." },
      { aspect: "Color", text: "Light gray canvas, white rows, blue for the value." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "Comfortable rows, about a finger tall. Not a dense table." },
    ],
    avoid: "Desktop window chrome, heavy borders, and a big marketing headline.",
    shortPrompt:
      "Match iPhone Settings: a light gray page, white rounded groups, rows with a label on the left and a blue value or chevron on the right, small gray section labels. No desktop chrome, no heavy borders.",
    fullPrompt:
      "Design a settings screen in the manner of the iOS Settings app. The canvas is a light gray, about #f2f2f7. A small gray section label sits above a white group with slightly rounded corners. Each row is one line: a black label on the left, and on the right either a blue value or a gray chevron. Hairline separators run between rows and stop short of the left edge. Type is a system sans, not a display face. No blue title bar from old Windows, no OK button, no hero, no icons required in this specimen. Do not draw the Apple logo. Motion: none. Include a title Settings and two rows such as Language and Region.",
  },
  {
    id: "parts-table",
    name: "Parts Table",
    uses: ["shop", "docs"],
    references: [
      { name: "McMaster-Carr", url: "https://www.mcmaster.com", note: "A yellow bar and a tight table of part numbers. The catalog is the page." },
    ],
    traits: [
      { aspect: "Layout", text: "A yellow header, then a table. Part number, name, price." },
      { aspect: "Type", text: "Small Arial. Part numbers line up. Prices line up on the right." },
      { aspect: "Color", text: "White page, black text, a yellow bar, blue part numbers." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "High. This is a catalog, not a lookbook." },
    ],
    avoid: "Lifestyle photos, giant heroes, and rounded product cards.",
    shortPrompt:
      "Match McMaster-Carr: a yellow header bar, then a tight Arial table of blue part numbers, names, and right-aligned prices on white. No lifestyle photo, no hero, no rounded product cards.",
    fullPrompt:
      "Design a catalog table the way McMaster-Carr does. White background. A flat yellow bar, about #fc0, holds the category name in black Arial, such as Socket head screws. Under it, a table with hairline rules. Columns: part number in blue, a short description in black, and a price aligned right. Type is small, about 13px, Arial. Rows are tight. No product photography, no lifestyle scene, no oversized headline, no card grid, no rounded shadows. Do not draw the McMaster logo. Motion: none. Show at least three parts so it reads as a catalog.",
  },
  {
    id: "plain-listings",
    name: "Plain Listings",
    uses: ["shop", "search"],
    references: [
      { name: "Craigslist", url: "https://www.craigslist.org", note: "Blue links on a white page. Almost no layout at all." },
    ],
    traits: [
      { aspect: "Layout", text: "A heading, then a stack of links. No cards." },
      { aspect: "Type", text: "Default sans. Links are blue and underlined." },
      { aspect: "Color", text: "White page, black text, standard link blue." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "Plain and fairly tight. The links are the design." },
    ],
    avoid: "Photos, hero banners, custom fonts, and colored cards.",
    shortPrompt:
      "Match Craigslist: a white page, a plain heading, and a stack of blue underlined links with a small gray place name beside each. No photos, no cards, no custom font, no hero.",
    fullPrompt:
      "Design a classifieds list the way Craigslist does. White background. Black default sans, close to Arial or Verdana. A plain heading says for sale. Under it, links in standard blue, underlined, each with a quieter parenthetical area such as (downtown). No thumbnails, no prices in badges, no map, no search pill, no card around each listing, no custom webfont. Do not write the Craigslist name or draw its logo. Motion: none. Show several listings so the page feels like a list of links and nothing more.",
  },
  {
    id: "one-field",
    name: "One Field",
    uses: ["search", "landing"],
    references: [
      { name: "Google", url: "https://www.google.com", note: "A white page, a colored word, one text field, and two plain buttons." },
    ],
    traits: [
      { aspect: "Layout", text: "Almost empty. The field sits in the middle." },
      { aspect: "Type", text: "A simple word in colored letters. The field and buttons are plain." },
      { aspect: "Color", text: "White page. Color only in the letters: blue, red, yellow, green." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "As low as a homepage can be." },
    ],
    avoid: "Results, a sidebar, illustrations, and a dashboard.",
    shortPrompt:
      "Match the Google homepage, without copying the logo: a white page, one centered word in blue, red, yellow, and green letters, one text field, and two plain gray buttons under it. No results, no sidebar.",
    fullPrompt:
      "Design a search homepage in the manner of Google’s empty front page. The page is white and almost blank. Centered near the middle: a short invented word, not the Google name, with each letter in a flat primary color (blue, red, yellow, blue, green, red). Under it, one wide text field with a light gray border and slightly rounded corners. Under the field, two small plain buttons with a light gray fill and a thin border, labeled Search and Lucky. Nothing else. No results, no doodle illustration, no footer wall, no apps grid. Do not draw the Google logo or wordmark. Motion: none.",
  },
  {
    id: "message-lane",
    name: "Message Lane",
    uses: ["social"],
    references: [
      { name: "iMessage", url: "https://www.apple.com/ios/messages/", note: "Gray bubbles on the left, blue bubbles on the right." },
      { name: "WhatsApp", url: "https://www.whatsapp.com", note: "A thread of short bubbles, not an email or a card feed." },
    ],
    traits: [
      { aspect: "Layout", text: "A stack of bubbles. Theirs on the left, yours on the right." },
      { aspect: "Type", text: "System sans, short lines, like someone actually typed them." },
      { aspect: "Color", text: "A light gray thread, gray bubbles, one blue bubble." },
      { aspect: "Motion", text: "None." },
      { aspect: "Density", text: "A handful of messages. Lots of the thread is empty." },
    ],
    avoid: "Email headers, avatar walls, and a feed of cards.",
    shortPrompt:
      "Match an iMessage thread: light gray background, gray rounded bubbles on the left, blue rounded bubbles on the right, short system-sans lines. No email header, no card feed, no avatars as the layout.",
    fullPrompt:
      "Design a conversation in the manner of iMessage. Background is a light gray, about #efeef3. Messages are short rounded bubbles in a system sans. Incoming messages are a slightly darker gray, aligned left. Outgoing messages are blue, about #0b84ff, with white text, aligned right. Leave space between groups. No subject line, no avatar column, no channel sidebar, no reaction bar, no card around the thread. Do not draw the Apple logo or the WhatsApp logo. Motion: none. Use a few real lines, such as a question on the left and a short answer on the right.",
  },
];

export const styles: StyleEntry[] = [...baseStyles, ...extraStyles];
