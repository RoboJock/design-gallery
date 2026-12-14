import type { StyleEntry } from "./styles";

export const extraStyles: StyleEntry[] = [
  {
    "id": "landing-field-day",
    "name": "Field Day",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Nike",
        "url": "https://www.nike.com",
        "note": "One shout and one action, the way a campaign page opens."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A big word, a short line, and one mark."
      },
      {
        "aspect": "Type",
        "text": "Grotesque, cropped tight."
      },
      {
        "aspect": "Color",
        "text": "Page #f4f4f1, type #111111, accent #e10600."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Sparse."
      }
    ],
    "avoid": "Rounded cards, icon rows, and a second button.",
    "shortPrompt": "Match Nike for a landing screen called Field Day. One shout and one action, the way a campaign page opens. Use the poster arrangement. Page #f4f4f1, type #111111, accent #e10600.",
    "fullPrompt": "Design a landing example called Field Day, in the manner of Nike (https://www.nike.com). One shout and one action, the way a campaign page opens. Arrangement: poster. A big word, a short line, and one mark. Grotesque, cropped tight. Colors: page #f4f4f1, type #111111, accent #e10600 used once. Density: Sparse. Do not add rounded cards, icon rows, and a second button. The visible words should include “Field Day” and this line: One shout and one action, the way a campaign page opens.",
    "preview": {
      "layout": "poster",
      "page": "#f4f4f1",
      "ink": "#111111",
      "accent": "#e10600",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "FIELD"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Field\nDay",
          "rows": 2
        },
        {
          "key": "body",
          "label": "Body",
          "text": "One shout and one action, the way a campaign page opens.",
          "rows": 2
        },
        {
          "key": "link",
          "label": "Link",
          "text": "Open"
        }
      ]
    }
  },
  {
    "id": "landing-quiet-phone",
    "name": "Quiet Phone",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Apple",
        "url": "https://www.apple.com",
        "note": "The product name sits alone with a single sentence."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "The frame is cut in half."
      },
      {
        "aspect": "Type",
        "text": "One condensed line and one button."
      },
      {
        "aspect": "Color",
        "text": "Page #111111, type #f5f5f5, accent #ff4d00."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Extremely sparse."
      }
    ],
    "avoid": "Feature grids and extra navigation.",
    "shortPrompt": "Match Apple for a landing screen called Quiet Phone. The product name sits alone with a single sentence. Use the split arrangement. Page #111111, type #f5f5f5, accent #ff4d00.",
    "fullPrompt": "Design a landing example called Quiet Phone, in the manner of Apple (https://www.apple.com). The product name sits alone with a single sentence. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #111111, type #f5f5f5, accent #ff4d00 used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Quiet Phone” and this line: The product name sits alone with a single sentence.",
    "preview": {
      "layout": "split",
      "page": "#111111",
      "ink": "#f5f5f5",
      "accent": "#ff4d00",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Quiet\nPhone",
          "rows": 2
        },
        {
          "key": "button",
          "label": "Button",
          "text": "Open"
        }
      ]
    }
  },
  {
    "id": "landing-permit-start",
    "name": "Permit Start",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "GOV.UK",
        "url": "https://www.gov.uk",
        "note": "A task name, a time hint, and a start button."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "Everything is centered."
      },
      {
        "aspect": "Type",
        "text": "A large name and one gray-or-quiet line."
      },
      {
        "aspect": "Color",
        "text": "Page #ffffff, type #0b0c0c, accent #00703c."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Mostly empty."
      }
    ],
    "avoid": "Sidebars, borders, and a feature list.",
    "shortPrompt": "Match GOV.UK for a landing screen called Permit Start. A task name, a time hint, and a start button. Use the center arrangement. Page #ffffff, type #0b0c0c, accent #00703c.",
    "fullPrompt": "Design a landing example called Permit Start, in the manner of GOV.UK (https://www.gov.uk). A task name, a time hint, and a start button. Arrangement: center. Everything is centered. A large name and one gray-or-quiet line. Colors: page #ffffff, type #0b0c0c, accent #00703c used once. Density: Mostly empty. Do not add sidebars, borders, and a feature list. The visible words should include “Permit Start” and this line: A task name, a time hint, and a start button.",
    "preview": {
      "layout": "center",
      "page": "#ffffff",
      "ink": "#0b0c0c",
      "accent": "#00703c",
      "lines": [
        {
          "key": "title",
          "label": "Name",
          "text": "Permit Start"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "A task name, a time hint, and a start button.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "landing-find-box",
    "name": "Find Box",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Google",
        "url": "https://www.google.com",
        "note": "Almost nothing on the page except the search."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "One centered frame."
      },
      {
        "aspect": "Type",
        "text": "Display capitals."
      },
      {
        "aspect": "Color",
        "text": "Page #ffdb00, type #111111, accent #0058a3."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Ceremonial and sparse."
      }
    ],
    "avoid": "Casual lowercase chrome and photos.",
    "shortPrompt": "Match Google for a landing screen called Find Box. Almost nothing on the page except the search. Use the ticket arrangement. Page #ffdb00, type #111111, accent #0058a3.",
    "fullPrompt": "Design a landing example called Find Box, in the manner of Google (https://www.google.com). Almost nothing on the page except the search. Arrangement: ticket. One centered frame. Display capitals. Colors: page #ffdb00, type #111111, accent #0058a3 used once. Density: Ceremonial and sparse. Do not add casual lowercase chrome and photos. The visible words should include “Find Box” and this line: Almost nothing on the page except the search.",
    "preview": {
      "layout": "ticket",
      "page": "#ffdb00",
      "ink": "#111111",
      "accent": "#0058a3",
      "lines": [
        {
          "key": "place",
          "label": "Place",
          "text": "FIND"
        },
        {
          "key": "when",
          "label": "When",
          "text": "Find\nBox",
          "rows": 2
        },
        {
          "key": "admit",
          "label": "Ticket",
          "text": "ADMIT ONE"
        }
      ]
    }
  },
  {
    "id": "landing-night-admit",
    "name": "Night Admit",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "The Metropolitan Opera",
        "url": "https://www.metopera.org",
        "note": "An invitation centered like a ticket."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A title, a hint, and one button."
      },
      {
        "aspect": "Type",
        "text": "Plain sans. The button is a verb."
      },
      {
        "aspect": "Color",
        "text": "Page #f6f0e2, type #1d1a16, accent #a32020."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Low. One task."
      }
    ],
    "avoid": "More than one competing button.",
    "shortPrompt": "Match The Metropolitan Opera for a landing screen called Night Admit. An invitation centered like a ticket. Use the form arrangement. Page #f6f0e2, type #1d1a16, accent #a32020.",
    "fullPrompt": "Design a landing example called Night Admit, in the manner of The Metropolitan Opera (https://www.metopera.org). An invitation centered like a ticket. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #f6f0e2, type #1d1a16, accent #a32020 used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Night Admit” and this line: An invitation centered like a ticket.",
    "preview": {
      "layout": "form",
      "page": "#f6f0e2",
      "ink": "#1d1a16",
      "accent": "#a32020",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Night Admit"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "An invitation centered like a ticket.",
          "rows": 2
        },
        {
          "key": "button",
          "label": "Button",
          "text": "Continue"
        }
      ]
    }
  },
  {
    "id": "landing-raw-open",
    "name": "Raw Open",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Balenciaga",
        "url": "https://www.balenciaga.com",
        "note": "Loud blocks and a hard edge."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A kicker, a title, and three short lines."
      },
      {
        "aspect": "Type",
        "text": "Mixed sizes, one column."
      },
      {
        "aspect": "Color",
        "text": "Page #0e3b32, type #c6a56a, accent #c6a56a."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "A hero image and a card grid.",
    "shortPrompt": "Match Balenciaga for a landing screen called Raw Open. Loud blocks and a hard edge. Use the stack arrangement. Page #0e3b32, type #c6a56a, accent #c6a56a.",
    "fullPrompt": "Design a landing example called Raw Open, in the manner of Balenciaga (https://www.balenciaga.com). Loud blocks and a hard edge. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #0e3b32, type #c6a56a, accent #c6a56a used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Raw Open” and this line: Loud blocks and a hard edge.",
    "preview": {
      "layout": "stack",
      "page": "#0e3b32",
      "ink": "#c6a56a",
      "accent": "#c6a56a",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "RAW"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Raw Open"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "Loud blocks and a hard edge.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Balenciaga."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Raw Open"
        }
      ]
    }
  },
  {
    "id": "dashboard-night-tape",
    "name": "Night Tape",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Bloomberg Terminal",
        "url": "https://www.bloomberg.com/professional/products/bloomberg-terminal/",
        "note": "Names, states, and numbers in tight rows."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "Full-width rows of three facts."
      },
      {
        "aspect": "Type",
        "text": "Small monospace. Numbers line up."
      },
      {
        "aspect": "Color",
        "text": "Page #f4f4f1, type #111111, accent #e10600."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Tight."
      }
    ],
    "avoid": "Rounded KPI tiles and charts.",
    "shortPrompt": "Match Bloomberg Terminal for a dashboard screen called Night Tape. Names, states, and numbers in tight rows. Use the rows arrangement. Page #f4f4f1, type #111111, accent #e10600.",
    "fullPrompt": "Design a dashboard example called Night Tape, in the manner of Bloomberg Terminal (https://www.bloomberg.com/professional/products/bloomberg-terminal/). Names, states, and numbers in tight rows. Arrangement: rows. Full-width rows of three facts. Small monospace. Numbers line up. Colors: page #f4f4f1, type #111111, accent #e10600 used once. Density: Tight. Do not add rounded KPI tiles and charts. The visible words should include “Night Tape” and this line: Names, states, and numbers in tight rows.",
    "preview": {
      "layout": "rows",
      "page": "#f4f4f1",
      "ink": "#111111",
      "accent": "#e10600",
      "lines": [
        {
          "key": "h1",
          "label": "Column 1",
          "text": "LINE"
        },
        {
          "key": "h2",
          "label": "Column 2",
          "text": "STATE"
        },
        {
          "key": "h3",
          "label": "Column 3",
          "text": "N"
        },
        {
          "key": "r1",
          "label": "Row 1",
          "text": "NIGHT|OK|4"
        },
        {
          "key": "r2",
          "label": "Row 2",
          "text": "NIGHT|OK|8"
        },
        {
          "key": "r3",
          "label": "Row 3",
          "text": "NIGHT|OK|12"
        },
        {
          "key": "r4",
          "label": "Row 4",
          "text": "NIGHT|OK|16"
        },
        {
          "key": "r5",
          "label": "Row 5",
          "text": "NIGHT|OK|20"
        }
      ]
    }
  },
  {
    "id": "dashboard-build-log",
    "name": "Build Log",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "GitHub Actions",
        "url": "https://github.com/features/actions",
        "note": "A job log you can scan without panels."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A title bar, two fields, and a status line."
      },
      {
        "aspect": "Type",
        "text": "Small system type."
      },
      {
        "aspect": "Color",
        "text": "Page #111111, type #f5f5f5, accent #ff4d00."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Compact."
      }
    ],
    "avoid": "Pill buttons and a dark marketing hero.",
    "shortPrompt": "Match GitHub Actions for a dashboard screen called Build Log. A job log you can scan without panels. Use the window arrangement. Page #111111, type #f5f5f5, accent #ff4d00.",
    "fullPrompt": "Design a dashboard example called Build Log, in the manner of GitHub Actions (https://github.com/features/actions). A job log you can scan without panels. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #111111, type #f5f5f5, accent #ff4d00 used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Build Log” and this line: A job log you can scan without panels.",
    "preview": {
      "layout": "window",
      "page": "#111111",
      "ink": "#f5f5f5",
      "accent": "#ff4d00",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Build Log"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "A job log"
        },
        {
          "key": "desk",
          "label": "Field 2",
          "text": "Ready"
        },
        {
          "key": "status",
          "label": "Status",
          "text": "3 items"
        }
      ]
    }
  },
  {
    "id": "dashboard-desk-window",
    "name": "Desk Window",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Windows",
        "url": "https://www.microsoft.com/windows",
        "note": "A small utility window with two fields."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "One column of log lines."
      },
      {
        "aspect": "Type",
        "text": "Monospace only."
      },
      {
        "aspect": "Color",
        "text": "Page #ffffff, type #0b0c0c, accent #00703c."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Tight, like a log."
      }
    ],
    "avoid": "Panels, glow, and serif headlines.",
    "shortPrompt": "Match Windows for a dashboard screen called Desk Window. A small utility window with two fields. Use the log arrangement. Page #ffffff, type #0b0c0c, accent #00703c.",
    "fullPrompt": "Design a dashboard example called Desk Window, in the manner of Windows (https://www.microsoft.com/windows). A small utility window with two fields. Arrangement: log. One column of log lines. Monospace only. Colors: page #ffffff, type #0b0c0c, accent #00703c used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Desk Window” and this line: A small utility window with two fields.",
    "preview": {
      "layout": "log",
      "page": "#ffffff",
      "ink": "#0b0c0c",
      "accent": "#00703c",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open desk-window"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "A small utility window with two fields.",
          "rows": 2
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "ok"
        },
        {
          "key": "d",
          "label": "Line 4",
          "text": "done"
        },
        {
          "key": "e",
          "label": "Line 5",
          "text": "$"
        }
      ]
    }
  },
  {
    "id": "dashboard-support-queue",
    "name": "Support Queue",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Zendesk",
        "url": "https://www.zendesk.com",
        "note": "Waiting tickets with an owner and an age."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "Three columns of short tasks."
      },
      {
        "aspect": "Type",
        "text": "Small labels, plain type."
      },
      {
        "aspect": "Color",
        "text": "Page #ffdb00, type #111111, accent #0058a3."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "One giant chart and decorative icons.",
    "shortPrompt": "Match Zendesk for a dashboard screen called Support Queue. Waiting tickets with an owner and an age. Use the board arrangement. Page #ffdb00, type #111111, accent #0058a3.",
    "fullPrompt": "Design a dashboard example called Support Queue, in the manner of Zendesk (https://www.zendesk.com). Waiting tickets with an owner and an age. Arrangement: board. Three columns of short tasks. Small labels, plain type. Colors: page #ffdb00, type #111111, accent #0058a3 used once. Density: Medium. Do not add one giant chart and decorative icons. The visible words should include “Support Queue” and this line: Waiting tickets with an owner and an age.",
    "preview": {
      "layout": "board",
      "page": "#ffdb00",
      "ink": "#111111",
      "accent": "#0058a3",
      "lines": [
        {
          "key": "title",
          "label": "Board",
          "text": "Support Queue"
        },
        {
          "key": "c1",
          "label": "Column 1",
          "text": "Now|SUPPORT|Next"
        },
        {
          "key": "c2",
          "label": "Column 2",
          "text": "Doing|Zendesk|Wait"
        },
        {
          "key": "c3",
          "label": "Column 3",
          "text": "Done|Sent|Filed"
        }
      ]
    }
  },
  {
    "id": "dashboard-error-board",
    "name": "Error Board",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Sentry",
        "url": "https://sentry.io",
        "note": "Three columns of fresh errors."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "Three figures in a row."
      },
      {
        "aspect": "Type",
        "text": "The number is larger than the label."
      },
      {
        "aspect": "Color",
        "text": "Page #f6f0e2, type #1d1a16, accent #a32020."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Sparse."
      }
    ],
    "avoid": "A dense table hiding the three numbers.",
    "shortPrompt": "Match Sentry for a dashboard screen called Error Board. Three columns of fresh errors. Use the stats arrangement. Page #f6f0e2, type #1d1a16, accent #a32020.",
    "fullPrompt": "Design a dashboard example called Error Board, in the manner of Sentry (https://sentry.io). Three columns of fresh errors. Arrangement: stats. Three figures in a row. The number is larger than the label. Colors: page #f6f0e2, type #1d1a16, accent #a32020 used once. Density: Sparse. Do not add a dense table hiding the three numbers. The visible words should include “Error Board” and this line: Three columns of fresh errors.",
    "preview": {
      "layout": "stats",
      "page": "#f6f0e2",
      "ink": "#1d1a16",
      "accent": "#a32020",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Error Board"
        },
        {
          "key": "a",
          "label": "Stat 1",
          "text": "Open|12"
        },
        {
          "key": "b",
          "label": "Stat 2",
          "text": "Late|3"
        },
        {
          "key": "c",
          "label": "Stat 3",
          "text": "Done|40"
        }
      ]
    }
  },
  {
    "id": "dashboard-uptime-strip",
    "name": "Uptime Strip",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Atlassian Statuspage",
        "url": "https://www.atlassian.com/software/statuspage",
        "note": "Services and a plain OK or down."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A colored header and three tight rows."
      },
      {
        "aspect": "Type",
        "text": "Small sans. Prices or codes line up."
      },
      {
        "aspect": "Color",
        "text": "Page #0e3b32, type #c6a56a, accent #c6a56a."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "High."
      }
    ],
    "avoid": "Lifestyle photos and huge heroes.",
    "shortPrompt": "Match Atlassian Statuspage for a dashboard screen called Uptime Strip. Services and a plain OK or down. Use the table arrangement. Page #0e3b32, type #c6a56a, accent #c6a56a.",
    "fullPrompt": "Design a dashboard example called Uptime Strip, in the manner of Atlassian Statuspage (https://www.atlassian.com/software/statuspage). Services and a plain OK or down. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #0e3b32, type #c6a56a, accent #c6a56a used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Uptime Strip” and this line: Services and a plain OK or down.",
    "preview": {
      "layout": "table",
      "page": "#0e3b32",
      "ink": "#c6a56a",
      "accent": "#c6a56a",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Uptime Strip"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "UPTIME1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "UPTIME2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "UPTIME3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "form-heavy-clinic-intake",
    "name": "Clinic Intake",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "USPS",
        "url": "https://www.usps.com",
        "note": "Numbered lines a clerk can stamp."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A title, a hint, and one button."
      },
      {
        "aspect": "Type",
        "text": "Plain sans. The button is a verb."
      },
      {
        "aspect": "Color",
        "text": "Page #f4f4f1, type #111111, accent #e10600."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Low. One task."
      }
    ],
    "avoid": "More than one competing button.",
    "shortPrompt": "Match USPS for a form heavy screen called Clinic Intake. Numbered lines a clerk can stamp. Use the form arrangement. Page #f4f4f1, type #111111, accent #e10600.",
    "fullPrompt": "Design a form heavy example called Clinic Intake, in the manner of USPS (https://www.usps.com). Numbered lines a clerk can stamp. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #f4f4f1, type #111111, accent #e10600 used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Clinic Intake” and this line: Numbered lines a clerk can stamp.",
    "preview": {
      "layout": "form",
      "page": "#f4f4f1",
      "ink": "#111111",
      "accent": "#e10600",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Clinic Intake"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "Numbered lines a clerk can stamp.",
          "rows": 2
        },
        {
          "key": "button",
          "label": "Button",
          "text": "Continue"
        }
      ]
    }
  },
  {
    "id": "form-heavy-tax-line",
    "name": "Tax Line",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "IRS",
        "url": "https://www.irs.gov",
        "note": "One line of a paper return, already filled."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "Numbered rows on rules."
      },
      {
        "aspect": "Type",
        "text": "Serif labels, monospace answers."
      },
      {
        "aspect": "Color",
        "text": "Page #111111, type #f5f5f5, accent #ff4d00."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "Floating labels and icon buttons.",
    "shortPrompt": "Match IRS for a form heavy screen called Tax Line. One line of a paper return, already filled. Use the ledger arrangement. Page #111111, type #f5f5f5, accent #ff4d00.",
    "fullPrompt": "Design a form heavy example called Tax Line, in the manner of IRS (https://www.irs.gov). One line of a paper return, already filled. Arrangement: ledger. Numbered rows on rules. Serif labels, monospace answers. Colors: page #111111, type #f5f5f5, accent #ff4d00 used once. Density: Medium. Do not add floating labels and icon buttons. The visible words should include “Tax Line” and this line: One line of a paper return, already filled.",
    "preview": {
      "layout": "ledger",
      "page": "#111111",
      "ink": "#f5f5f5",
      "accent": "#ff4d00",
      "lines": [
        {
          "key": "form",
          "label": "Form",
          "text": "TAX"
        },
        {
          "key": "no",
          "label": "Number",
          "text": "NO. 19"
        },
        {
          "key": "l1",
          "label": "Label 1",
          "text": "1. Name"
        },
        {
          "key": "v1",
          "label": "Value 1",
          "text": "Tax Line"
        },
        {
          "key": "l2",
          "label": "Label 2",
          "text": "2. Note"
        },
        {
          "key": "v2",
          "label": "Value 2",
          "text": "One line of"
        }
      ]
    }
  },
  {
    "id": "form-heavy-pay-step",
    "name": "Pay Step",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Stripe",
        "url": "https://stripe.com",
        "note": "A card step with one continue button."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A title bar, two fields, and a status line."
      },
      {
        "aspect": "Type",
        "text": "Small system type."
      },
      {
        "aspect": "Color",
        "text": "Page #ffffff, type #0b0c0c, accent #00703c."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Compact."
      }
    ],
    "avoid": "Pill buttons and a dark marketing hero.",
    "shortPrompt": "Match Stripe for a form heavy screen called Pay Step. A card step with one continue button. Use the window arrangement. Page #ffffff, type #0b0c0c, accent #00703c.",
    "fullPrompt": "Design a form heavy example called Pay Step, in the manner of Stripe (https://stripe.com). A card step with one continue button. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #ffffff, type #0b0c0c, accent #00703c used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Pay Step” and this line: A card step with one continue button.",
    "preview": {
      "layout": "window",
      "page": "#ffffff",
      "ink": "#0b0c0c",
      "accent": "#00703c",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Pay Step"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "A card step"
        },
        {
          "key": "desk",
          "label": "Field 2",
          "text": "Ready"
        },
        {
          "key": "status",
          "label": "Status",
          "text": "3 items"
        }
      ]
    }
  },
  {
    "id": "form-heavy-rsvp-card",
    "name": "RSVP Card",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Paperless Post",
        "url": "https://www.paperlesspost.com",
        "note": "A name and a yes or no."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A kicker, a title, and three short lines."
      },
      {
        "aspect": "Type",
        "text": "Mixed sizes, one column."
      },
      {
        "aspect": "Color",
        "text": "Page #ffdb00, type #111111, accent #0058a3."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "A hero image and a card grid.",
    "shortPrompt": "Match Paperless Post for a form heavy screen called RSVP Card. A name and a yes or no. Use the stack arrangement. Page #ffdb00, type #111111, accent #0058a3.",
    "fullPrompt": "Design a form heavy example called RSVP Card, in the manner of Paperless Post (https://www.paperlesspost.com). A name and a yes or no. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #ffdb00, type #111111, accent #0058a3 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “RSVP Card” and this line: A name and a yes or no.",
    "preview": {
      "layout": "stack",
      "page": "#ffdb00",
      "ink": "#111111",
      "accent": "#0058a3",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "RSVP"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "RSVP Card"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "A name and a yes or no.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Paperless Post."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "RSVP Card"
        }
      ]
    }
  },
  {
    "id": "form-heavy-address-block",
    "name": "Address Block",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "USPS",
        "url": "https://www.usps.com",
        "note": "Street, city, and code on separate lines."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A section label and setting rows."
      },
      {
        "aspect": "Type",
        "text": "System sans. Value on the right."
      },
      {
        "aspect": "Color",
        "text": "Page #f6f0e2, type #1d1a16, accent #a32020."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Comfortable rows."
      }
    ],
    "avoid": "Desktop window chrome on every row.",
    "shortPrompt": "Match USPS for a form heavy screen called Address Block. Street, city, and code on separate lines. Use the groups arrangement. Page #f6f0e2, type #1d1a16, accent #a32020.",
    "fullPrompt": "Design a form heavy example called Address Block, in the manner of USPS (https://www.usps.com). Street, city, and code on separate lines. Arrangement: groups. A section label and setting rows. System sans. Value on the right. Colors: page #f6f0e2, type #1d1a16, accent #a32020 used once. Density: Comfortable rows. Do not add desktop window chrome on every row. The visible words should include “Address Block” and this line: Street, city, and code on separate lines.",
    "preview": {
      "layout": "groups",
      "page": "#f6f0e2",
      "ink": "#1d1a16",
      "accent": "#a32020",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Address Block"
        },
        {
          "key": "group",
          "label": "Group",
          "text": "General"
        },
        {
          "key": "row1",
          "label": "Row 1",
          "text": "Name"
        },
        {
          "key": "val1",
          "label": "Value 1",
          "text": "ADDRESS"
        },
        {
          "key": "row2",
          "label": "Row 2",
          "text": "Status"
        },
        {
          "key": "val2",
          "label": "Value 2",
          "text": "On"
        }
      ]
    }
  },
  {
    "id": "marketing-run-line",
    "name": "Run Line",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Nike",
        "url": "https://www.nike.com",
        "note": "A campaign split with one verb."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A big word, a short line, and one mark."
      },
      {
        "aspect": "Type",
        "text": "Grotesque, cropped tight."
      },
      {
        "aspect": "Color",
        "text": "Page #f4f4f1, type #111111, accent #e10600."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Sparse."
      }
    ],
    "avoid": "Rounded cards, icon rows, and a second button.",
    "shortPrompt": "Match Nike for a marketing screen called Run Line. A campaign split with one verb. Use the poster arrangement. Page #f4f4f1, type #111111, accent #e10600.",
    "fullPrompt": "Design a marketing example called Run Line, in the manner of Nike (https://www.nike.com). A campaign split with one verb. Arrangement: poster. A big word, a short line, and one mark. Grotesque, cropped tight. Colors: page #f4f4f1, type #111111, accent #e10600 used once. Density: Sparse. Do not add rounded cards, icon rows, and a second button. The visible words should include “Run Line” and this line: A campaign split with one verb.",
    "preview": {
      "layout": "poster",
      "page": "#f4f4f1",
      "ink": "#111111",
      "accent": "#e10600",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "RUN"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Run\nLine",
          "rows": 2
        },
        {
          "key": "body",
          "label": "Body",
          "text": "A campaign split with one verb.",
          "rows": 2
        },
        {
          "key": "link",
          "label": "Link",
          "text": "Open"
        }
      ]
    }
  },
  {
    "id": "marketing-sunday-piece",
    "name": "Sunday Piece",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "The New Yorker",
        "url": "https://www.newyorker.com",
        "note": "An essay opening, not a feature grid."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "The frame is cut in half."
      },
      {
        "aspect": "Type",
        "text": "One condensed line and one button."
      },
      {
        "aspect": "Color",
        "text": "Page #111111, type #f5f5f5, accent #ff4d00."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Extremely sparse."
      }
    ],
    "avoid": "Feature grids and extra navigation.",
    "shortPrompt": "Match The New Yorker for a marketing screen called Sunday Piece. An essay opening, not a feature grid. Use the split arrangement. Page #111111, type #f5f5f5, accent #ff4d00.",
    "fullPrompt": "Design a marketing example called Sunday Piece, in the manner of The New Yorker (https://www.newyorker.com). An essay opening, not a feature grid. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #111111, type #f5f5f5, accent #ff4d00 used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Sunday Piece” and this line: An essay opening, not a feature grid.",
    "preview": {
      "layout": "split",
      "page": "#111111",
      "ink": "#f5f5f5",
      "accent": "#ff4d00",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Sunday\nPiece",
          "rows": 2
        },
        {
          "key": "button",
          "label": "Button",
          "text": "Open"
        }
      ]
    }
  },
  {
    "id": "marketing-poster-red",
    "name": "Poster Red",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "MoMA",
        "url": "https://www.moma.org",
        "note": "Black type, one red bar."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "One large quote and a name."
      },
      {
        "aspect": "Type",
        "text": "Serif, italic quote."
      },
      {
        "aspect": "Color",
        "text": "Page #ffffff, type #0b0c0c, accent #00703c."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Airy."
      }
    ],
    "avoid": "A row of logos under the quote.",
    "shortPrompt": "Match MoMA for a marketing screen called Poster Red. Black type, one red bar. Use the quote arrangement. Page #ffffff, type #0b0c0c, accent #00703c.",
    "fullPrompt": "Design a marketing example called Poster Red, in the manner of MoMA (https://www.moma.org). Black type, one red bar. Arrangement: quote. One large quote and a name. Serif, italic quote. Colors: page #ffffff, type #0b0c0c, accent #00703c used once. Density: Airy. Do not add a row of logos under the quote. The visible words should include “Poster Red” and this line: Black type, one red bar.",
    "preview": {
      "layout": "quote",
      "page": "#ffffff",
      "ink": "#0b0c0c",
      "accent": "#00703c",
      "lines": [
        {
          "key": "quote",
          "label": "Quote",
          "text": "Black type, one red bar.",
          "rows": 3
        },
        {
          "key": "by",
          "label": "Name",
          "text": "Poster Red"
        }
      ]
    }
  },
  {
    "id": "marketing-admit-one",
    "name": "Admit One",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "The Metropolitan Opera",
        "url": "https://www.metopera.org",
        "note": "A formal invitation."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A kicker, a headline, and a deck."
      },
      {
        "aspect": "Type",
        "text": "Old-style serif."
      },
      {
        "aspect": "Color",
        "text": "Page #ffdb00, type #111111, accent #0058a3."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Airy."
      }
    ],
    "avoid": "Cards, buttons, and a bright accent.",
    "shortPrompt": "Match The Metropolitan Opera for a marketing screen called Admit One. A formal invitation. Use the essay arrangement. Page #ffdb00, type #111111, accent #0058a3.",
    "fullPrompt": "Design a marketing example called Admit One, in the manner of The Metropolitan Opera (https://www.metopera.org). A formal invitation. Arrangement: essay. A kicker, a headline, and a deck. Old-style serif. Colors: page #ffdb00, type #111111, accent #0058a3 used once. Density: Airy. Do not add cards, buttons, and a bright accent. The visible words should include “Admit One” and this line: A formal invitation.",
    "preview": {
      "layout": "essay",
      "page": "#ffdb00",
      "ink": "#111111",
      "accent": "#0058a3",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "ADMIT"
        },
        {
          "key": "title",
          "label": "Headline",
          "text": "Admit One"
        },
        {
          "key": "deck",
          "label": "Deck",
          "text": "A formal invitation.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "marketing-show-blocks",
    "name": "Show Blocks",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "MSCHF",
        "url": "https://mschf.com",
        "note": "Touching color blocks and a shout."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "Name, price, one fact, one bar."
      },
      {
        "aspect": "Type",
        "text": "The price is as loud as the name."
      },
      {
        "aspect": "Color",
        "text": "Page #f6f0e2, type #1d1a16, accent #a32020."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "A tiny gray price.",
    "shortPrompt": "Match MSCHF for a marketing screen called Show Blocks. Touching color blocks and a shout. Use the shop arrangement. Page #f6f0e2, type #1d1a16, accent #a32020.",
    "fullPrompt": "Design a marketing example called Show Blocks, in the manner of MSCHF (https://mschf.com). Touching color blocks and a shout. Arrangement: shop. Name, price, one fact, one bar. The price is as loud as the name. Colors: page #f6f0e2, type #1d1a16, accent #a32020 used once. Density: Medium. Do not add a tiny gray price. The visible words should include “Show Blocks” and this line: Touching color blocks and a shout.",
    "preview": {
      "layout": "shop",
      "page": "#f6f0e2",
      "ink": "#1d1a16",
      "accent": "#a32020",
      "lines": [
        {
          "key": "name",
          "label": "Product",
          "text": "SHOW"
        },
        {
          "key": "price",
          "label": "Price",
          "text": "$24"
        },
        {
          "key": "fact",
          "label": "Fact",
          "text": "Touching color blocks and a shout.",
          "rows": 2
        },
        {
          "key": "button",
          "label": "Button",
          "text": "Add"
        }
      ]
    }
  },
  {
    "id": "marketing-price-lamp",
    "name": "Price Lamp",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "IKEA",
        "url": "https://www.ikea.com",
        "note": "Name and price on a loud field."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "Everything is centered."
      },
      {
        "aspect": "Type",
        "text": "A large name and one gray-or-quiet line."
      },
      {
        "aspect": "Color",
        "text": "Page #0e3b32, type #c6a56a, accent #c6a56a."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Mostly empty."
      }
    ],
    "avoid": "Sidebars, borders, and a feature list.",
    "shortPrompt": "Match IKEA for a marketing screen called Price Lamp. Name and price on a loud field. Use the center arrangement. Page #0e3b32, type #c6a56a, accent #c6a56a.",
    "fullPrompt": "Design a marketing example called Price Lamp, in the manner of IKEA (https://www.ikea.com). Name and price on a loud field. Arrangement: center. Everything is centered. A large name and one gray-or-quiet line. Colors: page #0e3b32, type #c6a56a, accent #c6a56a used once. Density: Mostly empty. Do not add sidebars, borders, and a feature list. The visible words should include “Price Lamp” and this line: Name and price on a loud field.",
    "preview": {
      "layout": "center",
      "page": "#0e3b32",
      "ink": "#c6a56a",
      "accent": "#c6a56a",
      "lines": [
        {
          "key": "title",
          "label": "Name",
          "text": "Price Lamp"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "Name and price on a loud field.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "docs-fix-steps",
    "name": "Fix Steps",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "iFixit",
        "url": "https://www.ifixit.com",
        "note": "A contents rail and one numbered step."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A contents rail and one section."
      },
      {
        "aspect": "Type",
        "text": "Serif title, plain steps."
      },
      {
        "aspect": "Color",
        "text": "Page #f4f4f1, type #111111, accent #e10600."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "A marketing banner above the steps.",
    "shortPrompt": "Match iFixit for a docs screen called Fix Steps. A contents rail and one numbered step. Use the manual arrangement. Page #f4f4f1, type #111111, accent #e10600.",
    "fullPrompt": "Design a docs example called Fix Steps, in the manner of iFixit (https://www.ifixit.com). A contents rail and one numbered step. Arrangement: manual. A contents rail and one section. Serif title, plain steps. Colors: page #f4f4f1, type #111111, accent #e10600 used once. Density: Medium. Do not add a marketing banner above the steps. The visible words should include “Fix Steps” and this line: A contents rail and one numbered step.",
    "preview": {
      "layout": "manual",
      "page": "#f4f4f1",
      "ink": "#111111",
      "accent": "#e10600",
      "lines": [
        {
          "key": "a",
          "label": "Contents 1",
          "text": "1. Start"
        },
        {
          "key": "b",
          "label": "Contents 2",
          "text": "2. Next"
        },
        {
          "key": "c",
          "label": "Contents 3",
          "text": "3. Check"
        },
        {
          "key": "title",
          "label": "Section",
          "text": "2. Next"
        },
        {
          "key": "body",
          "label": "Step",
          "text": "A contents rail and one numbered step.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "docs-harbor-columns",
    "name": "Harbor Columns",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "The Washington Post",
        "url": "https://www.washingtonpost.com",
        "note": "A headline and three columns."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A headline over three narrow columns."
      },
      {
        "aspect": "Type",
        "text": "Small serif."
      },
      {
        "aspect": "Color",
        "text": "Page #111111, type #f5f5f5, accent #ff4d00."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "High."
      }
    ],
    "avoid": "A single wide marketing column.",
    "shortPrompt": "Match The Washington Post for a docs screen called Harbor Columns. A headline and three columns. Use the columns arrangement. Page #111111, type #f5f5f5, accent #ff4d00.",
    "fullPrompt": "Design a docs example called Harbor Columns, in the manner of The Washington Post (https://www.washingtonpost.com). A headline and three columns. Arrangement: columns. A headline over three narrow columns. Small serif. Colors: page #111111, type #f5f5f5, accent #ff4d00 used once. Density: High. Do not add a single wide marketing column. The visible words should include “Harbor Columns” and this line: A headline and three columns.",
    "preview": {
      "layout": "columns",
      "page": "#111111",
      "ink": "#f5f5f5",
      "accent": "#ff4d00",
      "lines": [
        {
          "key": "title",
          "label": "Headline",
          "text": "Harbor Columns"
        },
        {
          "key": "col1",
          "label": "Column 1",
          "text": "A headline and three columns.",
          "rows": 3
        },
        {
          "key": "col2",
          "label": "Column 2",
          "text": "The second column keeps the same story going."
        },
        {
          "key": "col3",
          "label": "Column 3",
          "text": "The third column ends the item."
        }
      ]
    }
  },
  {
    "id": "docs-shell-note",
    "name": "Shell Note",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "Apple Terminal",
        "url": "https://support.apple.com/guide/terminal/welcome/mac",
        "note": "Commands and their output."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "One column of log lines."
      },
      {
        "aspect": "Type",
        "text": "Monospace only."
      },
      {
        "aspect": "Color",
        "text": "Page #ffffff, type #0b0c0c, accent #00703c."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Tight, like a log."
      }
    ],
    "avoid": "Panels, glow, and serif headlines.",
    "shortPrompt": "Match Apple Terminal for a docs screen called Shell Note. Commands and their output. Use the log arrangement. Page #ffffff, type #0b0c0c, accent #00703c.",
    "fullPrompt": "Design a docs example called Shell Note, in the manner of Apple Terminal (https://support.apple.com/guide/terminal/welcome/mac). Commands and their output. Arrangement: log. One column of log lines. Monospace only. Colors: page #ffffff, type #0b0c0c, accent #00703c used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Shell Note” and this line: Commands and their output.",
    "preview": {
      "layout": "log",
      "page": "#ffffff",
      "ink": "#0b0c0c",
      "accent": "#00703c",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open shell-note"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Commands and their output.",
          "rows": 2
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "ok"
        },
        {
          "key": "d",
          "label": "Line 4",
          "text": "done"
        },
        {
          "key": "e",
          "label": "Line 5",
          "text": "$"
        }
      ]
    }
  },
  {
    "id": "docs-part-rows",
    "name": "Part Rows",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "McMaster-Carr",
        "url": "https://www.mcmaster.com",
        "note": "A catalog table of parts."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A colored header and three tight rows."
      },
      {
        "aspect": "Type",
        "text": "Small sans. Prices or codes line up."
      },
      {
        "aspect": "Color",
        "text": "Page #ffdb00, type #111111, accent #0058a3."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "High."
      }
    ],
    "avoid": "Lifestyle photos and huge heroes.",
    "shortPrompt": "Match McMaster-Carr for a docs screen called Part Rows. A catalog table of parts. Use the table arrangement. Page #ffdb00, type #111111, accent #0058a3.",
    "fullPrompt": "Design a docs example called Part Rows, in the manner of McMaster-Carr (https://www.mcmaster.com). A catalog table of parts. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #ffdb00, type #111111, accent #0058a3 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Part Rows” and this line: A catalog table of parts.",
    "preview": {
      "layout": "table",
      "page": "#ffdb00",
      "ink": "#111111",
      "accent": "#0058a3",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Part Rows"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "PART1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "PART2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "PART3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "docs-link-index",
    "name": "Link Index",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "MDN",
        "url": "https://developer.mozilla.org",
        "note": "A heading and a list of doc links."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A heading and a stack of links."
      },
      {
        "aspect": "Type",
        "text": "Default-size links."
      },
      {
        "aspect": "Color",
        "text": "Page #f6f0e2, type #1d1a16, accent #a32020."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Plain and tight."
      }
    ],
    "avoid": "Thumbnails and colored cards.",
    "shortPrompt": "Match MDN for a docs screen called Link Index. A heading and a list of doc links. Use the list arrangement. Page #f6f0e2, type #1d1a16, accent #a32020.",
    "fullPrompt": "Design a docs example called Link Index, in the manner of MDN (https://developer.mozilla.org). A heading and a list of doc links. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #f6f0e2, type #1d1a16, accent #a32020 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Link Index” and this line: A heading and a list of doc links.",
    "preview": {
      "layout": "list",
      "page": "#f6f0e2",
      "ink": "#1d1a16",
      "accent": "#a32020",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Link Index"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "A heading and a list of doc links.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "MDN notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Link Index guide"
        },
        {
          "key": "d",
          "label": "Link 4",
          "text": "Related page"
        }
      ]
    }
  },
  {
    "id": "shop-lamp-price",
    "name": "Lamp Price",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "IKEA",
        "url": "https://www.ikea.com",
        "note": "A name, a price, and a bar."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "Name, price, one fact, one bar."
      },
      {
        "aspect": "Type",
        "text": "The price is as loud as the name."
      },
      {
        "aspect": "Color",
        "text": "Page #f4f4f1, type #111111, accent #e10600."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "A tiny gray price.",
    "shortPrompt": "Match IKEA for a shop screen called Lamp Price. A name, a price, and a bar. Use the shop arrangement. Page #f4f4f1, type #111111, accent #e10600.",
    "fullPrompt": "Design a shop example called Lamp Price, in the manner of IKEA (https://www.ikea.com). A name, a price, and a bar. Arrangement: shop. Name, price, one fact, one bar. The price is as loud as the name. Colors: page #f4f4f1, type #111111, accent #e10600 used once. Density: Medium. Do not add a tiny gray price. The visible words should include “Lamp Price” and this line: A name, a price, and a bar.",
    "preview": {
      "layout": "shop",
      "page": "#f4f4f1",
      "ink": "#111111",
      "accent": "#e10600",
      "lines": [
        {
          "key": "name",
          "label": "Product",
          "text": "LAMP"
        },
        {
          "key": "price",
          "label": "Price",
          "text": "$24"
        },
        {
          "key": "fact",
          "label": "Fact",
          "text": "A name, a price, and a bar.",
          "rows": 2
        },
        {
          "key": "button",
          "label": "Button",
          "text": "Add"
        }
      ]
    }
  },
  {
    "id": "shop-screw-table",
    "name": "Screw Table",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "McMaster-Carr",
        "url": "https://www.mcmaster.com",
        "note": "Part numbers in a tight table."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A colored header and three tight rows."
      },
      {
        "aspect": "Type",
        "text": "Small sans. Prices or codes line up."
      },
      {
        "aspect": "Color",
        "text": "Page #111111, type #f5f5f5, accent #ff4d00."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "High."
      }
    ],
    "avoid": "Lifestyle photos and huge heroes.",
    "shortPrompt": "Match McMaster-Carr for a shop screen called Screw Table. Part numbers in a tight table. Use the table arrangement. Page #111111, type #f5f5f5, accent #ff4d00.",
    "fullPrompt": "Design a shop example called Screw Table, in the manner of McMaster-Carr (https://www.mcmaster.com). Part numbers in a tight table. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #111111, type #f5f5f5, accent #ff4d00 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Screw Table” and this line: Part numbers in a tight table.",
    "preview": {
      "layout": "table",
      "page": "#111111",
      "ink": "#f5f5f5",
      "accent": "#ff4d00",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Screw Table"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "SCREW1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "SCREW2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "SCREW3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "shop-for-sale",
    "name": "For Sale",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Craigslist",
        "url": "https://www.craigslist.org",
        "note": "Blue links and a place name."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A heading and a stack of links."
      },
      {
        "aspect": "Type",
        "text": "Default-size links."
      },
      {
        "aspect": "Color",
        "text": "Page #ffffff, type #0b0c0c, accent #00703c."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Plain and tight."
      }
    ],
    "avoid": "Thumbnails and colored cards.",
    "shortPrompt": "Match Craigslist for a shop screen called For Sale. Blue links and a place name. Use the list arrangement. Page #ffffff, type #0b0c0c, accent #00703c.",
    "fullPrompt": "Design a shop example called For Sale, in the manner of Craigslist (https://www.craigslist.org). Blue links and a place name. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #ffffff, type #0b0c0c, accent #00703c used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “For Sale” and this line: Blue links and a place name.",
    "preview": {
      "layout": "list",
      "page": "#ffffff",
      "ink": "#0b0c0c",
      "accent": "#00703c",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "For Sale"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "Blue links and a place name.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Craigslist notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "For Sale guide"
        },
        {
          "key": "d",
          "label": "Link 4",
          "text": "Related page"
        }
      ]
    }
  },
  {
    "id": "shop-cart-line",
    "name": "Cart Line",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Amazon",
        "url": "https://www.amazon.com",
        "note": "An item and a quantity."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A title and priced lines."
      },
      {
        "aspect": "Type",
        "text": "Tabular amounts on the right."
      },
      {
        "aspect": "Color",
        "text": "Page #ffdb00, type #111111, accent #0058a3."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "A product photo instead of the lines.",
    "shortPrompt": "Match Amazon for a shop screen called Cart Line. An item and a quantity. Use the receipt arrangement. Page #ffdb00, type #111111, accent #0058a3.",
    "fullPrompt": "Design a shop example called Cart Line, in the manner of Amazon (https://www.amazon.com). An item and a quantity. Arrangement: receipt. A title and priced lines. Tabular amounts on the right. Colors: page #ffdb00, type #111111, accent #0058a3 used once. Density: Medium. Do not add a product photo instead of the lines. The visible words should include “Cart Line” and this line: An item and a quantity.",
    "preview": {
      "layout": "receipt",
      "page": "#ffdb00",
      "ink": "#111111",
      "accent": "#0058a3",
      "lines": [
        {
          "key": "title",
          "label": "Receipt",
          "text": "Cart Line"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "CART|$12"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Tax|$1"
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Bag|$0"
        },
        {
          "key": "total",
          "label": "Total",
          "text": "Total|$13"
        }
      ]
    }
  },
  {
    "id": "shop-size-pick",
    "name": "Size Pick",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Nike",
        "url": "https://www.nike.com",
        "note": "A shoe and the sizes left."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "The frame is cut in half."
      },
      {
        "aspect": "Type",
        "text": "One condensed line and one button."
      },
      {
        "aspect": "Color",
        "text": "Page #f6f0e2, type #1d1a16, accent #a32020."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Extremely sparse."
      }
    ],
    "avoid": "Feature grids and extra navigation.",
    "shortPrompt": "Match Nike for a shop screen called Size Pick. A shoe and the sizes left. Use the split arrangement. Page #f6f0e2, type #1d1a16, accent #a32020.",
    "fullPrompt": "Design a shop example called Size Pick, in the manner of Nike (https://www.nike.com). A shoe and the sizes left. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #f6f0e2, type #1d1a16, accent #a32020 used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Size Pick” and this line: A shoe and the sizes left.",
    "preview": {
      "layout": "split",
      "page": "#f6f0e2",
      "ink": "#1d1a16",
      "accent": "#a32020",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Size\nPick",
          "rows": 2
        },
        {
          "key": "button",
          "label": "Button",
          "text": "Open"
        }
      ]
    }
  },
  {
    "id": "social-thread-lane",
    "name": "Thread Lane",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "iMessage",
        "url": "https://www.apple.com/ios/messages/",
        "note": "Short bubbles, left and right."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "Bubbles on the left and the right."
      },
      {
        "aspect": "Type",
        "text": "Short system lines."
      },
      {
        "aspect": "Color",
        "text": "Page #f4f4f1, type #111111, accent #e10600."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "A handful of messages."
      }
    ],
    "avoid": "An email header and a card feed.",
    "shortPrompt": "Match iMessage for a social screen called Thread Lane. Short bubbles, left and right. Use the chat arrangement. Page #f4f4f1, type #111111, accent #e10600.",
    "fullPrompt": "Design a social example called Thread Lane, in the manner of iMessage (https://www.apple.com/ios/messages/). Short bubbles, left and right. Arrangement: chat. Bubbles on the left and the right. Short system lines. Colors: page #f4f4f1, type #111111, accent #e10600 used once. Density: A handful of messages. Do not add an email header and a card feed. The visible words should include “Thread Lane” and this line: Short bubbles, left and right.",
    "preview": {
      "layout": "chat",
      "page": "#f4f4f1",
      "ink": "#111111",
      "accent": "#e10600",
      "lines": [
        {
          "key": "a",
          "label": "Message 1",
          "text": "Short bubbles, left and right.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Message 2",
          "text": "Yes."
        },
        {
          "key": "c",
          "label": "Message 3",
          "text": "On my way."
        }
      ]
    }
  },
  {
    "id": "social-one-post",
    "name": "One Post",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Instagram",
        "url": "https://www.instagram.com",
        "note": "A name, a caption, and a time."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A name, a post, and a meta line."
      },
      {
        "aspect": "Type",
        "text": "Plain sans."
      },
      {
        "aspect": "Color",
        "text": "Page #111111, type #f5f5f5, accent #ff4d00."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "One post, not a wall."
      }
    ],
    "avoid": "An endless card wall in this specimen.",
    "shortPrompt": "Match Instagram for a social screen called One Post. A name, a caption, and a time. Use the feed arrangement. Page #111111, type #f5f5f5, accent #ff4d00.",
    "fullPrompt": "Design a social example called One Post, in the manner of Instagram (https://www.instagram.com). A name, a caption, and a time. Arrangement: feed. A name, a post, and a meta line. Plain sans. Colors: page #111111, type #f5f5f5, accent #ff4d00 used once. Density: One post, not a wall. Do not add an endless card wall in this specimen. The visible words should include “One Post” and this line: A name, a caption, and a time.",
    "preview": {
      "layout": "feed",
      "page": "#111111",
      "ink": "#f5f5f5",
      "accent": "#ff4d00",
      "lines": [
        {
          "key": "name",
          "label": "Name",
          "text": "One Post"
        },
        {
          "key": "body",
          "label": "Post",
          "text": "A name, a caption, and a time.",
          "rows": 2
        },
        {
          "key": "meta",
          "label": "Meta",
          "text": "2h"
        }
      ]
    }
  },
  {
    "id": "social-cover-row",
    "name": "Cover Row",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Spotify",
        "url": "https://open.spotify.com",
        "note": "Four covers under a greeting."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A greeting and four squares."
      },
      {
        "aspect": "Type",
        "text": "Bold name, small labels."
      },
      {
        "aspect": "Color",
        "text": "Page #ffffff, type #0b0c0c, accent #00703c."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "White cards and a pastel page.",
    "shortPrompt": "Match Spotify for a social screen called Cover Row. Four covers under a greeting. Use the covers arrangement. Page #ffffff, type #0b0c0c, accent #00703c.",
    "fullPrompt": "Design a social example called Cover Row, in the manner of Spotify (https://open.spotify.com). Four covers under a greeting. Arrangement: covers. A greeting and four squares. Bold name, small labels. Colors: page #ffffff, type #0b0c0c, accent #00703c used once. Density: Medium. Do not add white cards and a pastel page. The visible words should include “Cover Row” and this line: Four covers under a greeting.",
    "preview": {
      "layout": "covers",
      "page": "#ffffff",
      "ink": "#0b0c0c",
      "accent": "#00703c",
      "lines": [
        {
          "key": "hello",
          "label": "Greeting",
          "text": "Cover Row"
        },
        {
          "key": "section",
          "label": "Section",
          "text": "COVER"
        },
        {
          "key": "a",
          "label": "Cover 1",
          "text": "One"
        },
        {
          "key": "b",
          "label": "Cover 2",
          "text": "Two"
        },
        {
          "key": "c",
          "label": "Cover 3",
          "text": "Three"
        },
        {
          "key": "d",
          "label": "Cover 4",
          "text": "Four"
        }
      ]
    }
  },
  {
    "id": "social-front-links",
    "name": "Front Links",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Hacker News",
        "url": "https://news.ycombinator.com",
        "note": "A ranked list of links."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A heading and a stack of links."
      },
      {
        "aspect": "Type",
        "text": "Default-size links."
      },
      {
        "aspect": "Color",
        "text": "Page #ffdb00, type #111111, accent #0058a3."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Plain and tight."
      }
    ],
    "avoid": "Thumbnails and colored cards.",
    "shortPrompt": "Match Hacker News for a social screen called Front Links. A ranked list of links. Use the list arrangement. Page #ffdb00, type #111111, accent #0058a3.",
    "fullPrompt": "Design a social example called Front Links, in the manner of Hacker News (https://news.ycombinator.com). A ranked list of links. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #ffdb00, type #111111, accent #0058a3 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Front Links” and this line: A ranked list of links.",
    "preview": {
      "layout": "list",
      "page": "#ffdb00",
      "ink": "#111111",
      "accent": "#0058a3",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Front Links"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "A ranked list of links.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Hacker News notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Front Links guide"
        },
        {
          "key": "d",
          "label": "Link 4",
          "text": "Related page"
        }
      ]
    }
  },
  {
    "id": "social-handle",
    "name": "Handle",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "X",
        "url": "https://x.com",
        "note": "A name, a handle, and one line."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A name, a handle, and one line."
      },
      {
        "aspect": "Type",
        "text": "The name is the largest type."
      },
      {
        "aspect": "Color",
        "text": "Page #f6f0e2, type #1d1a16, accent #a32020."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Sparse."
      }
    ],
    "avoid": "A photo grid before the name.",
    "shortPrompt": "Match X for a social screen called Handle. A name, a handle, and one line. Use the profile arrangement. Page #f6f0e2, type #1d1a16, accent #a32020.",
    "fullPrompt": "Design a social example called Handle, in the manner of X (https://x.com). A name, a handle, and one line. Arrangement: profile. A name, a handle, and one line. The name is the largest type. Colors: page #f6f0e2, type #1d1a16, accent #a32020 used once. Density: Sparse. Do not add a photo grid before the name. The visible words should include “Handle” and this line: A name, a handle, and one line.",
    "preview": {
      "layout": "profile",
      "page": "#f6f0e2",
      "ink": "#1d1a16",
      "accent": "#a32020",
      "lines": [
        {
          "key": "name",
          "label": "Name",
          "text": "Handle"
        },
        {
          "key": "handle",
          "label": "Handle",
          "text": "@handle"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "A name, a handle, and one line.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "reading-essay-open",
    "name": "Essay Open",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The New Yorker",
        "url": "https://www.newyorker.com",
        "note": "A kicker, a headline, and a deck."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A kicker, a headline, and a deck."
      },
      {
        "aspect": "Type",
        "text": "Old-style serif."
      },
      {
        "aspect": "Color",
        "text": "Page #f4f4f1, type #111111, accent #e10600."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Airy."
      }
    ],
    "avoid": "Cards, buttons, and a bright accent.",
    "shortPrompt": "Match The New Yorker for a reading screen called Essay Open. A kicker, a headline, and a deck. Use the essay arrangement. Page #f4f4f1, type #111111, accent #e10600.",
    "fullPrompt": "Design a reading example called Essay Open, in the manner of The New Yorker (https://www.newyorker.com). A kicker, a headline, and a deck. Arrangement: essay. A kicker, a headline, and a deck. Old-style serif. Colors: page #f4f4f1, type #111111, accent #e10600 used once. Density: Airy. Do not add cards, buttons, and a bright accent. The visible words should include “Essay Open” and this line: A kicker, a headline, and a deck.",
    "preview": {
      "layout": "essay",
      "page": "#f4f4f1",
      "ink": "#111111",
      "accent": "#e10600",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "ESSAY"
        },
        {
          "key": "title",
          "label": "Headline",
          "text": "Essay Open"
        },
        {
          "key": "deck",
          "label": "Deck",
          "text": "A kicker, a headline, and a deck.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "reading-three-columns",
    "name": "Three Columns",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The Washington Post",
        "url": "https://www.washingtonpost.com",
        "note": "News set in narrow columns."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A headline over three narrow columns."
      },
      {
        "aspect": "Type",
        "text": "Small serif."
      },
      {
        "aspect": "Color",
        "text": "Page #111111, type #f5f5f5, accent #ff4d00."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "High."
      }
    ],
    "avoid": "A single wide marketing column.",
    "shortPrompt": "Match The Washington Post for a reading screen called Three Columns. News set in narrow columns. Use the columns arrangement. Page #111111, type #f5f5f5, accent #ff4d00.",
    "fullPrompt": "Design a reading example called Three Columns, in the manner of The Washington Post (https://www.washingtonpost.com). News set in narrow columns. Arrangement: columns. A headline over three narrow columns. Small serif. Colors: page #111111, type #f5f5f5, accent #ff4d00 used once. Density: High. Do not add a single wide marketing column. The visible words should include “Three Columns” and this line: News set in narrow columns.",
    "preview": {
      "layout": "columns",
      "page": "#111111",
      "ink": "#f5f5f5",
      "accent": "#ff4d00",
      "lines": [
        {
          "key": "title",
          "label": "Headline",
          "text": "Three Columns"
        },
        {
          "key": "col1",
          "label": "Column 1",
          "text": "News set in narrow columns.",
          "rows": 3
        },
        {
          "key": "col2",
          "label": "Column 2",
          "text": "The second column keeps the same story going."
        },
        {
          "key": "col3",
          "label": "Column 3",
          "text": "The third column ends the item."
        }
      ]
    }
  },
  {
    "id": "reading-pull-line",
    "name": "Pull Line",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The New York Times",
        "url": "https://www.nytimes.com",
        "note": "A sentence pulled out of the story."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "One large quote and a name."
      },
      {
        "aspect": "Type",
        "text": "Serif, italic quote."
      },
      {
        "aspect": "Color",
        "text": "Page #ffffff, type #0b0c0c, accent #00703c."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Airy."
      }
    ],
    "avoid": "A row of logos under the quote.",
    "shortPrompt": "Match The New York Times for a reading screen called Pull Line. A sentence pulled out of the story. Use the quote arrangement. Page #ffffff, type #0b0c0c, accent #00703c.",
    "fullPrompt": "Design a reading example called Pull Line, in the manner of The New York Times (https://www.nytimes.com). A sentence pulled out of the story. Arrangement: quote. One large quote and a name. Serif, italic quote. Colors: page #ffffff, type #0b0c0c, accent #00703c used once. Density: Airy. Do not add a row of logos under the quote. The visible words should include “Pull Line” and this line: A sentence pulled out of the story.",
    "preview": {
      "layout": "quote",
      "page": "#ffffff",
      "ink": "#0b0c0c",
      "accent": "#00703c",
      "lines": [
        {
          "key": "quote",
          "label": "Quote",
          "text": "A sentence pulled out of the story.",
          "rows": 3
        },
        {
          "key": "by",
          "label": "Name",
          "text": "Pull Line"
        }
      ]
    }
  },
  {
    "id": "reading-paper-letter",
    "name": "Paper Letter",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The Paris Review",
        "url": "https://www.theparisreview.org",
        "note": "A letter, not a comment box."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "Who it is for, then a short letter."
      },
      {
        "aspect": "Type",
        "text": "Serif, like paper mail."
      },
      {
        "aspect": "Color",
        "text": "Page #ffdb00, type #111111, accent #0058a3."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "A web form chrome around the letter.",
    "shortPrompt": "Match The Paris Review for a reading screen called Paper Letter. A letter, not a comment box. Use the letter arrangement. Page #ffdb00, type #111111, accent #0058a3.",
    "fullPrompt": "Design a reading example called Paper Letter, in the manner of The Paris Review (https://www.theparisreview.org). A letter, not a comment box. Arrangement: letter. Who it is for, then a short letter. Serif, like paper mail. Colors: page #ffdb00, type #111111, accent #0058a3 used once. Density: Medium. Do not add a web form chrome around the letter. The visible words should include “Paper Letter” and this line: A letter, not a comment box.",
    "preview": {
      "layout": "letter",
      "page": "#ffdb00",
      "ink": "#111111",
      "accent": "#0058a3",
      "lines": [
        {
          "key": "who",
          "label": "To",
          "text": "Dear reader"
        },
        {
          "key": "title",
          "label": "Subject",
          "text": "Paper Letter"
        },
        {
          "key": "body",
          "label": "Letter",
          "text": "A letter, not a comment box.",
          "rows": 3
        }
      ]
    }
  },
  {
    "id": "reading-chapter",
    "name": "Chapter",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "Apple Books",
        "url": "https://www.apple.com/apple-books/",
        "note": "A chapter number and a title."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A kicker, a title, and three short lines."
      },
      {
        "aspect": "Type",
        "text": "Mixed sizes, one column."
      },
      {
        "aspect": "Color",
        "text": "Page #f6f0e2, type #1d1a16, accent #a32020."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "A hero image and a card grid.",
    "shortPrompt": "Match Apple Books for a reading screen called Chapter. A chapter number and a title. Use the stack arrangement. Page #f6f0e2, type #1d1a16, accent #a32020.",
    "fullPrompt": "Design a reading example called Chapter, in the manner of Apple Books (https://www.apple.com/apple-books/). A chapter number and a title. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #f6f0e2, type #1d1a16, accent #a32020 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Chapter” and this line: A chapter number and a title.",
    "preview": {
      "layout": "stack",
      "page": "#f6f0e2",
      "ink": "#1d1a16",
      "accent": "#a32020",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "CHAPTER"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Chapter"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "A chapter number and a title.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Apple Books."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Chapter"
        }
      ]
    }
  },
  {
    "id": "settings-phone-settings",
    "name": "Phone Settings",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "iPhone Settings",
        "url": "https://support.apple.com/guide/iphone/use-the-settings-app-iph3c9943c7/ios",
        "note": "Grouped rows with a value on the right."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A section label and setting rows."
      },
      {
        "aspect": "Type",
        "text": "System sans. Value on the right."
      },
      {
        "aspect": "Color",
        "text": "Page #f4f4f1, type #111111, accent #e10600."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Comfortable rows."
      }
    ],
    "avoid": "Desktop window chrome on every row.",
    "shortPrompt": "Match iPhone Settings for a settings screen called Phone Settings. Grouped rows with a value on the right. Use the groups arrangement. Page #f4f4f1, type #111111, accent #e10600.",
    "fullPrompt": "Design a settings example called Phone Settings, in the manner of iPhone Settings (https://support.apple.com/guide/iphone/use-the-settings-app-iph3c9943c7/ios). Grouped rows with a value on the right. Arrangement: groups. A section label and setting rows. System sans. Value on the right. Colors: page #f4f4f1, type #111111, accent #e10600 used once. Density: Comfortable rows. Do not add desktop window chrome on every row. The visible words should include “Phone Settings” and this line: Grouped rows with a value on the right.",
    "preview": {
      "layout": "groups",
      "page": "#f4f4f1",
      "ink": "#111111",
      "accent": "#e10600",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Phone Settings"
        },
        {
          "key": "group",
          "label": "Group",
          "text": "General"
        },
        {
          "key": "row1",
          "label": "Row 1",
          "text": "Name"
        },
        {
          "key": "val1",
          "label": "Value 1",
          "text": "PHONE"
        },
        {
          "key": "row2",
          "label": "Row 2",
          "text": "Status"
        },
        {
          "key": "val2",
          "label": "Value 2",
          "text": "On"
        }
      ]
    }
  },
  {
    "id": "settings-old-dialog",
    "name": "Old Dialog",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Windows",
        "url": "https://www.microsoft.com/windows",
        "note": "A settings window from a desktop."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A title bar, two fields, and a status line."
      },
      {
        "aspect": "Type",
        "text": "Small system type."
      },
      {
        "aspect": "Color",
        "text": "Page #111111, type #f5f5f5, accent #ff4d00."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Compact."
      }
    ],
    "avoid": "Pill buttons and a dark marketing hero.",
    "shortPrompt": "Match Windows for a settings screen called Old Dialog. A settings window from a desktop. Use the window arrangement. Page #111111, type #f5f5f5, accent #ff4d00.",
    "fullPrompt": "Design a settings example called Old Dialog, in the manner of Windows (https://www.microsoft.com/windows). A settings window from a desktop. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #111111, type #f5f5f5, accent #ff4d00 used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Old Dialog” and this line: A settings window from a desktop.",
    "preview": {
      "layout": "window",
      "page": "#111111",
      "ink": "#f5f5f5",
      "accent": "#ff4d00",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Old Dialog"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "A settings window"
        },
        {
          "key": "desk",
          "label": "Field 2",
          "text": "Ready"
        },
        {
          "key": "status",
          "label": "Status",
          "text": "3 items"
        }
      ]
    }
  },
  {
    "id": "settings-account",
    "name": "Account",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Google Account",
        "url": "https://myaccount.google.com",
        "note": "Name, email, and a manage line."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A heading and a stack of links."
      },
      {
        "aspect": "Type",
        "text": "Default-size links."
      },
      {
        "aspect": "Color",
        "text": "Page #ffffff, type #0b0c0c, accent #00703c."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Plain and tight."
      }
    ],
    "avoid": "Thumbnails and colored cards.",
    "shortPrompt": "Match Google Account for a settings screen called Account. Name, email, and a manage line. Use the list arrangement. Page #ffffff, type #0b0c0c, accent #00703c.",
    "fullPrompt": "Design a settings example called Account, in the manner of Google Account (https://myaccount.google.com). Name, email, and a manage line. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #ffffff, type #0b0c0c, accent #00703c used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Account” and this line: Name, email, and a manage line.",
    "preview": {
      "layout": "list",
      "page": "#ffffff",
      "ink": "#0b0c0c",
      "accent": "#00703c",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Account"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "Name, email, and a manage line.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Google Account notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Account guide"
        },
        {
          "key": "d",
          "label": "Link 4",
          "text": "Related page"
        }
      ]
    }
  },
  {
    "id": "settings-privacy",
    "name": "Privacy",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Apple Privacy",
        "url": "https://www.apple.com/privacy/",
        "note": "What is shared, listed plainly."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A kicker, a title, and three short lines."
      },
      {
        "aspect": "Type",
        "text": "Mixed sizes, one column."
      },
      {
        "aspect": "Color",
        "text": "Page #ffdb00, type #111111, accent #0058a3."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "A hero image and a card grid.",
    "shortPrompt": "Match Apple Privacy for a settings screen called Privacy. What is shared, listed plainly. Use the stack arrangement. Page #ffdb00, type #111111, accent #0058a3.",
    "fullPrompt": "Design a settings example called Privacy, in the manner of Apple Privacy (https://www.apple.com/privacy/). What is shared, listed plainly. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #ffdb00, type #111111, accent #0058a3 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Privacy” and this line: What is shared, listed plainly.",
    "preview": {
      "layout": "stack",
      "page": "#ffdb00",
      "ink": "#111111",
      "accent": "#0058a3",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "PRIVACY"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Privacy"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "What is shared, listed plainly.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Apple Privacy."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Privacy"
        }
      ]
    }
  },
  {
    "id": "settings-alerts",
    "name": "Alerts",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "iOS Notifications",
        "url": "https://support.apple.com",
        "note": "Which alerts are on."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A title, a hint, and one button."
      },
      {
        "aspect": "Type",
        "text": "Plain sans. The button is a verb."
      },
      {
        "aspect": "Color",
        "text": "Page #f6f0e2, type #1d1a16, accent #a32020."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Low. One task."
      }
    ],
    "avoid": "More than one competing button.",
    "shortPrompt": "Match iOS Notifications for a settings screen called Alerts. Which alerts are on. Use the form arrangement. Page #f6f0e2, type #1d1a16, accent #a32020.",
    "fullPrompt": "Design a settings example called Alerts, in the manner of iOS Notifications (https://support.apple.com). Which alerts are on. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #f6f0e2, type #1d1a16, accent #a32020 used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Alerts” and this line: Which alerts are on.",
    "preview": {
      "layout": "form",
      "page": "#f6f0e2",
      "ink": "#1d1a16",
      "accent": "#a32020",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Alerts"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "Which alerts are on.",
          "rows": 2
        },
        {
          "key": "button",
          "label": "Button",
          "text": "Continue"
        }
      ]
    }
  },
  {
    "id": "search-empty-find",
    "name": "Empty Find",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Google",
        "url": "https://www.google.com",
        "note": "A word, a field, and two buttons."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A word, one field, two buttons."
      },
      {
        "aspect": "Type",
        "text": "The word carries the only color."
      },
      {
        "aspect": "Color",
        "text": "Page #f4f4f1, type #111111, accent #e10600."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "As low as a homepage."
      }
    ],
    "avoid": "Results and a sidebar on this screen.",
    "shortPrompt": "Match Google for a search screen called Empty Find. A word, a field, and two buttons. Use the search arrangement. Page #f4f4f1, type #111111, accent #e10600.",
    "fullPrompt": "Design a search example called Empty Find, in the manner of Google (https://www.google.com). A word, a field, and two buttons. Arrangement: search. A word, one field, two buttons. The word carries the only color. Colors: page #f4f4f1, type #111111, accent #e10600 used once. Density: As low as a homepage. Do not add results and a sidebar on this screen. The visible words should include “Empty Find” and this line: A word, a field, and two buttons.",
    "preview": {
      "layout": "search",
      "page": "#f4f4f1",
      "ink": "#111111",
      "accent": "#e10600",
      "lines": [
        {
          "key": "word",
          "label": "Word",
          "text": "EMPTY"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "A word, a field, and two buttons.",
          "rows": 2
        },
        {
          "key": "search",
          "label": "Button 1",
          "text": "Search"
        },
        {
          "key": "lucky",
          "label": "Button 2",
          "text": "Lucky"
        }
      ]
    }
  },
  {
    "id": "search-blue-links",
    "name": "Blue Links",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Craigslist",
        "url": "https://www.craigslist.org",
        "note": "Results as a plain link list."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A heading and a stack of links."
      },
      {
        "aspect": "Type",
        "text": "Default-size links."
      },
      {
        "aspect": "Color",
        "text": "Page #111111, type #f5f5f5, accent #ff4d00."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Plain and tight."
      }
    ],
    "avoid": "Thumbnails and colored cards.",
    "shortPrompt": "Match Craigslist for a search screen called Blue Links. Results as a plain link list. Use the list arrangement. Page #111111, type #f5f5f5, accent #ff4d00.",
    "fullPrompt": "Design a search example called Blue Links, in the manner of Craigslist (https://www.craigslist.org). Results as a plain link list. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #111111, type #f5f5f5, accent #ff4d00 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Blue Links” and this line: Results as a plain link list.",
    "preview": {
      "layout": "list",
      "page": "#111111",
      "ink": "#f5f5f5",
      "accent": "#ff4d00",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Blue Links"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "Results as a plain link list.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Craigslist notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Blue Links guide"
        },
        {
          "key": "d",
          "label": "Link 4",
          "text": "Related page"
        }
      ]
    }
  },
  {
    "id": "search-part-find",
    "name": "Part Find",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "McMaster-Carr",
        "url": "https://www.mcmaster.com",
        "note": "A query that returns a parts table."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A colored header and three tight rows."
      },
      {
        "aspect": "Type",
        "text": "Small sans. Prices or codes line up."
      },
      {
        "aspect": "Color",
        "text": "Page #ffffff, type #0b0c0c, accent #00703c."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "High."
      }
    ],
    "avoid": "Lifestyle photos and huge heroes.",
    "shortPrompt": "Match McMaster-Carr for a search screen called Part Find. A query that returns a parts table. Use the table arrangement. Page #ffffff, type #0b0c0c, accent #00703c.",
    "fullPrompt": "Design a search example called Part Find, in the manner of McMaster-Carr (https://www.mcmaster.com). A query that returns a parts table. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #ffffff, type #0b0c0c, accent #00703c used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Part Find” and this line: A query that returns a parts table.",
    "preview": {
      "layout": "table",
      "page": "#ffffff",
      "ink": "#0b0c0c",
      "accent": "#00703c",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Part Find"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "PART1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "PART2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "PART3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "search-command-log",
    "name": "Command Log",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Raycast",
        "url": "https://www.raycast.com",
        "note": "A command you typed and the hits."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "One column of log lines."
      },
      {
        "aspect": "Type",
        "text": "Monospace only."
      },
      {
        "aspect": "Color",
        "text": "Page #ffdb00, type #111111, accent #0058a3."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Tight, like a log."
      }
    ],
    "avoid": "Panels, glow, and serif headlines.",
    "shortPrompt": "Match Raycast for a search screen called Command Log. A command you typed and the hits. Use the log arrangement. Page #ffdb00, type #111111, accent #0058a3.",
    "fullPrompt": "Design a search example called Command Log, in the manner of Raycast (https://www.raycast.com). A command you typed and the hits. Arrangement: log. One column of log lines. Monospace only. Colors: page #ffdb00, type #111111, accent #0058a3 used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Command Log” and this line: A command you typed and the hits.",
    "preview": {
      "layout": "log",
      "page": "#ffdb00",
      "ink": "#111111",
      "accent": "#0058a3",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open command-log"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "A command you typed and the hits.",
          "rows": 2
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "ok"
        },
        {
          "key": "d",
          "label": "Line 4",
          "text": "done"
        },
        {
          "key": "e",
          "label": "Line 5",
          "text": "$"
        }
      ]
    }
  },
  {
    "id": "search-recent",
    "name": "Recent",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Google",
        "url": "https://www.google.com",
        "note": "Searches you just ran."
      }
    ],
    "traits": [
      {
        "aspect": "Layout",
        "text": "A kicker, a title, and three short lines."
      },
      {
        "aspect": "Type",
        "text": "Mixed sizes, one column."
      },
      {
        "aspect": "Color",
        "text": "Page #f6f0e2, type #1d1a16, accent #a32020."
      },
      {
        "aspect": "Motion",
        "text": "None."
      },
      {
        "aspect": "Density",
        "text": "Medium."
      }
    ],
    "avoid": "A hero image and a card grid.",
    "shortPrompt": "Match Google for a search screen called Recent. Searches you just ran. Use the stack arrangement. Page #f6f0e2, type #1d1a16, accent #a32020.",
    "fullPrompt": "Design a search example called Recent, in the manner of Google (https://www.google.com). Searches you just ran. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #f6f0e2, type #1d1a16, accent #a32020 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Recent” and this line: Searches you just ran.",
    "preview": {
      "layout": "stack",
      "page": "#f6f0e2",
      "ink": "#1d1a16",
      "accent": "#a32020",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "RECENT"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Recent"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "Searches you just ran.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Google."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Recent"
        }
      ]
    }
  }
];

export const extraById: Record<string, StyleEntry> = Object.fromEntries(
  extraStyles.map((style) => [style.id, style]),
);
