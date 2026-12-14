import { writeFileSync } from "node:fs";

const palettes = [
  ["#f4f4f1", "#111111", "#e10600"],
  ["#111111", "#f5f5f5", "#ff4d00"],
  ["#ffffff", "#0b0c0c", "#00703c"],
  ["#ffdb00", "#111111", "#0058a3"],
  ["#f6f0e2", "#1d1a16", "#a32020"],
  ["#0e3b32", "#c6a56a", "#c6a56a"],
  ["#f6f6ef", "#000000", "#ff6600"],
  ["#121212", "#ffffff", "#1ed760"],
  ["#f2f2f7", "#000000", "#007aff"],
  ["#100e08", "#ffb000", "#ffb000"],
  ["#0c0c0c", "#f2f2f2", "#ffb000"],
  ["#e4e0d6", "#161616", "#161616"],
  ["#f3ead7", "#231c14", "#231c14"],
  ["#0b1f3a", "#f4efe4", "#f2c14e"],
  ["#1a1a1a", "#ffffff", "#e23d28"],
  ["#fff8f0", "#3d2914", "#c2410c"],
  ["#e7f0ea", "#143028", "#0f6e56"],
  ["#f7f3ea", "#2a1818", "#8c2f39"],
  ["#101418", "#d7ffe4", "#7ddea0"],
  ["#efe8f5", "#241833", "#5b3a8c"],
  ["#f4efe6", "#1c1612", "#9c3418"],
  ["#ffffff", "#1d1d1f", "#6e6e73"],
  ["#2c1810", "#f3e6d0", "#e0a15a"],
  ["#e8eef6", "#10233f", "#1d4e89"],
];

const layoutNotes = {
  poster: ["A big word, a short line, and one mark.", "Grotesque, cropped tight.", "Sparse."],
  split: ["The frame is cut in half.", "One condensed line and one button.", "Extremely sparse."],
  center: ["Everything is centered.", "A large name and one gray-or-quiet line.", "Mostly empty."],
  ticket: ["One centered frame.", "Display capitals.", "Ceremonial and sparse."],
  form: ["A title, a hint, and one button.", "Plain sans. The button is a verb.", "Low. One task."],
  stack: ["A kicker, a title, and three short lines.", "Mixed sizes, one column.", "Medium."],
  rows: ["Full-width rows of three facts.", "Small monospace. Numbers line up.", "Tight."],
  window: ["A title bar, two fields, and a status line.", "Small system type.", "Compact."],
  log: ["One column of log lines.", "Monospace only.", "Tight, like a log."],
  board: ["Three columns of short tasks.", "Small labels, plain type.", "Medium."],
  stats: ["Three figures in a row.", "The number is larger than the label.", "Sparse."],
  table: ["A colored header and three tight rows.", "Small sans. Prices or codes line up.", "High."],
  manual: ["A contents rail and one section.", "Serif title, plain steps.", "Medium."],
  columns: ["A headline over three narrow columns.", "Small serif.", "High."],
  list: ["A heading and a stack of links.", "Default-size links.", "Plain and tight."],
  shop: ["Name, price, one fact, one bar.", "The price is as loud as the name.", "Medium."],
  receipt: ["A title and priced lines.", "Tabular amounts on the right.", "Medium."],
  quote: ["One large quote and a name.", "Serif, italic quote.", "Airy."],
  essay: ["A kicker, a headline, and a deck.", "Old-style serif.", "Airy."],
  letter: ["Who it is for, then a short letter.", "Serif, like paper mail.", "Medium."],
  chat: ["Bubbles on the left and the right.", "Short system lines.", "A handful of messages."],
  feed: ["A name, a post, and a meta line.", "Plain sans.", "One post, not a wall."],
  covers: ["A greeting and four squares.", "Bold name, small labels.", "Medium."],
  groups: ["A section label and setting rows.", "System sans. Value on the right.", "Comfortable rows."],
  search: ["A word, one field, two buttons.", "The word carries the only color.", "As low as a homepage."],
  profile: ["A name, a handle, and one line.", "The name is the largest type.", "Sparse."],
  ledger: ["Numbered rows on rules.", "Serif labels, monospace answers.", "Medium."],
};

const avoidNotes = {
  poster: "Rounded cards, icon rows, and a second button.",
  split: "Feature grids and extra navigation.",
  center: "Sidebars, borders, and a feature list.",
  ticket: "Casual lowercase chrome and photos.",
  form: "More than one competing button.",
  stack: "A hero image and a card grid.",
  rows: "Rounded KPI tiles and charts.",
  window: "Pill buttons and a dark marketing hero.",
  log: "Panels, glow, and serif headlines.",
  board: "One giant chart and decorative icons.",
  stats: "A dense table hiding the three numbers.",
  table: "Lifestyle photos and huge heroes.",
  manual: "A marketing banner above the steps.",
  columns: "A single wide marketing column.",
  list: "Thumbnails and colored cards.",
  shop: "A tiny gray price.",
  receipt: "A product photo instead of the lines.",
  quote: "A row of logos under the quote.",
  essay: "Cards, buttons, and a bright accent.",
  letter: "A web form chrome around the letter.",
  chat: "An email header and a card feed.",
  feed: "An endless card wall in this specimen.",
  covers: "White cards and a pastel page.",
  groups: "Desktop window chrome on every row.",
  search: "Results and a sidebar on this screen.",
  profile: "A photo grid before the name.",
  ledger: "Floating labels and icon buttons.",
};

const layouts = {
  landing: ["poster", "split", "center", "ticket", "form", "stack"],
  dashboard: ["rows", "window", "log", "board", "stats", "table"],
  "form-heavy": ["form", "ledger", "window", "stack", "groups"],
  marketing: ["poster", "split", "quote", "essay", "shop", "center"],
  docs: ["manual", "columns", "log", "table", "list"],
  shop: ["shop", "table", "list", "receipt", "split"],
  social: ["chat", "feed", "covers", "list", "profile"],
  reading: ["essay", "columns", "quote", "letter", "stack"],
  settings: ["groups", "window", "list", "stack", "form"],
  search: ["search", "list", "table", "log", "stack"],
};

const catalogs = {
  landing: [
    ["Field Day", "Nike", "https://www.nike.com", "One shout and one action, the way a campaign page opens."],
    ["Quiet Phone", "Apple", "https://www.apple.com", "The product name sits alone with a single sentence."],
    ["Permit Start", "GOV.UK", "https://www.gov.uk", "A task name, a time hint, and a start button."],
    ["Find Box", "Google", "https://www.google.com", "Almost nothing on the page except the search."],
    ["Night Admit", "The Metropolitan Opera", "https://www.metopera.org", "An invitation centered like a ticket."],
    ["Raw Open", "Balenciaga", "https://www.balenciaga.com", "Loud blocks and a hard edge."],
    ["Grid Show", "MoMA", "https://www.moma.org", "Type locked to a grid, with one red mark."],
    ["Stay Key", "Airbnb", "https://www.airbnb.com", "A place name and one reason to book."],
    ["Blank Note", "Notion", "https://www.notion.com", "A quiet title and a short promise."],
    ["Ship Line", "Linear", "https://linear.app", "A status word and a single next step."],
    ["Play Tonight", "Spotify", "https://open.spotify.com", "A greeting and a row of covers."],
    ["Shelf Drop", "IKEA", "https://www.ikea.com", "A product name and a price you can read across the room."],
    ["First Lesson", "Duolingo", "https://www.duolingo.com", "One skill and a start button."],
    ["Hello Channel", "Slack", "https://slack.com", "A workspace name and an invitation to join."],
    ["Keep File", "Dropbox", "https://www.dropbox.com", "A file name and a place to put it."],
    ["New Page", "Squarespace", "https://www.squarespace.com", "A site title and one line about who it is for."],
    ["Letter Launch", "Substack", "https://substack.com", "A publication name and a reason to subscribe."],
    ["Story Open", "Medium", "https://medium.com", "A headline that is the whole offer."],
    ["Launch List", "Product Hunt", "https://www.producthunt.com", "A product name and the day it shipped."],
    ["Back This", "Kickstarter", "https://www.kickstarter.com", "A project title and a pledge line."],
    ["Send Note", "Mailchimp", "https://mailchimp.com", "A subject line and a send button."],
    ["City Bed", "Booking.com", "https://www.booking.com", "A city and a date, nothing else yet."],
    ["Ride Now", "Uber", "https://www.uber.com", "A destination and a go button."],
    ["Watch Next", "Netflix", "https://www.netflix.com", "A title and a play line."],
  ],
  dashboard: [
    ["Night Tape", "Bloomberg Terminal", "https://www.bloomberg.com/professional/products/bloomberg-terminal/", "Names, states, and numbers in tight rows."],
    ["Build Log", "GitHub Actions", "https://github.com/features/actions", "A job log you can scan without panels."],
    ["Desk Window", "Windows", "https://www.microsoft.com/windows", "A small utility window with two fields."],
    ["Support Queue", "Zendesk", "https://www.zendesk.com", "Waiting tickets with an owner and an age."],
    ["Error Board", "Sentry", "https://sentry.io", "Three columns of fresh errors."],
    ["Uptime Strip", "Atlassian Statuspage", "https://www.atlassian.com/software/statuspage", "Services and a plain OK or down."],
    ["Ad Spend", "Google Ads", "https://ads.google.com", "Three spend numbers and nothing decorative."],
    ["Sales Rows", "Salesforce", "https://www.salesforce.com", "Deals, stage, and amount in a table."],
    ["Kitchen Tickets", "Toast", "https://pos.toasttab.com", "Orders waiting on a pass."],
    ["Delivery Slots", "DoorDash", "https://www.doordash.com", "Runs, status, and minutes out."],
    ["Class Roster", "Canvas", "https://www.instructure.com/canvas", "Names and whether they are here."],
    ["Warehouse Count", "Shopify", "https://www.shopify.com", "SKUs and how many are left."],
    ["Fleet List", "Uber", "https://www.uber.com", "Cars, state, and minutes away."],
    ["Lab Panel", "MyChart", "https://www.mychart.org", "Tests and whether they are back."],
    ["Trading Book", "Robinhood", "https://robinhood.com", "Symbols and a last price."],
    ["Server Rack", "Datadog", "https://www.datadoghq.com", "Hosts and a load number."],
    ["Calendar Day", "Google Calendar", "https://calendar.google.com", "Three blocks on one day."],
    ["Team Load", "Asana", "https://asana.com", "People and how many tasks they hold."],
    ["Board Three", "Trello", "https://trello.com", "To do, doing, and done."],
    ["Inbox Count", "Gmail", "https://mail.google.com", "Unread piles, not a marketing chart."],
    ["Transit Board", "MTA", "https://new.mta.info", "Lines and whether they are moving."],
    ["Payroll Run", "Gusto", "https://gusto.com", "A pay run and who is still missing."],
    ["Stock Low", "Square", "https://squareup.com", "Items under the count you set."],
    ["On Call", "PagerDuty", "https://www.pagerduty.com", "Who is up, and what is open."],
  ],
  "form-heavy": [
    ["Clinic Intake", "USPS", "https://www.usps.com", "Numbered lines a clerk can stamp."],
    ["Tax Line", "IRS", "https://www.irs.gov", "One line of a paper return, already filled."],
    ["Pay Step", "Stripe", "https://stripe.com", "A card step with one continue button."],
    ["RSVP Card", "Paperless Post", "https://www.paperlesspost.com", "A name and a yes or no."],
    ["Address Block", "USPS", "https://www.usps.com", "Street, city, and code on separate lines."],
    ["Pass Gate", "1Password", "https://1password.com", "A password field and nothing cute."],
    ["Ship Choice", "Amazon", "https://www.amazon.com", "Two speeds and a confirm."],
    ["Scale Five", "Typeform", "https://www.typeform.com", "One question and a short scale."],
    ["Waiver Sign", "DocuSign", "https://www.docusign.com", "A sentence and a place to sign."],
    ["Book Slot", "Calendly", "https://calendly.com", "A day and a time, then continue."],
    ["Give Amount", "GoFundMe", "https://www.gofundme.com", "Three amounts and a custom line."],
    ["Apply Long", "Common App", "https://www.commonapp.org", "A school question with a short answer."],
    ["Coupon Line", "Target", "https://www.target.com", "A code field and an apply button."],
    ["Contact Card", "Apple Contacts", "https://www.apple.com/ios/contacts/", "Name and number on a card."],
    ["Feedback Box", "Intercom", "https://www.intercom.com", "One question and a text box."],
    ["Edit Profile", "Instagram", "https://www.instagram.com", "Name, handle, and a save."],
    ["Two Questions", "GOV.UK", "https://www.gov.uk", "Two fields and a continue."],
    ["Ask File", "Dropbox", "https://www.dropbox.com", "A file name and an upload line."],
    ["Pick One", "Google Forms", "https://docs.google.com/forms", "A question and three choices."],
    ["Gift Note", "Etsy", "https://www.etsy.com", "A short note to include."],
    ["Return Why", "Amazon", "https://www.amazon.com", "A reason and a next button."],
    ["Seat Form", "Ticketmaster", "https://www.ticketmaster.com", "Section, row, and seat."],
    ["Cover Yes", "HealthCare.gov", "https://www.healthcare.gov", "A yes or no about coverage."],
    ["Sign Gate", "Google", "https://accounts.google.com", "Email, then next."],
  ],
  marketing: [
    ["Run Line", "Nike", "https://www.nike.com", "A campaign split with one verb."],
    ["Sunday Piece", "The New Yorker", "https://www.newyorker.com", "An essay opening, not a feature grid."],
    ["Poster Red", "MoMA", "https://www.moma.org", "Black type, one red bar."],
    ["Admit One", "The Metropolitan Opera", "https://www.metopera.org", "A formal invitation."],
    ["Show Blocks", "MSCHF", "https://mschf.com", "Touching color blocks and a shout."],
    ["Price Lamp", "IKEA", "https://www.ikea.com", "Name and price on a loud field."],
    ["Evening Covers", "Spotify", "https://open.spotify.com", "A dark greeting and four covers."],
    ["Air Name", "Apple", "https://www.apple.com", "Centered product type and one sentence."],
    ["Quote Wall", "The New York Times", "https://www.nytimes.com", "One pull quote from a story."],
    ["Founder Note", "Stripe", "https://stripe.com", "A short letter from the people who built it."],
    ["City Guide", "Airbnb", "https://www.airbnb.com", "A neighborhood and why you would stay."],
    ["Membership", "The Guardian", "https://www.theguardian.com", "A reason to support the work."],
    ["Drop Week", "Nike", "https://www.nike.com", "A product drop with a date."],
    ["Press Line", "The Verge", "https://www.theverge.com", "A headline that could run as a review."],
    ["Two Offers", "Spotify", "https://www.spotify.com/premium", "Free and paid, side by side, still sparse."],
    ["Benefit Stack", "Notion", "https://www.notion.com", "Three promises, no icon row."],
    ["Season Note", "Patagonia", "https://www.patagonia.com", "A season and what it is for."],
    ["Pledge Card", "Kickstarter", "https://www.kickstarter.com", "A reward and a price."],
    ["Subscribe Ask", "Substack", "https://substack.com", "A publication and a subscribe line."],
    ["Learn Pitch", "Duolingo", "https://www.duolingo.com", "A language and a daily promise."],
    ["Host Pitch", "Airbnb", "https://www.airbnb.com", "A home and what a guest gets."],
    ["Mail Pitch", "Mailchimp", "https://mailchimp.com", "A campaign idea in one paragraph."],
    ["Watch Pitch", "Netflix", "https://www.netflix.com", "A show and the reason to start."],
    ["Ride Pitch", "Uber", "https://www.uber.com", "A city and a ride in one line."],
  ],
  docs: [
    ["Fix Steps", "iFixit", "https://www.ifixit.com", "A contents rail and one numbered step."],
    ["Harbor Columns", "The Washington Post", "https://www.washingtonpost.com", "A headline and three columns."],
    ["Shell Note", "Apple Terminal", "https://support.apple.com/guide/terminal/welcome/mac", "Commands and their output."],
    ["Part Rows", "McMaster-Carr", "https://www.mcmaster.com", "A catalog table of parts."],
    ["Link Index", "MDN", "https://developer.mozilla.org", "A heading and a list of doc links."],
    ["API Line", "Stripe Docs", "https://docs.stripe.com", "An endpoint and what it returns."],
    ["Key List", "GitHub Docs", "https://docs.github.com", "Shortcuts, one per line."],
    ["Change Log", "Notion", "https://www.notion.com/releases", "What changed, in order."],
    ["Trouble Pair", "Apple Support", "https://support.apple.com", "A symptom and a fix."],
    ["Glossary", "Wikipedia", "https://www.wikipedia.org", "A term and a short definition."],
    ["Install", "npm", "https://docs.npmjs.com", "The command, then what you should see."],
    ["Error Code", "Sentry", "https://docs.sentry.io", "A code and the meaning."],
    ["Field Table", "Airtable", "https://support.airtable.com", "Field names and types."],
    ["Tutorial", "freeCodeCamp", "https://www.freecodecamp.org", "Step two of a lesson."],
    ["Release", "Firefox", "https://www.mozilla.org/firefox/", "A version and the notes."],
    ["Spec Clause", "W3C", "https://www.w3.org", "A numbered clause."],
    ["Command Index", "tldr", "https://tldr.sh", "A command and a one-line example."],
    ["Migrate", "React", "https://react.dev", "What to change when you upgrade."],
    ["FAQ Pair", "GOV.UK", "https://www.gov.uk", "A question and a direct answer."],
    ["Figure Note", "iFixit", "https://www.ifixit.com", "A figure number and what it shows."],
    ["Version Head", "Python docs", "https://docs.python.org", "Which version this page is for."],
    ["Sample Call", "GitHub API", "https://docs.github.com/en/rest", "A request and a short response."],
    ["Runbook", "PagerDuty", "https://response.pagerduty.com", "What to do when the alarm fires."],
    ["Review Thread", "GitHub", "https://github.com", "A comment on a change."],
  ],
  shop: [
    ["Lamp Price", "IKEA", "https://www.ikea.com", "A name, a price, and a bar."],
    ["Screw Table", "McMaster-Carr", "https://www.mcmaster.com", "Part numbers in a tight table."],
    ["For Sale", "Craigslist", "https://www.craigslist.org", "Blue links and a place name."],
    ["Cart Line", "Amazon", "https://www.amazon.com", "An item and a quantity."],
    ["Size Pick", "Nike", "https://www.nike.com", "A shoe and the sizes left."],
    ["Star Line", "Etsy", "https://www.etsy.com", "A maker, a title, and a price."],
    ["Bundle", "Apple", "https://www.apple.com", "Two things sold together."],
    ["Open Hours", "Yelp", "https://www.yelp.com", "When the shop is open today."],
    ["Sale Banner", "Target", "https://www.target.com", "A percent off and the end date."],
    ["Ingredients", "Whole Foods", "https://www.wholefoodsmarket.com", "What is in the jar."],
    ["Order State", "Amazon", "https://www.amazon.com", "Shipped, or not yet."],
    ["Gift Wrap", "Etsy", "https://www.etsy.com", "A gift note on the receipt."],
    ["Shelf Card", "Grocery stores", "https://www.kroger.com", "Unit price under the name."],
    ["Was Price", "eBay", "https://www.ebay.com", "The old price and the new one."],
    ["Pickup", "Target", "https://www.target.com", "A store and a time window."],
    ["Paper Receipt", "Square", "https://squareup.com", "Lines and a total."],
    ["Collection", "SSENSE", "https://www.ssense.com", "A season name and three pieces."],
    ["Sold Out", "Nike", "https://www.nike.com", "The item and the word sold out."],
    ["Swatch", "Farrow & Ball", "https://www.farrow-ball.com", "A color name and a code."],
    ["Ships By", "Etsy", "https://www.etsy.com", "When it leaves the shop."],
    ["Restock", "IKEA", "https://www.ikea.com", "The date it comes back."],
    ["Market Stall", "Etsy", "https://www.etsy.com", "A stall name and what they sell."],
    ["Compare", "Wirecutter", "https://www.nytimes.com/wirecutter/", "Two products and a price."],
    ["Promise", "Zappos", "https://www.zappos.com", "Shipping and the return window."],
  ],
  social: [
    ["Thread Lane", "iMessage", "https://www.apple.com/ios/messages/", "Short bubbles, left and right."],
    ["One Post", "Instagram", "https://www.instagram.com", "A name, a caption, and a time."],
    ["Cover Row", "Spotify", "https://open.spotify.com", "Four covers under a greeting."],
    ["Front Links", "Hacker News", "https://news.ycombinator.com", "A ranked list of links."],
    ["Handle", "X", "https://x.com", "A name, a handle, and one line."],
    ["Comment Stack", "Reddit", "https://www.reddit.com", "A post and two replies."],
    ["Follow Row", "Instagram", "https://www.instagram.com", "Names you might follow."],
    ["Reply", "iMessage", "https://www.apple.com/ios/messages/", "One question and one answer."],
    ["Event Yes", "Facebook", "https://www.facebook.com", "An event and a going line."],
    ["Group Room", "WhatsApp", "https://www.whatsapp.com", "A group name and the last lines."],
    ["Caption", "Instagram", "https://www.instagram.com", "A caption under an implied picture."],
    ["React Bar", "Slack", "https://slack.com", "A message and two reactions."],
    ["Mention", "Slack", "https://slack.com", "Someone was named in the line."],
    ["Live Title", "Twitch", "https://www.twitch.tv", "A stream title and who is live."],
    ["Playlist", "Spotify", "https://open.spotify.com", "A playlist name and three tracks."],
    ["Club List", "Discord", "https://discord.com", "Servers or clubs as a plain list."],
    ["Check In", "Foursquare", "https://foursquare.com", "A place and that you are there."],
    ["Two Poll", "X", "https://x.com", "A question and two choices."],
    ["Share Sheet", "iOS", "https://www.apple.com/ios/", "Where this can go."],
    ["Ping", "Slack", "https://slack.com", "A notification in one line."],
    ["Request", "Facebook", "https://www.facebook.com", "Someone wants to connect."],
    ["Topic", "Discord", "https://discord.com", "The channel and its topic."],
    ["Voice", "Discord", "https://discord.com", "Who is in the room."],
    ["Story Time", "Instagram", "https://www.instagram.com", "A story label and how long it lasts."],
  ],
  reading: [
    ["Essay Open", "The New Yorker", "https://www.newyorker.com", "A kicker, a headline, and a deck."],
    ["Three Columns", "The Washington Post", "https://www.washingtonpost.com", "News set in narrow columns."],
    ["Pull Line", "The New York Times", "https://www.nytimes.com", "A sentence pulled out of the story."],
    ["Paper Letter", "The Paris Review", "https://www.theparisreview.org", "A letter, not a comment box."],
    ["Chapter", "Apple Books", "https://www.apple.com/apple-books/", "A chapter number and a title."],
    ["Margin", "Hypothesis", "https://web.hypothes.is", "A note beside a sentence."],
    ["Foot", "Wikipedia", "https://www.wikipedia.org", "A footnote under the paragraph."],
    ["Poem", "Poetry Foundation", "https://www.poetryfoundation.org", "Short lines, lots of air."],
    ["Interview", "The New Yorker", "https://www.newyorker.com", "A question and an answer."],
    ["Byline", "The Guardian", "https://www.theguardian.com", "Who wrote it and from where."],
    ["Recipe", "NYT Cooking", "https://cooking.nytimes.com", "A title and the first steps."],
    ["Review", "Pitchfork", "https://pitchfork.com", "A work and a short judgment."],
    ["Serial", "Substack", "https://substack.com", "Part two of a running piece."],
    ["Caption", "The New Yorker", "https://www.newyorker.com", "A caption that is almost an essay."],
    ["Index", "A book index", "https://www.wikipedia.org", "A term and the pages."],
    ["End Note", "The Atlantic", "https://www.theatlantic.com", "The note after the piece."],
    ["Dialogue", "The Paris Review", "https://www.theparisreview.org", "Two speakers, no bubbles."],
    ["Abstract", "PubMed", "https://pubmed.ncbi.nlm.nih.gov", "A title and a four-line abstract."],
    ["Side Fact", "The Economist", "https://www.economist.com", "A fact beside the column."],
    ["Drop Cap", "The New Yorker", "https://www.newyorker.com", "A story that starts with a large letter."],
    ["Continued", "The Washington Post", "https://www.washingtonpost.com", "The jump line from another page."],
    ["Colophon", "A printed book", "https://www.theparisreview.org", "Who set the type."],
    ["Deck", "The Atlantic", "https://www.theatlantic.com", "The deck under a headline."],
    ["Kicker", "The Guardian", "https://www.theguardian.com", "A small label above the story."],
  ],
  settings: [
    ["Phone Settings", "iPhone Settings", "https://support.apple.com/guide/iphone/use-the-settings-app-iph3c9943c7/ios", "Grouped rows with a value on the right."],
    ["Old Dialog", "Windows", "https://www.microsoft.com/windows", "A settings window from a desktop."],
    ["Account", "Google Account", "https://myaccount.google.com", "Name, email, and a manage line."],
    ["Privacy", "Apple Privacy", "https://www.apple.com/privacy/", "What is shared, listed plainly."],
    ["Alerts", "iOS Notifications", "https://support.apple.com", "Which alerts are on."],
    ["Theme", "Slack", "https://slack.com", "Light or dark, as a choice."],
    ["Language", "iPhone Settings", "https://support.apple.com", "The language row."],
    ["Billing", "Stripe", "https://stripe.com", "The card on file."],
    ["Devices", "Google Account", "https://myaccount.google.com", "Phones signed in."],
    ["Password", "1Password", "https://1password.com", "Change the password."],
    ["Blocked", "X", "https://x.com", "People you have blocked."],
    ["Storage", "iPhone Settings", "https://support.apple.com", "How full the phone is."],
    ["Shortcuts", "VS Code", "https://code.visualstudio.com", "A command and its keys."],
    ["Connected", "Google Account", "https://myaccount.google.com", "Apps that have access."],
    ["Quiet Hours", "iOS Focus", "https://support.apple.com", "When alerts stay silent."],
    ["Backup", "iCloud", "https://www.apple.com/icloud/", "The last backup time."],
    ["Your Name", "Instagram", "https://www.instagram.com", "The name on the account."],
    ["Mail Pref", "Gmail", "https://mail.google.com", "What mail you want."],
    ["Two Factor", "Google Account", "https://myaccount.google.com", "The second step is on."],
    ["Sessions", "GitHub", "https://github.com/settings/sessions", "Where you are signed in."],
    ["Delete", "Instagram", "https://www.instagram.com", "The dangerous row, set apart."],
    ["Access", "iPhone Settings", "https://support.apple.com", "Text size and motion."],
    ["Default", "Android settings", "https://www.android.com", "The app that opens links."],
    ["Sign Out", "Netflix", "https://www.netflix.com", "This device, or all of them."],
  ],
  search: [
    ["Empty Find", "Google", "https://www.google.com", "A word, a field, and two buttons."],
    ["Blue Links", "Craigslist", "https://www.craigslist.org", "Results as a plain link list."],
    ["Part Find", "McMaster-Carr", "https://www.mcmaster.com", "A query that returns a parts table."],
    ["Command Log", "Raycast", "https://www.raycast.com", "A command you typed and the hits."],
    ["Recent", "Google", "https://www.google.com", "Searches you just ran."],
    ["People", "LinkedIn", "https://www.linkedin.com", "Names that match."],
    ["Files", "Finder", "https://support.apple.com/guide/mac-help/welcome/mac", "Files that match the words."],
    ["Map Query", "Google Maps", "https://maps.google.com", "A place query and three hits."],
    ["Help Find", "Apple Support", "https://support.apple.com", "Help articles for the words."],
    ["Code Find", "GitHub", "https://github.com/search", "Code hits for a symbol."],
    ["Product Find", "Amazon", "https://www.amazon.com", "Products for the words."],
    ["Define", "Merriam-Webster", "https://www.merriam-webster.com", "A word and a definition."],
    ["Address", "USPS", "https://www.usps.com", "A lookup for a street."],
    ["Ticker", "Yahoo Finance", "https://finance.yahoo.com", "A symbol and a name."],
    ["Recipe Find", "NYT Cooking", "https://cooking.nytimes.com", "Dishes for an ingredient."],
    ["Job Find", "LinkedIn", "https://www.linkedin.com/jobs", "Roles that match."],
    ["Image Words", "Google", "https://www.google.com", "A query meant for pictures, shown as text hits."],
    ["Filters", "Airbnb", "https://www.airbnb.com", "Price and dates as the query."],
    ["Saved", "Google", "https://www.google.com", "A search you kept."],
    ["None Found", "Google", "https://www.google.com", "The words, and that nothing matched."],
    ["Site Find", "Wikipedia", "https://www.wikipedia.org", "Search inside one site."],
    ["Palette", "Raycast", "https://www.raycast.com", "Commands matching what you typed."],
    ["Did You Mean", "Google", "https://www.google.com", "A spelling and a suggestion."],
    ["Docs Find", "MDN", "https://developer.mozilla.org", "Doc pages for a term."],
  ],
};

function slug(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function field(key, label, text, rows) {
  const line = { key, label, text };
  if (rows) line.rows = rows;
  return line;
}

function linesFor(layout, name, body, ref) {
  const kicker = name.split(" ")[0].toUpperCase();
  const short = name.includes(" ") ? name.replace(" ", "\n") : name;
  const rows = [1, 2, 3, 4, 5].map((n) => `${kicker}|OK|${n * 4}`);
  const table = [1, 2, 3].map((n) => `${kicker}${n}|Item ${n}|$${n * 6}`);
  switch (layout) {
    case "poster":
      return [field("kicker", "Kicker", kicker), field("title", "Title", short, 2), field("body", "Body", body, 2), field("link", "Link", "Open")];
    case "split":
      return [field("title", "Line", short, 2), field("button", "Button", "Open")];
    case "center":
      return [field("title", "Name", name), field("line", "Line", body, 2)];
    case "ticket":
      return [field("place", "Place", kicker), field("when", "When", short, 2), field("admit", "Ticket", "ADMIT ONE")];
    case "form":
      return [field("title", "Task", name), field("hint", "Hint", body, 2), field("button", "Button", "Continue")];
    case "stack":
      return [field("kicker", "Kicker", kicker), field("title", "Title", name), field("a", "Line 1", body, 2), field("b", "Line 2", `Seen on ${ref}.`), field("c", "Line 3", name)];
    case "rows":
      return [field("h1", "Column 1", "LINE"), field("h2", "Column 2", "STATE"), field("h3", "Column 3", "N"), ...rows.map((text, i) => field(`r${i + 1}`, `Row ${i + 1}`, text))];
    case "window":
      return [field("title", "Window", name), field("name", "Field 1", body.split(" ").slice(0, 3).join(" ")), field("desk", "Field 2", "Ready"), field("status", "Status", "3 items")];
    case "log":
      return [field("a", "Line 1", `$ open ${slug(name)}`), field("b", "Line 2", body, 2), field("c", "Line 3", "ok"), field("d", "Line 4", "done"), field("e", "Line 5", "$")];
    case "board":
      return [field("title", "Board", name), field("c1", "Column 1", `Now|${kicker}|Next`), field("c2", "Column 2", `Doing|${ref}|Wait`), field("c3", "Column 3", "Done|Sent|Filed")];
    case "stats":
      return [field("title", "Title", name), field("a", "Stat 1", "Open|12"), field("b", "Stat 2", "Late|3"), field("c", "Stat 3", "Done|40")];
    case "table":
      return [field("title", "Title", name), ...table.map((text, i) => field(`p${i + 1}`, `Row ${i + 1}`, text))];
    case "manual":
      return [field("a", "Contents 1", "1. Start"), field("b", "Contents 2", "2. Next"), field("c", "Contents 3", "3. Check"), field("title", "Section", "2. Next"), field("body", "Step", body, 2)];
    case "columns":
      return [field("title", "Headline", name), field("col1", "Column 1", body, 3), field("col2", "Column 2", "The second column keeps the same story going."), field("col3", "Column 3", "The third column ends the item.")];
    case "list":
      return [field("title", "Heading", name), field("a", "Link 1", body, 2), field("b", "Link 2", `${ref} notes`), field("c", "Link 3", `${name} guide`), field("d", "Link 4", "Related page")];
    case "shop":
      return [field("name", "Product", kicker), field("price", "Price", "$24"), field("fact", "Fact", body, 2), field("button", "Button", "Add")];
    case "receipt":
      return [field("title", "Receipt", name), field("a", "Line 1", `${kicker}|$12`), field("b", "Line 2", "Tax|$1"), field("c", "Line 3", "Bag|$0"), field("total", "Total", "Total|$13")];
    case "quote":
      return [field("quote", "Quote", body, 3), field("by", "Name", name)];
    case "essay":
      return [field("kicker", "Kicker", kicker), field("title", "Headline", name), field("deck", "Deck", body, 2)];
    case "letter":
      return [field("who", "To", "Dear reader"), field("title", "Subject", name), field("body", "Letter", body, 3)];
    case "chat":
      return [field("a", "Message 1", body, 2), field("b", "Message 2", "Yes."), field("c", "Message 3", "On my way.")];
    case "feed":
      return [field("name", "Name", name), field("body", "Post", body, 2), field("meta", "Meta", "2h")];
    case "covers":
      return [field("hello", "Greeting", name), field("section", "Section", kicker), field("a", "Cover 1", "One"), field("b", "Cover 2", "Two"), field("c", "Cover 3", "Three"), field("d", "Cover 4", "Four")];
    case "groups":
      return [field("title", "Title", name), field("group", "Group", "General"), field("row1", "Row 1", "Name"), field("val1", "Value 1", kicker), field("row2", "Row 2", "Status"), field("val2", "Value 2", "On")];
    case "search":
      return [field("word", "Word", kicker), field("hint", "Hint", body, 2), field("search", "Button 1", "Search"), field("lucky", "Button 2", "Lucky")];
    case "profile":
      return [field("name", "Name", name), field("handle", "Handle", `@${slug(name)}`), field("line", "Line", body, 2)];
    case "ledger":
      return [field("form", "Form", kicker), field("no", "Number", "NO. 19"), field("l1", "Label 1", "1. Name"), field("v1", "Value 1", name), field("l2", "Label 2", "2. Note"), field("v2", "Value 2", body.split(" ").slice(0, 3).join(" "))];
    default:
      throw new Error(`Unknown layout ${layout}`);
  }
}

const styles = [];
const seen = new Set();

for (const [use, items] of Object.entries(catalogs)) {
  if (items.length !== 24) throw new Error(`${use} has ${items.length}`);
  const cycle = layouts[use];
  items.forEach((item, index) => {
    if (index >= cycle.length) return;
    const [name, ref, url, body] = item;
    const layout = cycle[index];
    const [page, ink, accent] = palettes[index % palettes.length];
    const id = `${use}-${slug(name)}`;
    if (seen.has(id)) throw new Error(`Duplicate id ${id}`);
    seen.add(id);
    const [layoutText, typeText, density] = layoutNotes[layout];
    const lines = linesFor(layout, name, body, ref);
    styles.push({
      id,
      name,
      uses: [use],
      references: [{ name: ref, url, note: body }],
      traits: [
        { aspect: "Layout", text: layoutText },
        { aspect: "Type", text: typeText },
        { aspect: "Color", text: `Page ${page}, type ${ink}, accent ${accent}.` },
        { aspect: "Motion", text: "None." },
        { aspect: "Density", text: density },
      ],
      avoid: avoidNotes[layout],
      shortPrompt: `Match ${ref} for a ${use.replace("-", " ")} screen called ${name}. ${body} Use the ${layout} arrangement. Page ${page}, type ${ink}, accent ${accent}.`,
      fullPrompt: `Design a ${use.replace("-", " ")} example called ${name}, in the manner of ${ref} (${url}). ${body} Arrangement: ${layout}. ${layoutText} ${typeText} Colors: page ${page}, type ${ink}, accent ${accent} used once. Density: ${density} Do not add ${avoidNotes[layout].charAt(0).toLowerCase()}${avoidNotes[layout].slice(1)} The visible words should include “${name}” and this line: ${body}`,
      preview: { layout, page, ink, accent, lines },
    });
  });
}

const file = `import type { StyleEntry } from "./styles";

export const extraStyles: StyleEntry[] = ${JSON.stringify(styles, null, 2)};

export const extraById: Record<string, StyleEntry> = Object.fromEntries(
  extraStyles.map((style) => [style.id, style]),
);
`;

writeFileSync(new URL("../src/data/extra-styles.ts", import.meta.url), file);
console.log("wrote", styles.length);
