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
    "id": "landing-grid-show",
    "name": "Grid Show",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "MoMA",
        "url": "https://www.moma.org",
        "note": "Type locked to a grid, with one red mark."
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
        "text": "Page #f6f6ef, type #000000, accent #ff6600."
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
    "shortPrompt": "Match MoMA for a landing screen called Grid Show. Type locked to a grid, with one red mark. Use the poster arrangement. Page #f6f6ef, type #000000, accent #ff6600.",
    "fullPrompt": "Design a landing example called Grid Show, in the manner of MoMA (https://www.moma.org). Type locked to a grid, with one red mark. Arrangement: poster. A big word, a short line, and one mark. Grotesque, cropped tight. Colors: page #f6f6ef, type #000000, accent #ff6600 used once. Density: Sparse. Do not add rounded cards, icon rows, and a second button. The visible words should include “Grid Show” and this line: Type locked to a grid, with one red mark.",
    "preview": {
      "layout": "poster",
      "page": "#f6f6ef",
      "ink": "#000000",
      "accent": "#ff6600",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "GRID"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Grid\nShow",
          "rows": 2
        },
        {
          "key": "body",
          "label": "Body",
          "text": "Type locked to a grid, with one red mark.",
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
    "id": "landing-stay-key",
    "name": "Stay Key",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Airbnb",
        "url": "https://www.airbnb.com",
        "note": "A place name and one reason to book."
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
        "text": "Page #121212, type #ffffff, accent #1ed760."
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
    "shortPrompt": "Match Airbnb for a landing screen called Stay Key. A place name and one reason to book. Use the split arrangement. Page #121212, type #ffffff, accent #1ed760.",
    "fullPrompt": "Design a landing example called Stay Key, in the manner of Airbnb (https://www.airbnb.com). A place name and one reason to book. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #121212, type #ffffff, accent #1ed760 used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Stay Key” and this line: A place name and one reason to book.",
    "preview": {
      "layout": "split",
      "page": "#121212",
      "ink": "#ffffff",
      "accent": "#1ed760",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Stay\nKey",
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
    "id": "landing-blank-note",
    "name": "Blank Note",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Notion",
        "url": "https://www.notion.com",
        "note": "A quiet title and a short promise."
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
        "text": "Page #f2f2f7, type #000000, accent #007aff."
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
    "shortPrompt": "Match Notion for a landing screen called Blank Note. A quiet title and a short promise. Use the center arrangement. Page #f2f2f7, type #000000, accent #007aff.",
    "fullPrompt": "Design a landing example called Blank Note, in the manner of Notion (https://www.notion.com). A quiet title and a short promise. Arrangement: center. Everything is centered. A large name and one gray-or-quiet line. Colors: page #f2f2f7, type #000000, accent #007aff used once. Density: Mostly empty. Do not add sidebars, borders, and a feature list. The visible words should include “Blank Note” and this line: A quiet title and a short promise.",
    "preview": {
      "layout": "center",
      "page": "#f2f2f7",
      "ink": "#000000",
      "accent": "#007aff",
      "lines": [
        {
          "key": "title",
          "label": "Name",
          "text": "Blank Note"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "A quiet title and a short promise.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "landing-ship-line",
    "name": "Ship Line",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Linear",
        "url": "https://linear.app",
        "note": "A status word and a single next step."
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
        "text": "Page #100e08, type #ffb000, accent #ffb000."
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
    "shortPrompt": "Match Linear for a landing screen called Ship Line. A status word and a single next step. Use the ticket arrangement. Page #100e08, type #ffb000, accent #ffb000.",
    "fullPrompt": "Design a landing example called Ship Line, in the manner of Linear (https://linear.app). A status word and a single next step. Arrangement: ticket. One centered frame. Display capitals. Colors: page #100e08, type #ffb000, accent #ffb000 used once. Density: Ceremonial and sparse. Do not add casual lowercase chrome and photos. The visible words should include “Ship Line” and this line: A status word and a single next step.",
    "preview": {
      "layout": "ticket",
      "page": "#100e08",
      "ink": "#ffb000",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "place",
          "label": "Place",
          "text": "SHIP"
        },
        {
          "key": "when",
          "label": "When",
          "text": "Ship\nLine",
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
    "id": "landing-play-tonight",
    "name": "Play Tonight",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Spotify",
        "url": "https://open.spotify.com",
        "note": "A greeting and a row of covers."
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
        "text": "Page #0c0c0c, type #f2f2f2, accent #ffb000."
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
    "shortPrompt": "Match Spotify for a landing screen called Play Tonight. A greeting and a row of covers. Use the form arrangement. Page #0c0c0c, type #f2f2f2, accent #ffb000.",
    "fullPrompt": "Design a landing example called Play Tonight, in the manner of Spotify (https://open.spotify.com). A greeting and a row of covers. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #0c0c0c, type #f2f2f2, accent #ffb000 used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Play Tonight” and this line: A greeting and a row of covers.",
    "preview": {
      "layout": "form",
      "page": "#0c0c0c",
      "ink": "#f2f2f2",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Play Tonight"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "A greeting and a row of covers.",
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
    "id": "landing-shelf-drop",
    "name": "Shelf Drop",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "IKEA",
        "url": "https://www.ikea.com",
        "note": "A product name and a price you can read across the room."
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
        "text": "Page #e4e0d6, type #161616, accent #161616."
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
    "shortPrompt": "Match IKEA for a landing screen called Shelf Drop. A product name and a price you can read across the room. Use the stack arrangement. Page #e4e0d6, type #161616, accent #161616.",
    "fullPrompt": "Design a landing example called Shelf Drop, in the manner of IKEA (https://www.ikea.com). A product name and a price you can read across the room. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #e4e0d6, type #161616, accent #161616 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Shelf Drop” and this line: A product name and a price you can read across the room.",
    "preview": {
      "layout": "stack",
      "page": "#e4e0d6",
      "ink": "#161616",
      "accent": "#161616",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "SHELF"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Shelf Drop"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "A product name and a price you can read across the room.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on IKEA."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Shelf Drop"
        }
      ]
    }
  },
  {
    "id": "landing-first-lesson",
    "name": "First Lesson",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Duolingo",
        "url": "https://www.duolingo.com",
        "note": "One skill and a start button."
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
        "text": "Page #f3ead7, type #231c14, accent #231c14."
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
    "shortPrompt": "Match Duolingo for a landing screen called First Lesson. One skill and a start button. Use the poster arrangement. Page #f3ead7, type #231c14, accent #231c14.",
    "fullPrompt": "Design a landing example called First Lesson, in the manner of Duolingo (https://www.duolingo.com). One skill and a start button. Arrangement: poster. A big word, a short line, and one mark. Grotesque, cropped tight. Colors: page #f3ead7, type #231c14, accent #231c14 used once. Density: Sparse. Do not add rounded cards, icon rows, and a second button. The visible words should include “First Lesson” and this line: One skill and a start button.",
    "preview": {
      "layout": "poster",
      "page": "#f3ead7",
      "ink": "#231c14",
      "accent": "#231c14",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "FIRST"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "First\nLesson",
          "rows": 2
        },
        {
          "key": "body",
          "label": "Body",
          "text": "One skill and a start button.",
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
    "id": "landing-hello-channel",
    "name": "Hello Channel",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Slack",
        "url": "https://slack.com",
        "note": "A workspace name and an invitation to join."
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
        "text": "Page #0b1f3a, type #f4efe4, accent #f2c14e."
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
    "shortPrompt": "Match Slack for a landing screen called Hello Channel. A workspace name and an invitation to join. Use the split arrangement. Page #0b1f3a, type #f4efe4, accent #f2c14e.",
    "fullPrompt": "Design a landing example called Hello Channel, in the manner of Slack (https://slack.com). A workspace name and an invitation to join. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #0b1f3a, type #f4efe4, accent #f2c14e used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Hello Channel” and this line: A workspace name and an invitation to join.",
    "preview": {
      "layout": "split",
      "page": "#0b1f3a",
      "ink": "#f4efe4",
      "accent": "#f2c14e",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Hello\nChannel",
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
    "id": "landing-keep-file",
    "name": "Keep File",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Dropbox",
        "url": "https://www.dropbox.com",
        "note": "A file name and a place to put it."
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
        "text": "Page #1a1a1a, type #ffffff, accent #e23d28."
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
    "shortPrompt": "Match Dropbox for a landing screen called Keep File. A file name and a place to put it. Use the center arrangement. Page #1a1a1a, type #ffffff, accent #e23d28.",
    "fullPrompt": "Design a landing example called Keep File, in the manner of Dropbox (https://www.dropbox.com). A file name and a place to put it. Arrangement: center. Everything is centered. A large name and one gray-or-quiet line. Colors: page #1a1a1a, type #ffffff, accent #e23d28 used once. Density: Mostly empty. Do not add sidebars, borders, and a feature list. The visible words should include “Keep File” and this line: A file name and a place to put it.",
    "preview": {
      "layout": "center",
      "page": "#1a1a1a",
      "ink": "#ffffff",
      "accent": "#e23d28",
      "lines": [
        {
          "key": "title",
          "label": "Name",
          "text": "Keep File"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "A file name and a place to put it.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "landing-new-page",
    "name": "New Page",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Squarespace",
        "url": "https://www.squarespace.com",
        "note": "A site title and one line about who it is for."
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
        "text": "Page #fff8f0, type #3d2914, accent #c2410c."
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
    "shortPrompt": "Match Squarespace for a landing screen called New Page. A site title and one line about who it is for. Use the ticket arrangement. Page #fff8f0, type #3d2914, accent #c2410c.",
    "fullPrompt": "Design a landing example called New Page, in the manner of Squarespace (https://www.squarespace.com). A site title and one line about who it is for. Arrangement: ticket. One centered frame. Display capitals. Colors: page #fff8f0, type #3d2914, accent #c2410c used once. Density: Ceremonial and sparse. Do not add casual lowercase chrome and photos. The visible words should include “New Page” and this line: A site title and one line about who it is for.",
    "preview": {
      "layout": "ticket",
      "page": "#fff8f0",
      "ink": "#3d2914",
      "accent": "#c2410c",
      "lines": [
        {
          "key": "place",
          "label": "Place",
          "text": "NEW"
        },
        {
          "key": "when",
          "label": "When",
          "text": "New\nPage",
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
    "id": "landing-letter-launch",
    "name": "Letter Launch",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Substack",
        "url": "https://substack.com",
        "note": "A publication name and a reason to subscribe."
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
        "text": "Page #e7f0ea, type #143028, accent #0f6e56."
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
    "shortPrompt": "Match Substack for a landing screen called Letter Launch. A publication name and a reason to subscribe. Use the form arrangement. Page #e7f0ea, type #143028, accent #0f6e56.",
    "fullPrompt": "Design a landing example called Letter Launch, in the manner of Substack (https://substack.com). A publication name and a reason to subscribe. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #e7f0ea, type #143028, accent #0f6e56 used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Letter Launch” and this line: A publication name and a reason to subscribe.",
    "preview": {
      "layout": "form",
      "page": "#e7f0ea",
      "ink": "#143028",
      "accent": "#0f6e56",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Letter Launch"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "A publication name and a reason to subscribe.",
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
    "id": "landing-story-open",
    "name": "Story Open",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Medium",
        "url": "https://medium.com",
        "note": "A headline that is the whole offer."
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
        "text": "Page #f7f3ea, type #2a1818, accent #8c2f39."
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
    "shortPrompt": "Match Medium for a landing screen called Story Open. A headline that is the whole offer. Use the stack arrangement. Page #f7f3ea, type #2a1818, accent #8c2f39.",
    "fullPrompt": "Design a landing example called Story Open, in the manner of Medium (https://medium.com). A headline that is the whole offer. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #f7f3ea, type #2a1818, accent #8c2f39 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Story Open” and this line: A headline that is the whole offer.",
    "preview": {
      "layout": "stack",
      "page": "#f7f3ea",
      "ink": "#2a1818",
      "accent": "#8c2f39",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "STORY"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Story Open"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "A headline that is the whole offer.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Medium."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Story Open"
        }
      ]
    }
  },
  {
    "id": "landing-launch-list",
    "name": "Launch List",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Product Hunt",
        "url": "https://www.producthunt.com",
        "note": "A product name and the day it shipped."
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
        "text": "Page #101418, type #d7ffe4, accent #7ddea0."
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
    "shortPrompt": "Match Product Hunt for a landing screen called Launch List. A product name and the day it shipped. Use the poster arrangement. Page #101418, type #d7ffe4, accent #7ddea0.",
    "fullPrompt": "Design a landing example called Launch List, in the manner of Product Hunt (https://www.producthunt.com). A product name and the day it shipped. Arrangement: poster. A big word, a short line, and one mark. Grotesque, cropped tight. Colors: page #101418, type #d7ffe4, accent #7ddea0 used once. Density: Sparse. Do not add rounded cards, icon rows, and a second button. The visible words should include “Launch List” and this line: A product name and the day it shipped.",
    "preview": {
      "layout": "poster",
      "page": "#101418",
      "ink": "#d7ffe4",
      "accent": "#7ddea0",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "LAUNCH"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Launch\nList",
          "rows": 2
        },
        {
          "key": "body",
          "label": "Body",
          "text": "A product name and the day it shipped.",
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
    "id": "landing-back-this",
    "name": "Back This",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Kickstarter",
        "url": "https://www.kickstarter.com",
        "note": "A project title and a pledge line."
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
        "text": "Page #efe8f5, type #241833, accent #5b3a8c."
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
    "shortPrompt": "Match Kickstarter for a landing screen called Back This. A project title and a pledge line. Use the split arrangement. Page #efe8f5, type #241833, accent #5b3a8c.",
    "fullPrompt": "Design a landing example called Back This, in the manner of Kickstarter (https://www.kickstarter.com). A project title and a pledge line. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #efe8f5, type #241833, accent #5b3a8c used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Back This” and this line: A project title and a pledge line.",
    "preview": {
      "layout": "split",
      "page": "#efe8f5",
      "ink": "#241833",
      "accent": "#5b3a8c",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Back\nThis",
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
    "id": "landing-send-note",
    "name": "Send Note",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Mailchimp",
        "url": "https://mailchimp.com",
        "note": "A subject line and a send button."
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
        "text": "Page #f4efe6, type #1c1612, accent #9c3418."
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
    "shortPrompt": "Match Mailchimp for a landing screen called Send Note. A subject line and a send button. Use the center arrangement. Page #f4efe6, type #1c1612, accent #9c3418.",
    "fullPrompt": "Design a landing example called Send Note, in the manner of Mailchimp (https://mailchimp.com). A subject line and a send button. Arrangement: center. Everything is centered. A large name and one gray-or-quiet line. Colors: page #f4efe6, type #1c1612, accent #9c3418 used once. Density: Mostly empty. Do not add sidebars, borders, and a feature list. The visible words should include “Send Note” and this line: A subject line and a send button.",
    "preview": {
      "layout": "center",
      "page": "#f4efe6",
      "ink": "#1c1612",
      "accent": "#9c3418",
      "lines": [
        {
          "key": "title",
          "label": "Name",
          "text": "Send Note"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "A subject line and a send button.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "landing-city-bed",
    "name": "City Bed",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Booking.com",
        "url": "https://www.booking.com",
        "note": "A city and a date, nothing else yet."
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
        "text": "Page #ffffff, type #1d1d1f, accent #6e6e73."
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
    "shortPrompt": "Match Booking.com for a landing screen called City Bed. A city and a date, nothing else yet. Use the ticket arrangement. Page #ffffff, type #1d1d1f, accent #6e6e73.",
    "fullPrompt": "Design a landing example called City Bed, in the manner of Booking.com (https://www.booking.com). A city and a date, nothing else yet. Arrangement: ticket. One centered frame. Display capitals. Colors: page #ffffff, type #1d1d1f, accent #6e6e73 used once. Density: Ceremonial and sparse. Do not add casual lowercase chrome and photos. The visible words should include “City Bed” and this line: A city and a date, nothing else yet.",
    "preview": {
      "layout": "ticket",
      "page": "#ffffff",
      "ink": "#1d1d1f",
      "accent": "#6e6e73",
      "lines": [
        {
          "key": "place",
          "label": "Place",
          "text": "CITY"
        },
        {
          "key": "when",
          "label": "When",
          "text": "City\nBed",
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
    "id": "landing-ride-now",
    "name": "Ride Now",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Uber",
        "url": "https://www.uber.com",
        "note": "A destination and a go button."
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
        "text": "Page #2c1810, type #f3e6d0, accent #e0a15a."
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
    "shortPrompt": "Match Uber for a landing screen called Ride Now. A destination and a go button. Use the form arrangement. Page #2c1810, type #f3e6d0, accent #e0a15a.",
    "fullPrompt": "Design a landing example called Ride Now, in the manner of Uber (https://www.uber.com). A destination and a go button. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #2c1810, type #f3e6d0, accent #e0a15a used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Ride Now” and this line: A destination and a go button.",
    "preview": {
      "layout": "form",
      "page": "#2c1810",
      "ink": "#f3e6d0",
      "accent": "#e0a15a",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Ride Now"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "A destination and a go button.",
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
    "id": "landing-watch-next",
    "name": "Watch Next",
    "uses": [
      "landing"
    ],
    "references": [
      {
        "name": "Netflix",
        "url": "https://www.netflix.com",
        "note": "A title and a play line."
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
        "text": "Page #e8eef6, type #10233f, accent #1d4e89."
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
    "shortPrompt": "Match Netflix for a landing screen called Watch Next. A title and a play line. Use the stack arrangement. Page #e8eef6, type #10233f, accent #1d4e89.",
    "fullPrompt": "Design a landing example called Watch Next, in the manner of Netflix (https://www.netflix.com). A title and a play line. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #e8eef6, type #10233f, accent #1d4e89 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Watch Next” and this line: A title and a play line.",
    "preview": {
      "layout": "stack",
      "page": "#e8eef6",
      "ink": "#10233f",
      "accent": "#1d4e89",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "WATCH"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Watch Next"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "A title and a play line.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Netflix."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Watch Next"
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
    "id": "dashboard-ad-spend",
    "name": "Ad Spend",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Google Ads",
        "url": "https://ads.google.com",
        "note": "Three spend numbers and nothing decorative."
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
        "text": "Page #f6f6ef, type #000000, accent #ff6600."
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
    "shortPrompt": "Match Google Ads for a dashboard screen called Ad Spend. Three spend numbers and nothing decorative. Use the rows arrangement. Page #f6f6ef, type #000000, accent #ff6600.",
    "fullPrompt": "Design a dashboard example called Ad Spend, in the manner of Google Ads (https://ads.google.com). Three spend numbers and nothing decorative. Arrangement: rows. Full-width rows of three facts. Small monospace. Numbers line up. Colors: page #f6f6ef, type #000000, accent #ff6600 used once. Density: Tight. Do not add rounded KPI tiles and charts. The visible words should include “Ad Spend” and this line: Three spend numbers and nothing decorative.",
    "preview": {
      "layout": "rows",
      "page": "#f6f6ef",
      "ink": "#000000",
      "accent": "#ff6600",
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
          "text": "AD|OK|4"
        },
        {
          "key": "r2",
          "label": "Row 2",
          "text": "AD|OK|8"
        },
        {
          "key": "r3",
          "label": "Row 3",
          "text": "AD|OK|12"
        },
        {
          "key": "r4",
          "label": "Row 4",
          "text": "AD|OK|16"
        },
        {
          "key": "r5",
          "label": "Row 5",
          "text": "AD|OK|20"
        }
      ]
    }
  },
  {
    "id": "dashboard-sales-rows",
    "name": "Sales Rows",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Salesforce",
        "url": "https://www.salesforce.com",
        "note": "Deals, stage, and amount in a table."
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
        "text": "Page #121212, type #ffffff, accent #1ed760."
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
    "shortPrompt": "Match Salesforce for a dashboard screen called Sales Rows. Deals, stage, and amount in a table. Use the window arrangement. Page #121212, type #ffffff, accent #1ed760.",
    "fullPrompt": "Design a dashboard example called Sales Rows, in the manner of Salesforce (https://www.salesforce.com). Deals, stage, and amount in a table. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #121212, type #ffffff, accent #1ed760 used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Sales Rows” and this line: Deals, stage, and amount in a table.",
    "preview": {
      "layout": "window",
      "page": "#121212",
      "ink": "#ffffff",
      "accent": "#1ed760",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Sales Rows"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "Deals, stage, and"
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
    "id": "dashboard-kitchen-tickets",
    "name": "Kitchen Tickets",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Toast",
        "url": "https://pos.toasttab.com",
        "note": "Orders waiting on a pass."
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
        "text": "Page #f2f2f7, type #000000, accent #007aff."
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
    "shortPrompt": "Match Toast for a dashboard screen called Kitchen Tickets. Orders waiting on a pass. Use the log arrangement. Page #f2f2f7, type #000000, accent #007aff.",
    "fullPrompt": "Design a dashboard example called Kitchen Tickets, in the manner of Toast (https://pos.toasttab.com). Orders waiting on a pass. Arrangement: log. One column of log lines. Monospace only. Colors: page #f2f2f7, type #000000, accent #007aff used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Kitchen Tickets” and this line: Orders waiting on a pass.",
    "preview": {
      "layout": "log",
      "page": "#f2f2f7",
      "ink": "#000000",
      "accent": "#007aff",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open kitchen-tickets"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Orders waiting on a pass.",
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
    "id": "dashboard-delivery-slots",
    "name": "Delivery Slots",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "DoorDash",
        "url": "https://www.doordash.com",
        "note": "Runs, status, and minutes out."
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
        "text": "Page #100e08, type #ffb000, accent #ffb000."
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
    "shortPrompt": "Match DoorDash for a dashboard screen called Delivery Slots. Runs, status, and minutes out. Use the board arrangement. Page #100e08, type #ffb000, accent #ffb000.",
    "fullPrompt": "Design a dashboard example called Delivery Slots, in the manner of DoorDash (https://www.doordash.com). Runs, status, and minutes out. Arrangement: board. Three columns of short tasks. Small labels, plain type. Colors: page #100e08, type #ffb000, accent #ffb000 used once. Density: Medium. Do not add one giant chart and decorative icons. The visible words should include “Delivery Slots” and this line: Runs, status, and minutes out.",
    "preview": {
      "layout": "board",
      "page": "#100e08",
      "ink": "#ffb000",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "title",
          "label": "Board",
          "text": "Delivery Slots"
        },
        {
          "key": "c1",
          "label": "Column 1",
          "text": "Now|DELIVERY|Next"
        },
        {
          "key": "c2",
          "label": "Column 2",
          "text": "Doing|DoorDash|Wait"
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
    "id": "dashboard-class-roster",
    "name": "Class Roster",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Canvas",
        "url": "https://www.instructure.com/canvas",
        "note": "Names and whether they are here."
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
        "text": "Page #0c0c0c, type #f2f2f2, accent #ffb000."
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
    "shortPrompt": "Match Canvas for a dashboard screen called Class Roster. Names and whether they are here. Use the stats arrangement. Page #0c0c0c, type #f2f2f2, accent #ffb000.",
    "fullPrompt": "Design a dashboard example called Class Roster, in the manner of Canvas (https://www.instructure.com/canvas). Names and whether they are here. Arrangement: stats. Three figures in a row. The number is larger than the label. Colors: page #0c0c0c, type #f2f2f2, accent #ffb000 used once. Density: Sparse. Do not add a dense table hiding the three numbers. The visible words should include “Class Roster” and this line: Names and whether they are here.",
    "preview": {
      "layout": "stats",
      "page": "#0c0c0c",
      "ink": "#f2f2f2",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Class Roster"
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
    "id": "dashboard-warehouse-count",
    "name": "Warehouse Count",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Shopify",
        "url": "https://www.shopify.com",
        "note": "SKUs and how many are left."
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
        "text": "Page #e4e0d6, type #161616, accent #161616."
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
    "shortPrompt": "Match Shopify for a dashboard screen called Warehouse Count. SKUs and how many are left. Use the table arrangement. Page #e4e0d6, type #161616, accent #161616.",
    "fullPrompt": "Design a dashboard example called Warehouse Count, in the manner of Shopify (https://www.shopify.com). SKUs and how many are left. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #e4e0d6, type #161616, accent #161616 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Warehouse Count” and this line: SKUs and how many are left.",
    "preview": {
      "layout": "table",
      "page": "#e4e0d6",
      "ink": "#161616",
      "accent": "#161616",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Warehouse Count"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "WAREHOUSE1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "WAREHOUSE2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "WAREHOUSE3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "dashboard-fleet-list",
    "name": "Fleet List",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Uber",
        "url": "https://www.uber.com",
        "note": "Cars, state, and minutes away."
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
        "text": "Page #f3ead7, type #231c14, accent #231c14."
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
    "shortPrompt": "Match Uber for a dashboard screen called Fleet List. Cars, state, and minutes away. Use the rows arrangement. Page #f3ead7, type #231c14, accent #231c14.",
    "fullPrompt": "Design a dashboard example called Fleet List, in the manner of Uber (https://www.uber.com). Cars, state, and minutes away. Arrangement: rows. Full-width rows of three facts. Small monospace. Numbers line up. Colors: page #f3ead7, type #231c14, accent #231c14 used once. Density: Tight. Do not add rounded KPI tiles and charts. The visible words should include “Fleet List” and this line: Cars, state, and minutes away.",
    "preview": {
      "layout": "rows",
      "page": "#f3ead7",
      "ink": "#231c14",
      "accent": "#231c14",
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
          "text": "FLEET|OK|4"
        },
        {
          "key": "r2",
          "label": "Row 2",
          "text": "FLEET|OK|8"
        },
        {
          "key": "r3",
          "label": "Row 3",
          "text": "FLEET|OK|12"
        },
        {
          "key": "r4",
          "label": "Row 4",
          "text": "FLEET|OK|16"
        },
        {
          "key": "r5",
          "label": "Row 5",
          "text": "FLEET|OK|20"
        }
      ]
    }
  },
  {
    "id": "dashboard-lab-panel",
    "name": "Lab Panel",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "MyChart",
        "url": "https://www.mychart.org",
        "note": "Tests and whether they are back."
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
        "text": "Page #0b1f3a, type #f4efe4, accent #f2c14e."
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
    "shortPrompt": "Match MyChart for a dashboard screen called Lab Panel. Tests and whether they are back. Use the window arrangement. Page #0b1f3a, type #f4efe4, accent #f2c14e.",
    "fullPrompt": "Design a dashboard example called Lab Panel, in the manner of MyChart (https://www.mychart.org). Tests and whether they are back. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #0b1f3a, type #f4efe4, accent #f2c14e used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Lab Panel” and this line: Tests and whether they are back.",
    "preview": {
      "layout": "window",
      "page": "#0b1f3a",
      "ink": "#f4efe4",
      "accent": "#f2c14e",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Lab Panel"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "Tests and whether"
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
    "id": "dashboard-trading-book",
    "name": "Trading Book",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Robinhood",
        "url": "https://robinhood.com",
        "note": "Symbols and a last price."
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
        "text": "Page #1a1a1a, type #ffffff, accent #e23d28."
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
    "shortPrompt": "Match Robinhood for a dashboard screen called Trading Book. Symbols and a last price. Use the log arrangement. Page #1a1a1a, type #ffffff, accent #e23d28.",
    "fullPrompt": "Design a dashboard example called Trading Book, in the manner of Robinhood (https://robinhood.com). Symbols and a last price. Arrangement: log. One column of log lines. Monospace only. Colors: page #1a1a1a, type #ffffff, accent #e23d28 used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Trading Book” and this line: Symbols and a last price.",
    "preview": {
      "layout": "log",
      "page": "#1a1a1a",
      "ink": "#ffffff",
      "accent": "#e23d28",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open trading-book"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Symbols and a last price.",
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
    "id": "dashboard-server-rack",
    "name": "Server Rack",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Datadog",
        "url": "https://www.datadoghq.com",
        "note": "Hosts and a load number."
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
        "text": "Page #fff8f0, type #3d2914, accent #c2410c."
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
    "shortPrompt": "Match Datadog for a dashboard screen called Server Rack. Hosts and a load number. Use the board arrangement. Page #fff8f0, type #3d2914, accent #c2410c.",
    "fullPrompt": "Design a dashboard example called Server Rack, in the manner of Datadog (https://www.datadoghq.com). Hosts and a load number. Arrangement: board. Three columns of short tasks. Small labels, plain type. Colors: page #fff8f0, type #3d2914, accent #c2410c used once. Density: Medium. Do not add one giant chart and decorative icons. The visible words should include “Server Rack” and this line: Hosts and a load number.",
    "preview": {
      "layout": "board",
      "page": "#fff8f0",
      "ink": "#3d2914",
      "accent": "#c2410c",
      "lines": [
        {
          "key": "title",
          "label": "Board",
          "text": "Server Rack"
        },
        {
          "key": "c1",
          "label": "Column 1",
          "text": "Now|SERVER|Next"
        },
        {
          "key": "c2",
          "label": "Column 2",
          "text": "Doing|Datadog|Wait"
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
    "id": "dashboard-calendar-day",
    "name": "Calendar Day",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Google Calendar",
        "url": "https://calendar.google.com",
        "note": "Three blocks on one day."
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
        "text": "Page #e7f0ea, type #143028, accent #0f6e56."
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
    "shortPrompt": "Match Google Calendar for a dashboard screen called Calendar Day. Three blocks on one day. Use the stats arrangement. Page #e7f0ea, type #143028, accent #0f6e56.",
    "fullPrompt": "Design a dashboard example called Calendar Day, in the manner of Google Calendar (https://calendar.google.com). Three blocks on one day. Arrangement: stats. Three figures in a row. The number is larger than the label. Colors: page #e7f0ea, type #143028, accent #0f6e56 used once. Density: Sparse. Do not add a dense table hiding the three numbers. The visible words should include “Calendar Day” and this line: Three blocks on one day.",
    "preview": {
      "layout": "stats",
      "page": "#e7f0ea",
      "ink": "#143028",
      "accent": "#0f6e56",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Calendar Day"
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
    "id": "dashboard-team-load",
    "name": "Team Load",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Asana",
        "url": "https://asana.com",
        "note": "People and how many tasks they hold."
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
        "text": "Page #f7f3ea, type #2a1818, accent #8c2f39."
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
    "shortPrompt": "Match Asana for a dashboard screen called Team Load. People and how many tasks they hold. Use the table arrangement. Page #f7f3ea, type #2a1818, accent #8c2f39.",
    "fullPrompt": "Design a dashboard example called Team Load, in the manner of Asana (https://asana.com). People and how many tasks they hold. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #f7f3ea, type #2a1818, accent #8c2f39 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Team Load” and this line: People and how many tasks they hold.",
    "preview": {
      "layout": "table",
      "page": "#f7f3ea",
      "ink": "#2a1818",
      "accent": "#8c2f39",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Team Load"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "TEAM1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "TEAM2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "TEAM3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "dashboard-board-three",
    "name": "Board Three",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Trello",
        "url": "https://trello.com",
        "note": "To do, doing, and done."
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
        "text": "Page #101418, type #d7ffe4, accent #7ddea0."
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
    "shortPrompt": "Match Trello for a dashboard screen called Board Three. To do, doing, and done. Use the rows arrangement. Page #101418, type #d7ffe4, accent #7ddea0.",
    "fullPrompt": "Design a dashboard example called Board Three, in the manner of Trello (https://trello.com). To do, doing, and done. Arrangement: rows. Full-width rows of three facts. Small monospace. Numbers line up. Colors: page #101418, type #d7ffe4, accent #7ddea0 used once. Density: Tight. Do not add rounded KPI tiles and charts. The visible words should include “Board Three” and this line: To do, doing, and done.",
    "preview": {
      "layout": "rows",
      "page": "#101418",
      "ink": "#d7ffe4",
      "accent": "#7ddea0",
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
          "text": "BOARD|OK|4"
        },
        {
          "key": "r2",
          "label": "Row 2",
          "text": "BOARD|OK|8"
        },
        {
          "key": "r3",
          "label": "Row 3",
          "text": "BOARD|OK|12"
        },
        {
          "key": "r4",
          "label": "Row 4",
          "text": "BOARD|OK|16"
        },
        {
          "key": "r5",
          "label": "Row 5",
          "text": "BOARD|OK|20"
        }
      ]
    }
  },
  {
    "id": "dashboard-inbox-count",
    "name": "Inbox Count",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Gmail",
        "url": "https://mail.google.com",
        "note": "Unread piles, not a marketing chart."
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
        "text": "Page #efe8f5, type #241833, accent #5b3a8c."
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
    "shortPrompt": "Match Gmail for a dashboard screen called Inbox Count. Unread piles, not a marketing chart. Use the window arrangement. Page #efe8f5, type #241833, accent #5b3a8c.",
    "fullPrompt": "Design a dashboard example called Inbox Count, in the manner of Gmail (https://mail.google.com). Unread piles, not a marketing chart. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #efe8f5, type #241833, accent #5b3a8c used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Inbox Count” and this line: Unread piles, not a marketing chart.",
    "preview": {
      "layout": "window",
      "page": "#efe8f5",
      "ink": "#241833",
      "accent": "#5b3a8c",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Inbox Count"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "Unread piles, not"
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
    "id": "dashboard-transit-board",
    "name": "Transit Board",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "MTA",
        "url": "https://new.mta.info",
        "note": "Lines and whether they are moving."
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
        "text": "Page #f4efe6, type #1c1612, accent #9c3418."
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
    "shortPrompt": "Match MTA for a dashboard screen called Transit Board. Lines and whether they are moving. Use the log arrangement. Page #f4efe6, type #1c1612, accent #9c3418.",
    "fullPrompt": "Design a dashboard example called Transit Board, in the manner of MTA (https://new.mta.info). Lines and whether they are moving. Arrangement: log. One column of log lines. Monospace only. Colors: page #f4efe6, type #1c1612, accent #9c3418 used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Transit Board” and this line: Lines and whether they are moving.",
    "preview": {
      "layout": "log",
      "page": "#f4efe6",
      "ink": "#1c1612",
      "accent": "#9c3418",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open transit-board"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Lines and whether they are moving.",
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
    "id": "dashboard-payroll-run",
    "name": "Payroll Run",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Gusto",
        "url": "https://gusto.com",
        "note": "A pay run and who is still missing."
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
        "text": "Page #ffffff, type #1d1d1f, accent #6e6e73."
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
    "shortPrompt": "Match Gusto for a dashboard screen called Payroll Run. A pay run and who is still missing. Use the board arrangement. Page #ffffff, type #1d1d1f, accent #6e6e73.",
    "fullPrompt": "Design a dashboard example called Payroll Run, in the manner of Gusto (https://gusto.com). A pay run and who is still missing. Arrangement: board. Three columns of short tasks. Small labels, plain type. Colors: page #ffffff, type #1d1d1f, accent #6e6e73 used once. Density: Medium. Do not add one giant chart and decorative icons. The visible words should include “Payroll Run” and this line: A pay run and who is still missing.",
    "preview": {
      "layout": "board",
      "page": "#ffffff",
      "ink": "#1d1d1f",
      "accent": "#6e6e73",
      "lines": [
        {
          "key": "title",
          "label": "Board",
          "text": "Payroll Run"
        },
        {
          "key": "c1",
          "label": "Column 1",
          "text": "Now|PAYROLL|Next"
        },
        {
          "key": "c2",
          "label": "Column 2",
          "text": "Doing|Gusto|Wait"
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
    "id": "dashboard-stock-low",
    "name": "Stock Low",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "Square",
        "url": "https://squareup.com",
        "note": "Items under the count you set."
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
        "text": "Page #2c1810, type #f3e6d0, accent #e0a15a."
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
    "shortPrompt": "Match Square for a dashboard screen called Stock Low. Items under the count you set. Use the stats arrangement. Page #2c1810, type #f3e6d0, accent #e0a15a.",
    "fullPrompt": "Design a dashboard example called Stock Low, in the manner of Square (https://squareup.com). Items under the count you set. Arrangement: stats. Three figures in a row. The number is larger than the label. Colors: page #2c1810, type #f3e6d0, accent #e0a15a used once. Density: Sparse. Do not add a dense table hiding the three numbers. The visible words should include “Stock Low” and this line: Items under the count you set.",
    "preview": {
      "layout": "stats",
      "page": "#2c1810",
      "ink": "#f3e6d0",
      "accent": "#e0a15a",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Stock Low"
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
    "id": "dashboard-on-call",
    "name": "On Call",
    "uses": [
      "dashboard"
    ],
    "references": [
      {
        "name": "PagerDuty",
        "url": "https://www.pagerduty.com",
        "note": "Who is up, and what is open."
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
        "text": "Page #e8eef6, type #10233f, accent #1d4e89."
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
    "shortPrompt": "Match PagerDuty for a dashboard screen called On Call. Who is up, and what is open. Use the table arrangement. Page #e8eef6, type #10233f, accent #1d4e89.",
    "fullPrompt": "Design a dashboard example called On Call, in the manner of PagerDuty (https://www.pagerduty.com). Who is up, and what is open. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #e8eef6, type #10233f, accent #1d4e89 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “On Call” and this line: Who is up, and what is open.",
    "preview": {
      "layout": "table",
      "page": "#e8eef6",
      "ink": "#10233f",
      "accent": "#1d4e89",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "On Call"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "ON1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "ON2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "ON3|Item 3|$18"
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
    "id": "form-heavy-pass-gate",
    "name": "Pass Gate",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "1Password",
        "url": "https://1password.com",
        "note": "A password field and nothing cute."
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
        "text": "Page #0e3b32, type #c6a56a, accent #c6a56a."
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
    "shortPrompt": "Match 1Password for a form heavy screen called Pass Gate. A password field and nothing cute. Use the form arrangement. Page #0e3b32, type #c6a56a, accent #c6a56a.",
    "fullPrompt": "Design a form heavy example called Pass Gate, in the manner of 1Password (https://1password.com). A password field and nothing cute. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #0e3b32, type #c6a56a, accent #c6a56a used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Pass Gate” and this line: A password field and nothing cute.",
    "preview": {
      "layout": "form",
      "page": "#0e3b32",
      "ink": "#c6a56a",
      "accent": "#c6a56a",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Pass Gate"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "A password field and nothing cute.",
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
    "id": "form-heavy-ship-choice",
    "name": "Ship Choice",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Amazon",
        "url": "https://www.amazon.com",
        "note": "Two speeds and a confirm."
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
        "text": "Page #f6f6ef, type #000000, accent #ff6600."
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
    "shortPrompt": "Match Amazon for a form heavy screen called Ship Choice. Two speeds and a confirm. Use the ledger arrangement. Page #f6f6ef, type #000000, accent #ff6600.",
    "fullPrompt": "Design a form heavy example called Ship Choice, in the manner of Amazon (https://www.amazon.com). Two speeds and a confirm. Arrangement: ledger. Numbered rows on rules. Serif labels, monospace answers. Colors: page #f6f6ef, type #000000, accent #ff6600 used once. Density: Medium. Do not add floating labels and icon buttons. The visible words should include “Ship Choice” and this line: Two speeds and a confirm.",
    "preview": {
      "layout": "ledger",
      "page": "#f6f6ef",
      "ink": "#000000",
      "accent": "#ff6600",
      "lines": [
        {
          "key": "form",
          "label": "Form",
          "text": "SHIP"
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
          "text": "Ship Choice"
        },
        {
          "key": "l2",
          "label": "Label 2",
          "text": "2. Note"
        },
        {
          "key": "v2",
          "label": "Value 2",
          "text": "Two speeds and"
        }
      ]
    }
  },
  {
    "id": "form-heavy-scale-five",
    "name": "Scale Five",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Typeform",
        "url": "https://www.typeform.com",
        "note": "One question and a short scale."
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
        "text": "Page #121212, type #ffffff, accent #1ed760."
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
    "shortPrompt": "Match Typeform for a form heavy screen called Scale Five. One question and a short scale. Use the window arrangement. Page #121212, type #ffffff, accent #1ed760.",
    "fullPrompt": "Design a form heavy example called Scale Five, in the manner of Typeform (https://www.typeform.com). One question and a short scale. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #121212, type #ffffff, accent #1ed760 used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Scale Five” and this line: One question and a short scale.",
    "preview": {
      "layout": "window",
      "page": "#121212",
      "ink": "#ffffff",
      "accent": "#1ed760",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Scale Five"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "One question and"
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
    "id": "form-heavy-waiver-sign",
    "name": "Waiver Sign",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "DocuSign",
        "url": "https://www.docusign.com",
        "note": "A sentence and a place to sign."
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
        "text": "Page #f2f2f7, type #000000, accent #007aff."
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
    "shortPrompt": "Match DocuSign for a form heavy screen called Waiver Sign. A sentence and a place to sign. Use the stack arrangement. Page #f2f2f7, type #000000, accent #007aff.",
    "fullPrompt": "Design a form heavy example called Waiver Sign, in the manner of DocuSign (https://www.docusign.com). A sentence and a place to sign. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #f2f2f7, type #000000, accent #007aff used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Waiver Sign” and this line: A sentence and a place to sign.",
    "preview": {
      "layout": "stack",
      "page": "#f2f2f7",
      "ink": "#000000",
      "accent": "#007aff",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "WAIVER"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Waiver Sign"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "A sentence and a place to sign.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on DocuSign."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Waiver Sign"
        }
      ]
    }
  },
  {
    "id": "form-heavy-book-slot",
    "name": "Book Slot",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Calendly",
        "url": "https://calendly.com",
        "note": "A day and a time, then continue."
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
        "text": "Page #100e08, type #ffb000, accent #ffb000."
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
    "shortPrompt": "Match Calendly for a form heavy screen called Book Slot. A day and a time, then continue. Use the groups arrangement. Page #100e08, type #ffb000, accent #ffb000.",
    "fullPrompt": "Design a form heavy example called Book Slot, in the manner of Calendly (https://calendly.com). A day and a time, then continue. Arrangement: groups. A section label and setting rows. System sans. Value on the right. Colors: page #100e08, type #ffb000, accent #ffb000 used once. Density: Comfortable rows. Do not add desktop window chrome on every row. The visible words should include “Book Slot” and this line: A day and a time, then continue.",
    "preview": {
      "layout": "groups",
      "page": "#100e08",
      "ink": "#ffb000",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Book Slot"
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
          "text": "BOOK"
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
    "id": "form-heavy-give-amount",
    "name": "Give Amount",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "GoFundMe",
        "url": "https://www.gofundme.com",
        "note": "Three amounts and a custom line."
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
        "text": "Page #0c0c0c, type #f2f2f2, accent #ffb000."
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
    "shortPrompt": "Match GoFundMe for a form heavy screen called Give Amount. Three amounts and a custom line. Use the form arrangement. Page #0c0c0c, type #f2f2f2, accent #ffb000.",
    "fullPrompt": "Design a form heavy example called Give Amount, in the manner of GoFundMe (https://www.gofundme.com). Three amounts and a custom line. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #0c0c0c, type #f2f2f2, accent #ffb000 used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Give Amount” and this line: Three amounts and a custom line.",
    "preview": {
      "layout": "form",
      "page": "#0c0c0c",
      "ink": "#f2f2f2",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Give Amount"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "Three amounts and a custom line.",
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
    "id": "form-heavy-apply-long",
    "name": "Apply Long",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Common App",
        "url": "https://www.commonapp.org",
        "note": "A school question with a short answer."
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
        "text": "Page #e4e0d6, type #161616, accent #161616."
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
    "shortPrompt": "Match Common App for a form heavy screen called Apply Long. A school question with a short answer. Use the ledger arrangement. Page #e4e0d6, type #161616, accent #161616.",
    "fullPrompt": "Design a form heavy example called Apply Long, in the manner of Common App (https://www.commonapp.org). A school question with a short answer. Arrangement: ledger. Numbered rows on rules. Serif labels, monospace answers. Colors: page #e4e0d6, type #161616, accent #161616 used once. Density: Medium. Do not add floating labels and icon buttons. The visible words should include “Apply Long” and this line: A school question with a short answer.",
    "preview": {
      "layout": "ledger",
      "page": "#e4e0d6",
      "ink": "#161616",
      "accent": "#161616",
      "lines": [
        {
          "key": "form",
          "label": "Form",
          "text": "APPLY"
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
          "text": "Apply Long"
        },
        {
          "key": "l2",
          "label": "Label 2",
          "text": "2. Note"
        },
        {
          "key": "v2",
          "label": "Value 2",
          "text": "A school question"
        }
      ]
    }
  },
  {
    "id": "form-heavy-coupon-line",
    "name": "Coupon Line",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Target",
        "url": "https://www.target.com",
        "note": "A code field and an apply button."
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
        "text": "Page #f3ead7, type #231c14, accent #231c14."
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
    "shortPrompt": "Match Target for a form heavy screen called Coupon Line. A code field and an apply button. Use the window arrangement. Page #f3ead7, type #231c14, accent #231c14.",
    "fullPrompt": "Design a form heavy example called Coupon Line, in the manner of Target (https://www.target.com). A code field and an apply button. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #f3ead7, type #231c14, accent #231c14 used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Coupon Line” and this line: A code field and an apply button.",
    "preview": {
      "layout": "window",
      "page": "#f3ead7",
      "ink": "#231c14",
      "accent": "#231c14",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Coupon Line"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "A code field"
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
    "id": "form-heavy-contact-card",
    "name": "Contact Card",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Apple Contacts",
        "url": "https://www.apple.com/ios/contacts/",
        "note": "Name and number on a card."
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
        "text": "Page #0b1f3a, type #f4efe4, accent #f2c14e."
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
    "shortPrompt": "Match Apple Contacts for a form heavy screen called Contact Card. Name and number on a card. Use the stack arrangement. Page #0b1f3a, type #f4efe4, accent #f2c14e.",
    "fullPrompt": "Design a form heavy example called Contact Card, in the manner of Apple Contacts (https://www.apple.com/ios/contacts/). Name and number on a card. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #0b1f3a, type #f4efe4, accent #f2c14e used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Contact Card” and this line: Name and number on a card.",
    "preview": {
      "layout": "stack",
      "page": "#0b1f3a",
      "ink": "#f4efe4",
      "accent": "#f2c14e",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "CONTACT"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Contact Card"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "Name and number on a card.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Apple Contacts."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Contact Card"
        }
      ]
    }
  },
  {
    "id": "form-heavy-feedback-box",
    "name": "Feedback Box",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Intercom",
        "url": "https://www.intercom.com",
        "note": "One question and a text box."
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
        "text": "Page #1a1a1a, type #ffffff, accent #e23d28."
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
    "shortPrompt": "Match Intercom for a form heavy screen called Feedback Box. One question and a text box. Use the groups arrangement. Page #1a1a1a, type #ffffff, accent #e23d28.",
    "fullPrompt": "Design a form heavy example called Feedback Box, in the manner of Intercom (https://www.intercom.com). One question and a text box. Arrangement: groups. A section label and setting rows. System sans. Value on the right. Colors: page #1a1a1a, type #ffffff, accent #e23d28 used once. Density: Comfortable rows. Do not add desktop window chrome on every row. The visible words should include “Feedback Box” and this line: One question and a text box.",
    "preview": {
      "layout": "groups",
      "page": "#1a1a1a",
      "ink": "#ffffff",
      "accent": "#e23d28",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Feedback Box"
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
          "text": "FEEDBACK"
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
    "id": "form-heavy-edit-profile",
    "name": "Edit Profile",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Instagram",
        "url": "https://www.instagram.com",
        "note": "Name, handle, and a save."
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
        "text": "Page #fff8f0, type #3d2914, accent #c2410c."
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
    "shortPrompt": "Match Instagram for a form heavy screen called Edit Profile. Name, handle, and a save. Use the form arrangement. Page #fff8f0, type #3d2914, accent #c2410c.",
    "fullPrompt": "Design a form heavy example called Edit Profile, in the manner of Instagram (https://www.instagram.com). Name, handle, and a save. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #fff8f0, type #3d2914, accent #c2410c used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Edit Profile” and this line: Name, handle, and a save.",
    "preview": {
      "layout": "form",
      "page": "#fff8f0",
      "ink": "#3d2914",
      "accent": "#c2410c",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Edit Profile"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "Name, handle, and a save.",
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
    "id": "form-heavy-two-questions",
    "name": "Two Questions",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "GOV.UK",
        "url": "https://www.gov.uk",
        "note": "Two fields and a continue."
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
        "text": "Page #e7f0ea, type #143028, accent #0f6e56."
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
    "shortPrompt": "Match GOV.UK for a form heavy screen called Two Questions. Two fields and a continue. Use the ledger arrangement. Page #e7f0ea, type #143028, accent #0f6e56.",
    "fullPrompt": "Design a form heavy example called Two Questions, in the manner of GOV.UK (https://www.gov.uk). Two fields and a continue. Arrangement: ledger. Numbered rows on rules. Serif labels, monospace answers. Colors: page #e7f0ea, type #143028, accent #0f6e56 used once. Density: Medium. Do not add floating labels and icon buttons. The visible words should include “Two Questions” and this line: Two fields and a continue.",
    "preview": {
      "layout": "ledger",
      "page": "#e7f0ea",
      "ink": "#143028",
      "accent": "#0f6e56",
      "lines": [
        {
          "key": "form",
          "label": "Form",
          "text": "TWO"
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
          "text": "Two Questions"
        },
        {
          "key": "l2",
          "label": "Label 2",
          "text": "2. Note"
        },
        {
          "key": "v2",
          "label": "Value 2",
          "text": "Two fields and"
        }
      ]
    }
  },
  {
    "id": "form-heavy-ask-file",
    "name": "Ask File",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Dropbox",
        "url": "https://www.dropbox.com",
        "note": "A file name and an upload line."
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
        "text": "Page #f7f3ea, type #2a1818, accent #8c2f39."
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
    "shortPrompt": "Match Dropbox for a form heavy screen called Ask File. A file name and an upload line. Use the window arrangement. Page #f7f3ea, type #2a1818, accent #8c2f39.",
    "fullPrompt": "Design a form heavy example called Ask File, in the manner of Dropbox (https://www.dropbox.com). A file name and an upload line. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #f7f3ea, type #2a1818, accent #8c2f39 used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Ask File” and this line: A file name and an upload line.",
    "preview": {
      "layout": "window",
      "page": "#f7f3ea",
      "ink": "#2a1818",
      "accent": "#8c2f39",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Ask File"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "A file name"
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
    "id": "form-heavy-pick-one",
    "name": "Pick One",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Google Forms",
        "url": "https://docs.google.com/forms",
        "note": "A question and three choices."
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
        "text": "Page #101418, type #d7ffe4, accent #7ddea0."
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
    "shortPrompt": "Match Google Forms for a form heavy screen called Pick One. A question and three choices. Use the stack arrangement. Page #101418, type #d7ffe4, accent #7ddea0.",
    "fullPrompt": "Design a form heavy example called Pick One, in the manner of Google Forms (https://docs.google.com/forms). A question and three choices. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #101418, type #d7ffe4, accent #7ddea0 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Pick One” and this line: A question and three choices.",
    "preview": {
      "layout": "stack",
      "page": "#101418",
      "ink": "#d7ffe4",
      "accent": "#7ddea0",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "PICK"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Pick One"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "A question and three choices.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Google Forms."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Pick One"
        }
      ]
    }
  },
  {
    "id": "form-heavy-gift-note",
    "name": "Gift Note",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Etsy",
        "url": "https://www.etsy.com",
        "note": "A short note to include."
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
        "text": "Page #efe8f5, type #241833, accent #5b3a8c."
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
    "shortPrompt": "Match Etsy for a form heavy screen called Gift Note. A short note to include. Use the groups arrangement. Page #efe8f5, type #241833, accent #5b3a8c.",
    "fullPrompt": "Design a form heavy example called Gift Note, in the manner of Etsy (https://www.etsy.com). A short note to include. Arrangement: groups. A section label and setting rows. System sans. Value on the right. Colors: page #efe8f5, type #241833, accent #5b3a8c used once. Density: Comfortable rows. Do not add desktop window chrome on every row. The visible words should include “Gift Note” and this line: A short note to include.",
    "preview": {
      "layout": "groups",
      "page": "#efe8f5",
      "ink": "#241833",
      "accent": "#5b3a8c",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Gift Note"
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
          "text": "GIFT"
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
    "id": "form-heavy-return-why",
    "name": "Return Why",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Amazon",
        "url": "https://www.amazon.com",
        "note": "A reason and a next button."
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
        "text": "Page #f4efe6, type #1c1612, accent #9c3418."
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
    "shortPrompt": "Match Amazon for a form heavy screen called Return Why. A reason and a next button. Use the form arrangement. Page #f4efe6, type #1c1612, accent #9c3418.",
    "fullPrompt": "Design a form heavy example called Return Why, in the manner of Amazon (https://www.amazon.com). A reason and a next button. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #f4efe6, type #1c1612, accent #9c3418 used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Return Why” and this line: A reason and a next button.",
    "preview": {
      "layout": "form",
      "page": "#f4efe6",
      "ink": "#1c1612",
      "accent": "#9c3418",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Return Why"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "A reason and a next button.",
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
    "id": "form-heavy-seat-form",
    "name": "Seat Form",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Ticketmaster",
        "url": "https://www.ticketmaster.com",
        "note": "Section, row, and seat."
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
        "text": "Page #ffffff, type #1d1d1f, accent #6e6e73."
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
    "shortPrompt": "Match Ticketmaster for a form heavy screen called Seat Form. Section, row, and seat. Use the ledger arrangement. Page #ffffff, type #1d1d1f, accent #6e6e73.",
    "fullPrompt": "Design a form heavy example called Seat Form, in the manner of Ticketmaster (https://www.ticketmaster.com). Section, row, and seat. Arrangement: ledger. Numbered rows on rules. Serif labels, monospace answers. Colors: page #ffffff, type #1d1d1f, accent #6e6e73 used once. Density: Medium. Do not add floating labels and icon buttons. The visible words should include “Seat Form” and this line: Section, row, and seat.",
    "preview": {
      "layout": "ledger",
      "page": "#ffffff",
      "ink": "#1d1d1f",
      "accent": "#6e6e73",
      "lines": [
        {
          "key": "form",
          "label": "Form",
          "text": "SEAT"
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
          "text": "Seat Form"
        },
        {
          "key": "l2",
          "label": "Label 2",
          "text": "2. Note"
        },
        {
          "key": "v2",
          "label": "Value 2",
          "text": "Section, row, and"
        }
      ]
    }
  },
  {
    "id": "form-heavy-cover-yes",
    "name": "Cover Yes",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "HealthCare.gov",
        "url": "https://www.healthcare.gov",
        "note": "A yes or no about coverage."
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
        "text": "Page #2c1810, type #f3e6d0, accent #e0a15a."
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
    "shortPrompt": "Match HealthCare.gov for a form heavy screen called Cover Yes. A yes or no about coverage. Use the window arrangement. Page #2c1810, type #f3e6d0, accent #e0a15a.",
    "fullPrompt": "Design a form heavy example called Cover Yes, in the manner of HealthCare.gov (https://www.healthcare.gov). A yes or no about coverage. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #2c1810, type #f3e6d0, accent #e0a15a used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Cover Yes” and this line: A yes or no about coverage.",
    "preview": {
      "layout": "window",
      "page": "#2c1810",
      "ink": "#f3e6d0",
      "accent": "#e0a15a",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Cover Yes"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "A yes or"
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
    "id": "form-heavy-sign-gate",
    "name": "Sign Gate",
    "uses": [
      "form-heavy"
    ],
    "references": [
      {
        "name": "Google",
        "url": "https://accounts.google.com",
        "note": "Email, then next."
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
        "text": "Page #e8eef6, type #10233f, accent #1d4e89."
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
    "shortPrompt": "Match Google for a form heavy screen called Sign Gate. Email, then next. Use the stack arrangement. Page #e8eef6, type #10233f, accent #1d4e89.",
    "fullPrompt": "Design a form heavy example called Sign Gate, in the manner of Google (https://accounts.google.com). Email, then next. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #e8eef6, type #10233f, accent #1d4e89 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Sign Gate” and this line: Email, then next.",
    "preview": {
      "layout": "stack",
      "page": "#e8eef6",
      "ink": "#10233f",
      "accent": "#1d4e89",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "SIGN"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Sign Gate"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "Email, then next.",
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
          "text": "Sign Gate"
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
    "id": "marketing-evening-covers",
    "name": "Evening Covers",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Spotify",
        "url": "https://open.spotify.com",
        "note": "A dark greeting and four covers."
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
        "text": "Page #f6f6ef, type #000000, accent #ff6600."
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
    "shortPrompt": "Match Spotify for a marketing screen called Evening Covers. A dark greeting and four covers. Use the poster arrangement. Page #f6f6ef, type #000000, accent #ff6600.",
    "fullPrompt": "Design a marketing example called Evening Covers, in the manner of Spotify (https://open.spotify.com). A dark greeting and four covers. Arrangement: poster. A big word, a short line, and one mark. Grotesque, cropped tight. Colors: page #f6f6ef, type #000000, accent #ff6600 used once. Density: Sparse. Do not add rounded cards, icon rows, and a second button. The visible words should include “Evening Covers” and this line: A dark greeting and four covers.",
    "preview": {
      "layout": "poster",
      "page": "#f6f6ef",
      "ink": "#000000",
      "accent": "#ff6600",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "EVENING"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Evening\nCovers",
          "rows": 2
        },
        {
          "key": "body",
          "label": "Body",
          "text": "A dark greeting and four covers.",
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
    "id": "marketing-air-name",
    "name": "Air Name",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Apple",
        "url": "https://www.apple.com",
        "note": "Centered product type and one sentence."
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
        "text": "Page #121212, type #ffffff, accent #1ed760."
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
    "shortPrompt": "Match Apple for a marketing screen called Air Name. Centered product type and one sentence. Use the split arrangement. Page #121212, type #ffffff, accent #1ed760.",
    "fullPrompt": "Design a marketing example called Air Name, in the manner of Apple (https://www.apple.com). Centered product type and one sentence. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #121212, type #ffffff, accent #1ed760 used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Air Name” and this line: Centered product type and one sentence.",
    "preview": {
      "layout": "split",
      "page": "#121212",
      "ink": "#ffffff",
      "accent": "#1ed760",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Air\nName",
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
    "id": "marketing-quote-wall",
    "name": "Quote Wall",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "The New York Times",
        "url": "https://www.nytimes.com",
        "note": "One pull quote from a story."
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
        "text": "Page #f2f2f7, type #000000, accent #007aff."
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
    "shortPrompt": "Match The New York Times for a marketing screen called Quote Wall. One pull quote from a story. Use the quote arrangement. Page #f2f2f7, type #000000, accent #007aff.",
    "fullPrompt": "Design a marketing example called Quote Wall, in the manner of The New York Times (https://www.nytimes.com). One pull quote from a story. Arrangement: quote. One large quote and a name. Serif, italic quote. Colors: page #f2f2f7, type #000000, accent #007aff used once. Density: Airy. Do not add a row of logos under the quote. The visible words should include “Quote Wall” and this line: One pull quote from a story.",
    "preview": {
      "layout": "quote",
      "page": "#f2f2f7",
      "ink": "#000000",
      "accent": "#007aff",
      "lines": [
        {
          "key": "quote",
          "label": "Quote",
          "text": "One pull quote from a story.",
          "rows": 3
        },
        {
          "key": "by",
          "label": "Name",
          "text": "Quote Wall"
        }
      ]
    }
  },
  {
    "id": "marketing-founder-note",
    "name": "Founder Note",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Stripe",
        "url": "https://stripe.com",
        "note": "A short letter from the people who built it."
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
        "text": "Page #100e08, type #ffb000, accent #ffb000."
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
    "shortPrompt": "Match Stripe for a marketing screen called Founder Note. A short letter from the people who built it. Use the essay arrangement. Page #100e08, type #ffb000, accent #ffb000.",
    "fullPrompt": "Design a marketing example called Founder Note, in the manner of Stripe (https://stripe.com). A short letter from the people who built it. Arrangement: essay. A kicker, a headline, and a deck. Old-style serif. Colors: page #100e08, type #ffb000, accent #ffb000 used once. Density: Airy. Do not add cards, buttons, and a bright accent. The visible words should include “Founder Note” and this line: A short letter from the people who built it.",
    "preview": {
      "layout": "essay",
      "page": "#100e08",
      "ink": "#ffb000",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "FOUNDER"
        },
        {
          "key": "title",
          "label": "Headline",
          "text": "Founder Note"
        },
        {
          "key": "deck",
          "label": "Deck",
          "text": "A short letter from the people who built it.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "marketing-city-guide",
    "name": "City Guide",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Airbnb",
        "url": "https://www.airbnb.com",
        "note": "A neighborhood and why you would stay."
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
        "text": "Page #0c0c0c, type #f2f2f2, accent #ffb000."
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
    "shortPrompt": "Match Airbnb for a marketing screen called City Guide. A neighborhood and why you would stay. Use the shop arrangement. Page #0c0c0c, type #f2f2f2, accent #ffb000.",
    "fullPrompt": "Design a marketing example called City Guide, in the manner of Airbnb (https://www.airbnb.com). A neighborhood and why you would stay. Arrangement: shop. Name, price, one fact, one bar. The price is as loud as the name. Colors: page #0c0c0c, type #f2f2f2, accent #ffb000 used once. Density: Medium. Do not add a tiny gray price. The visible words should include “City Guide” and this line: A neighborhood and why you would stay.",
    "preview": {
      "layout": "shop",
      "page": "#0c0c0c",
      "ink": "#f2f2f2",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "name",
          "label": "Product",
          "text": "CITY"
        },
        {
          "key": "price",
          "label": "Price",
          "text": "$24"
        },
        {
          "key": "fact",
          "label": "Fact",
          "text": "A neighborhood and why you would stay.",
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
    "id": "marketing-membership",
    "name": "Membership",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "The Guardian",
        "url": "https://www.theguardian.com",
        "note": "A reason to support the work."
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
        "text": "Page #e4e0d6, type #161616, accent #161616."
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
    "shortPrompt": "Match The Guardian for a marketing screen called Membership. A reason to support the work. Use the center arrangement. Page #e4e0d6, type #161616, accent #161616.",
    "fullPrompt": "Design a marketing example called Membership, in the manner of The Guardian (https://www.theguardian.com). A reason to support the work. Arrangement: center. Everything is centered. A large name and one gray-or-quiet line. Colors: page #e4e0d6, type #161616, accent #161616 used once. Density: Mostly empty. Do not add sidebars, borders, and a feature list. The visible words should include “Membership” and this line: A reason to support the work.",
    "preview": {
      "layout": "center",
      "page": "#e4e0d6",
      "ink": "#161616",
      "accent": "#161616",
      "lines": [
        {
          "key": "title",
          "label": "Name",
          "text": "Membership"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "A reason to support the work.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "marketing-drop-week",
    "name": "Drop Week",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Nike",
        "url": "https://www.nike.com",
        "note": "A product drop with a date."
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
        "text": "Page #f3ead7, type #231c14, accent #231c14."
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
    "shortPrompt": "Match Nike for a marketing screen called Drop Week. A product drop with a date. Use the poster arrangement. Page #f3ead7, type #231c14, accent #231c14.",
    "fullPrompt": "Design a marketing example called Drop Week, in the manner of Nike (https://www.nike.com). A product drop with a date. Arrangement: poster. A big word, a short line, and one mark. Grotesque, cropped tight. Colors: page #f3ead7, type #231c14, accent #231c14 used once. Density: Sparse. Do not add rounded cards, icon rows, and a second button. The visible words should include “Drop Week” and this line: A product drop with a date.",
    "preview": {
      "layout": "poster",
      "page": "#f3ead7",
      "ink": "#231c14",
      "accent": "#231c14",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "DROP"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Drop\nWeek",
          "rows": 2
        },
        {
          "key": "body",
          "label": "Body",
          "text": "A product drop with a date.",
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
    "id": "marketing-press-line",
    "name": "Press Line",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "The Verge",
        "url": "https://www.theverge.com",
        "note": "A headline that could run as a review."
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
        "text": "Page #0b1f3a, type #f4efe4, accent #f2c14e."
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
    "shortPrompt": "Match The Verge for a marketing screen called Press Line. A headline that could run as a review. Use the split arrangement. Page #0b1f3a, type #f4efe4, accent #f2c14e.",
    "fullPrompt": "Design a marketing example called Press Line, in the manner of The Verge (https://www.theverge.com). A headline that could run as a review. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #0b1f3a, type #f4efe4, accent #f2c14e used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Press Line” and this line: A headline that could run as a review.",
    "preview": {
      "layout": "split",
      "page": "#0b1f3a",
      "ink": "#f4efe4",
      "accent": "#f2c14e",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Press\nLine",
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
    "id": "marketing-two-offers",
    "name": "Two Offers",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Spotify",
        "url": "https://www.spotify.com/premium",
        "note": "Free and paid, side by side, still sparse."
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
        "text": "Page #1a1a1a, type #ffffff, accent #e23d28."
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
    "shortPrompt": "Match Spotify for a marketing screen called Two Offers. Free and paid, side by side, still sparse. Use the quote arrangement. Page #1a1a1a, type #ffffff, accent #e23d28.",
    "fullPrompt": "Design a marketing example called Two Offers, in the manner of Spotify (https://www.spotify.com/premium). Free and paid, side by side, still sparse. Arrangement: quote. One large quote and a name. Serif, italic quote. Colors: page #1a1a1a, type #ffffff, accent #e23d28 used once. Density: Airy. Do not add a row of logos under the quote. The visible words should include “Two Offers” and this line: Free and paid, side by side, still sparse.",
    "preview": {
      "layout": "quote",
      "page": "#1a1a1a",
      "ink": "#ffffff",
      "accent": "#e23d28",
      "lines": [
        {
          "key": "quote",
          "label": "Quote",
          "text": "Free and paid, side by side, still sparse.",
          "rows": 3
        },
        {
          "key": "by",
          "label": "Name",
          "text": "Two Offers"
        }
      ]
    }
  },
  {
    "id": "marketing-benefit-stack",
    "name": "Benefit Stack",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Notion",
        "url": "https://www.notion.com",
        "note": "Three promises, no icon row."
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
        "text": "Page #fff8f0, type #3d2914, accent #c2410c."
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
    "shortPrompt": "Match Notion for a marketing screen called Benefit Stack. Three promises, no icon row. Use the essay arrangement. Page #fff8f0, type #3d2914, accent #c2410c.",
    "fullPrompt": "Design a marketing example called Benefit Stack, in the manner of Notion (https://www.notion.com). Three promises, no icon row. Arrangement: essay. A kicker, a headline, and a deck. Old-style serif. Colors: page #fff8f0, type #3d2914, accent #c2410c used once. Density: Airy. Do not add cards, buttons, and a bright accent. The visible words should include “Benefit Stack” and this line: Three promises, no icon row.",
    "preview": {
      "layout": "essay",
      "page": "#fff8f0",
      "ink": "#3d2914",
      "accent": "#c2410c",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "BENEFIT"
        },
        {
          "key": "title",
          "label": "Headline",
          "text": "Benefit Stack"
        },
        {
          "key": "deck",
          "label": "Deck",
          "text": "Three promises, no icon row.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "marketing-season-note",
    "name": "Season Note",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Patagonia",
        "url": "https://www.patagonia.com",
        "note": "A season and what it is for."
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
        "text": "Page #e7f0ea, type #143028, accent #0f6e56."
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
    "shortPrompt": "Match Patagonia for a marketing screen called Season Note. A season and what it is for. Use the shop arrangement. Page #e7f0ea, type #143028, accent #0f6e56.",
    "fullPrompt": "Design a marketing example called Season Note, in the manner of Patagonia (https://www.patagonia.com). A season and what it is for. Arrangement: shop. Name, price, one fact, one bar. The price is as loud as the name. Colors: page #e7f0ea, type #143028, accent #0f6e56 used once. Density: Medium. Do not add a tiny gray price. The visible words should include “Season Note” and this line: A season and what it is for.",
    "preview": {
      "layout": "shop",
      "page": "#e7f0ea",
      "ink": "#143028",
      "accent": "#0f6e56",
      "lines": [
        {
          "key": "name",
          "label": "Product",
          "text": "SEASON"
        },
        {
          "key": "price",
          "label": "Price",
          "text": "$24"
        },
        {
          "key": "fact",
          "label": "Fact",
          "text": "A season and what it is for.",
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
    "id": "marketing-pledge-card",
    "name": "Pledge Card",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Kickstarter",
        "url": "https://www.kickstarter.com",
        "note": "A reward and a price."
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
        "text": "Page #f7f3ea, type #2a1818, accent #8c2f39."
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
    "shortPrompt": "Match Kickstarter for a marketing screen called Pledge Card. A reward and a price. Use the center arrangement. Page #f7f3ea, type #2a1818, accent #8c2f39.",
    "fullPrompt": "Design a marketing example called Pledge Card, in the manner of Kickstarter (https://www.kickstarter.com). A reward and a price. Arrangement: center. Everything is centered. A large name and one gray-or-quiet line. Colors: page #f7f3ea, type #2a1818, accent #8c2f39 used once. Density: Mostly empty. Do not add sidebars, borders, and a feature list. The visible words should include “Pledge Card” and this line: A reward and a price.",
    "preview": {
      "layout": "center",
      "page": "#f7f3ea",
      "ink": "#2a1818",
      "accent": "#8c2f39",
      "lines": [
        {
          "key": "title",
          "label": "Name",
          "text": "Pledge Card"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "A reward and a price.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "marketing-subscribe-ask",
    "name": "Subscribe Ask",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Substack",
        "url": "https://substack.com",
        "note": "A publication and a subscribe line."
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
        "text": "Page #101418, type #d7ffe4, accent #7ddea0."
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
    "shortPrompt": "Match Substack for a marketing screen called Subscribe Ask. A publication and a subscribe line. Use the poster arrangement. Page #101418, type #d7ffe4, accent #7ddea0.",
    "fullPrompt": "Design a marketing example called Subscribe Ask, in the manner of Substack (https://substack.com). A publication and a subscribe line. Arrangement: poster. A big word, a short line, and one mark. Grotesque, cropped tight. Colors: page #101418, type #d7ffe4, accent #7ddea0 used once. Density: Sparse. Do not add rounded cards, icon rows, and a second button. The visible words should include “Subscribe Ask” and this line: A publication and a subscribe line.",
    "preview": {
      "layout": "poster",
      "page": "#101418",
      "ink": "#d7ffe4",
      "accent": "#7ddea0",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "SUBSCRIBE"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Subscribe\nAsk",
          "rows": 2
        },
        {
          "key": "body",
          "label": "Body",
          "text": "A publication and a subscribe line.",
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
    "id": "marketing-learn-pitch",
    "name": "Learn Pitch",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Duolingo",
        "url": "https://www.duolingo.com",
        "note": "A language and a daily promise."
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
        "text": "Page #efe8f5, type #241833, accent #5b3a8c."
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
    "shortPrompt": "Match Duolingo for a marketing screen called Learn Pitch. A language and a daily promise. Use the split arrangement. Page #efe8f5, type #241833, accent #5b3a8c.",
    "fullPrompt": "Design a marketing example called Learn Pitch, in the manner of Duolingo (https://www.duolingo.com). A language and a daily promise. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #efe8f5, type #241833, accent #5b3a8c used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Learn Pitch” and this line: A language and a daily promise.",
    "preview": {
      "layout": "split",
      "page": "#efe8f5",
      "ink": "#241833",
      "accent": "#5b3a8c",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Learn\nPitch",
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
    "id": "marketing-host-pitch",
    "name": "Host Pitch",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Airbnb",
        "url": "https://www.airbnb.com",
        "note": "A home and what a guest gets."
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
        "text": "Page #f4efe6, type #1c1612, accent #9c3418."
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
    "shortPrompt": "Match Airbnb for a marketing screen called Host Pitch. A home and what a guest gets. Use the quote arrangement. Page #f4efe6, type #1c1612, accent #9c3418.",
    "fullPrompt": "Design a marketing example called Host Pitch, in the manner of Airbnb (https://www.airbnb.com). A home and what a guest gets. Arrangement: quote. One large quote and a name. Serif, italic quote. Colors: page #f4efe6, type #1c1612, accent #9c3418 used once. Density: Airy. Do not add a row of logos under the quote. The visible words should include “Host Pitch” and this line: A home and what a guest gets.",
    "preview": {
      "layout": "quote",
      "page": "#f4efe6",
      "ink": "#1c1612",
      "accent": "#9c3418",
      "lines": [
        {
          "key": "quote",
          "label": "Quote",
          "text": "A home and what a guest gets.",
          "rows": 3
        },
        {
          "key": "by",
          "label": "Name",
          "text": "Host Pitch"
        }
      ]
    }
  },
  {
    "id": "marketing-mail-pitch",
    "name": "Mail Pitch",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Mailchimp",
        "url": "https://mailchimp.com",
        "note": "A campaign idea in one paragraph."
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
        "text": "Page #ffffff, type #1d1d1f, accent #6e6e73."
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
    "shortPrompt": "Match Mailchimp for a marketing screen called Mail Pitch. A campaign idea in one paragraph. Use the essay arrangement. Page #ffffff, type #1d1d1f, accent #6e6e73.",
    "fullPrompt": "Design a marketing example called Mail Pitch, in the manner of Mailchimp (https://mailchimp.com). A campaign idea in one paragraph. Arrangement: essay. A kicker, a headline, and a deck. Old-style serif. Colors: page #ffffff, type #1d1d1f, accent #6e6e73 used once. Density: Airy. Do not add cards, buttons, and a bright accent. The visible words should include “Mail Pitch” and this line: A campaign idea in one paragraph.",
    "preview": {
      "layout": "essay",
      "page": "#ffffff",
      "ink": "#1d1d1f",
      "accent": "#6e6e73",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "MAIL"
        },
        {
          "key": "title",
          "label": "Headline",
          "text": "Mail Pitch"
        },
        {
          "key": "deck",
          "label": "Deck",
          "text": "A campaign idea in one paragraph.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "marketing-watch-pitch",
    "name": "Watch Pitch",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Netflix",
        "url": "https://www.netflix.com",
        "note": "A show and the reason to start."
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
        "text": "Page #2c1810, type #f3e6d0, accent #e0a15a."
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
    "shortPrompt": "Match Netflix for a marketing screen called Watch Pitch. A show and the reason to start. Use the shop arrangement. Page #2c1810, type #f3e6d0, accent #e0a15a.",
    "fullPrompt": "Design a marketing example called Watch Pitch, in the manner of Netflix (https://www.netflix.com). A show and the reason to start. Arrangement: shop. Name, price, one fact, one bar. The price is as loud as the name. Colors: page #2c1810, type #f3e6d0, accent #e0a15a used once. Density: Medium. Do not add a tiny gray price. The visible words should include “Watch Pitch” and this line: A show and the reason to start.",
    "preview": {
      "layout": "shop",
      "page": "#2c1810",
      "ink": "#f3e6d0",
      "accent": "#e0a15a",
      "lines": [
        {
          "key": "name",
          "label": "Product",
          "text": "WATCH"
        },
        {
          "key": "price",
          "label": "Price",
          "text": "$24"
        },
        {
          "key": "fact",
          "label": "Fact",
          "text": "A show and the reason to start.",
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
    "id": "marketing-ride-pitch",
    "name": "Ride Pitch",
    "uses": [
      "marketing"
    ],
    "references": [
      {
        "name": "Uber",
        "url": "https://www.uber.com",
        "note": "A city and a ride in one line."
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
        "text": "Page #e8eef6, type #10233f, accent #1d4e89."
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
    "shortPrompt": "Match Uber for a marketing screen called Ride Pitch. A city and a ride in one line. Use the center arrangement. Page #e8eef6, type #10233f, accent #1d4e89.",
    "fullPrompt": "Design a marketing example called Ride Pitch, in the manner of Uber (https://www.uber.com). A city and a ride in one line. Arrangement: center. Everything is centered. A large name and one gray-or-quiet line. Colors: page #e8eef6, type #10233f, accent #1d4e89 used once. Density: Mostly empty. Do not add sidebars, borders, and a feature list. The visible words should include “Ride Pitch” and this line: A city and a ride in one line.",
    "preview": {
      "layout": "center",
      "page": "#e8eef6",
      "ink": "#10233f",
      "accent": "#1d4e89",
      "lines": [
        {
          "key": "title",
          "label": "Name",
          "text": "Ride Pitch"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "A city and a ride in one line.",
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
    "id": "docs-api-line",
    "name": "API Line",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "Stripe Docs",
        "url": "https://docs.stripe.com",
        "note": "An endpoint and what it returns."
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
    "avoid": "A marketing banner above the steps.",
    "shortPrompt": "Match Stripe Docs for a docs screen called API Line. An endpoint and what it returns. Use the manual arrangement. Page #0e3b32, type #c6a56a, accent #c6a56a.",
    "fullPrompt": "Design a docs example called API Line, in the manner of Stripe Docs (https://docs.stripe.com). An endpoint and what it returns. Arrangement: manual. A contents rail and one section. Serif title, plain steps. Colors: page #0e3b32, type #c6a56a, accent #c6a56a used once. Density: Medium. Do not add a marketing banner above the steps. The visible words should include “API Line” and this line: An endpoint and what it returns.",
    "preview": {
      "layout": "manual",
      "page": "#0e3b32",
      "ink": "#c6a56a",
      "accent": "#c6a56a",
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
          "text": "An endpoint and what it returns.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "docs-key-list",
    "name": "Key List",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "GitHub Docs",
        "url": "https://docs.github.com",
        "note": "Shortcuts, one per line."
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
        "text": "Page #f6f6ef, type #000000, accent #ff6600."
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
    "shortPrompt": "Match GitHub Docs for a docs screen called Key List. Shortcuts, one per line. Use the columns arrangement. Page #f6f6ef, type #000000, accent #ff6600.",
    "fullPrompt": "Design a docs example called Key List, in the manner of GitHub Docs (https://docs.github.com). Shortcuts, one per line. Arrangement: columns. A headline over three narrow columns. Small serif. Colors: page #f6f6ef, type #000000, accent #ff6600 used once. Density: High. Do not add a single wide marketing column. The visible words should include “Key List” and this line: Shortcuts, one per line.",
    "preview": {
      "layout": "columns",
      "page": "#f6f6ef",
      "ink": "#000000",
      "accent": "#ff6600",
      "lines": [
        {
          "key": "title",
          "label": "Headline",
          "text": "Key List"
        },
        {
          "key": "col1",
          "label": "Column 1",
          "text": "Shortcuts, one per line.",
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
    "id": "docs-change-log",
    "name": "Change Log",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "Notion",
        "url": "https://www.notion.com/releases",
        "note": "What changed, in order."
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
        "text": "Page #121212, type #ffffff, accent #1ed760."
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
    "shortPrompt": "Match Notion for a docs screen called Change Log. What changed, in order. Use the log arrangement. Page #121212, type #ffffff, accent #1ed760.",
    "fullPrompt": "Design a docs example called Change Log, in the manner of Notion (https://www.notion.com/releases). What changed, in order. Arrangement: log. One column of log lines. Monospace only. Colors: page #121212, type #ffffff, accent #1ed760 used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Change Log” and this line: What changed, in order.",
    "preview": {
      "layout": "log",
      "page": "#121212",
      "ink": "#ffffff",
      "accent": "#1ed760",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open change-log"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "What changed, in order.",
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
    "id": "docs-trouble-pair",
    "name": "Trouble Pair",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "Apple Support",
        "url": "https://support.apple.com",
        "note": "A symptom and a fix."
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
        "text": "Page #f2f2f7, type #000000, accent #007aff."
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
    "shortPrompt": "Match Apple Support for a docs screen called Trouble Pair. A symptom and a fix. Use the table arrangement. Page #f2f2f7, type #000000, accent #007aff.",
    "fullPrompt": "Design a docs example called Trouble Pair, in the manner of Apple Support (https://support.apple.com). A symptom and a fix. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #f2f2f7, type #000000, accent #007aff used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Trouble Pair” and this line: A symptom and a fix.",
    "preview": {
      "layout": "table",
      "page": "#f2f2f7",
      "ink": "#000000",
      "accent": "#007aff",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Trouble Pair"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "TROUBLE1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "TROUBLE2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "TROUBLE3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "docs-glossary",
    "name": "Glossary",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "Wikipedia",
        "url": "https://www.wikipedia.org",
        "note": "A term and a short definition."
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
        "text": "Page #100e08, type #ffb000, accent #ffb000."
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
    "shortPrompt": "Match Wikipedia for a docs screen called Glossary. A term and a short definition. Use the list arrangement. Page #100e08, type #ffb000, accent #ffb000.",
    "fullPrompt": "Design a docs example called Glossary, in the manner of Wikipedia (https://www.wikipedia.org). A term and a short definition. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #100e08, type #ffb000, accent #ffb000 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Glossary” and this line: A term and a short definition.",
    "preview": {
      "layout": "list",
      "page": "#100e08",
      "ink": "#ffb000",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Glossary"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "A term and a short definition.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Wikipedia notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Glossary guide"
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
    "id": "docs-install",
    "name": "Install",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "npm",
        "url": "https://docs.npmjs.com",
        "note": "The command, then what you should see."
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
        "text": "Page #0c0c0c, type #f2f2f2, accent #ffb000."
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
    "shortPrompt": "Match npm for a docs screen called Install. The command, then what you should see. Use the manual arrangement. Page #0c0c0c, type #f2f2f2, accent #ffb000.",
    "fullPrompt": "Design a docs example called Install, in the manner of npm (https://docs.npmjs.com). The command, then what you should see. Arrangement: manual. A contents rail and one section. Serif title, plain steps. Colors: page #0c0c0c, type #f2f2f2, accent #ffb000 used once. Density: Medium. Do not add a marketing banner above the steps. The visible words should include “Install” and this line: The command, then what you should see.",
    "preview": {
      "layout": "manual",
      "page": "#0c0c0c",
      "ink": "#f2f2f2",
      "accent": "#ffb000",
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
          "text": "The command, then what you should see.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "docs-error-code",
    "name": "Error Code",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "Sentry",
        "url": "https://docs.sentry.io",
        "note": "A code and the meaning."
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
        "text": "Page #e4e0d6, type #161616, accent #161616."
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
    "shortPrompt": "Match Sentry for a docs screen called Error Code. A code and the meaning. Use the columns arrangement. Page #e4e0d6, type #161616, accent #161616.",
    "fullPrompt": "Design a docs example called Error Code, in the manner of Sentry (https://docs.sentry.io). A code and the meaning. Arrangement: columns. A headline over three narrow columns. Small serif. Colors: page #e4e0d6, type #161616, accent #161616 used once. Density: High. Do not add a single wide marketing column. The visible words should include “Error Code” and this line: A code and the meaning.",
    "preview": {
      "layout": "columns",
      "page": "#e4e0d6",
      "ink": "#161616",
      "accent": "#161616",
      "lines": [
        {
          "key": "title",
          "label": "Headline",
          "text": "Error Code"
        },
        {
          "key": "col1",
          "label": "Column 1",
          "text": "A code and the meaning.",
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
    "id": "docs-field-table",
    "name": "Field Table",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "Airtable",
        "url": "https://support.airtable.com",
        "note": "Field names and types."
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
        "text": "Page #f3ead7, type #231c14, accent #231c14."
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
    "shortPrompt": "Match Airtable for a docs screen called Field Table. Field names and types. Use the log arrangement. Page #f3ead7, type #231c14, accent #231c14.",
    "fullPrompt": "Design a docs example called Field Table, in the manner of Airtable (https://support.airtable.com). Field names and types. Arrangement: log. One column of log lines. Monospace only. Colors: page #f3ead7, type #231c14, accent #231c14 used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Field Table” and this line: Field names and types.",
    "preview": {
      "layout": "log",
      "page": "#f3ead7",
      "ink": "#231c14",
      "accent": "#231c14",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open field-table"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Field names and types.",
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
    "id": "docs-tutorial",
    "name": "Tutorial",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "freeCodeCamp",
        "url": "https://www.freecodecamp.org",
        "note": "Step two of a lesson."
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
        "text": "Page #0b1f3a, type #f4efe4, accent #f2c14e."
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
    "shortPrompt": "Match freeCodeCamp for a docs screen called Tutorial. Step two of a lesson. Use the table arrangement. Page #0b1f3a, type #f4efe4, accent #f2c14e.",
    "fullPrompt": "Design a docs example called Tutorial, in the manner of freeCodeCamp (https://www.freecodecamp.org). Step two of a lesson. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #0b1f3a, type #f4efe4, accent #f2c14e used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Tutorial” and this line: Step two of a lesson.",
    "preview": {
      "layout": "table",
      "page": "#0b1f3a",
      "ink": "#f4efe4",
      "accent": "#f2c14e",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Tutorial"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "TUTORIAL1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "TUTORIAL2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "TUTORIAL3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "docs-release",
    "name": "Release",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "Firefox",
        "url": "https://www.mozilla.org/firefox/",
        "note": "A version and the notes."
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
        "text": "Page #1a1a1a, type #ffffff, accent #e23d28."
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
    "shortPrompt": "Match Firefox for a docs screen called Release. A version and the notes. Use the list arrangement. Page #1a1a1a, type #ffffff, accent #e23d28.",
    "fullPrompt": "Design a docs example called Release, in the manner of Firefox (https://www.mozilla.org/firefox/). A version and the notes. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #1a1a1a, type #ffffff, accent #e23d28 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Release” and this line: A version and the notes.",
    "preview": {
      "layout": "list",
      "page": "#1a1a1a",
      "ink": "#ffffff",
      "accent": "#e23d28",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Release"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "A version and the notes.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Firefox notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Release guide"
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
    "id": "docs-spec-clause",
    "name": "Spec Clause",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "W3C",
        "url": "https://www.w3.org",
        "note": "A numbered clause."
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
        "text": "Page #fff8f0, type #3d2914, accent #c2410c."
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
    "shortPrompt": "Match W3C for a docs screen called Spec Clause. A numbered clause. Use the manual arrangement. Page #fff8f0, type #3d2914, accent #c2410c.",
    "fullPrompt": "Design a docs example called Spec Clause, in the manner of W3C (https://www.w3.org). A numbered clause. Arrangement: manual. A contents rail and one section. Serif title, plain steps. Colors: page #fff8f0, type #3d2914, accent #c2410c used once. Density: Medium. Do not add a marketing banner above the steps. The visible words should include “Spec Clause” and this line: A numbered clause.",
    "preview": {
      "layout": "manual",
      "page": "#fff8f0",
      "ink": "#3d2914",
      "accent": "#c2410c",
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
          "text": "A numbered clause.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "docs-command-index",
    "name": "Command Index",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "tldr",
        "url": "https://tldr.sh",
        "note": "A command and a one-line example."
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
        "text": "Page #e7f0ea, type #143028, accent #0f6e56."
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
    "shortPrompt": "Match tldr for a docs screen called Command Index. A command and a one-line example. Use the columns arrangement. Page #e7f0ea, type #143028, accent #0f6e56.",
    "fullPrompt": "Design a docs example called Command Index, in the manner of tldr (https://tldr.sh). A command and a one-line example. Arrangement: columns. A headline over three narrow columns. Small serif. Colors: page #e7f0ea, type #143028, accent #0f6e56 used once. Density: High. Do not add a single wide marketing column. The visible words should include “Command Index” and this line: A command and a one-line example.",
    "preview": {
      "layout": "columns",
      "page": "#e7f0ea",
      "ink": "#143028",
      "accent": "#0f6e56",
      "lines": [
        {
          "key": "title",
          "label": "Headline",
          "text": "Command Index"
        },
        {
          "key": "col1",
          "label": "Column 1",
          "text": "A command and a one-line example.",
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
    "id": "docs-migrate",
    "name": "Migrate",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "React",
        "url": "https://react.dev",
        "note": "What to change when you upgrade."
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
        "text": "Page #f7f3ea, type #2a1818, accent #8c2f39."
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
    "shortPrompt": "Match React for a docs screen called Migrate. What to change when you upgrade. Use the log arrangement. Page #f7f3ea, type #2a1818, accent #8c2f39.",
    "fullPrompt": "Design a docs example called Migrate, in the manner of React (https://react.dev). What to change when you upgrade. Arrangement: log. One column of log lines. Monospace only. Colors: page #f7f3ea, type #2a1818, accent #8c2f39 used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Migrate” and this line: What to change when you upgrade.",
    "preview": {
      "layout": "log",
      "page": "#f7f3ea",
      "ink": "#2a1818",
      "accent": "#8c2f39",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open migrate"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "What to change when you upgrade.",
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
    "id": "docs-faq-pair",
    "name": "FAQ Pair",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "GOV.UK",
        "url": "https://www.gov.uk",
        "note": "A question and a direct answer."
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
        "text": "Page #101418, type #d7ffe4, accent #7ddea0."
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
    "shortPrompt": "Match GOV.UK for a docs screen called FAQ Pair. A question and a direct answer. Use the table arrangement. Page #101418, type #d7ffe4, accent #7ddea0.",
    "fullPrompt": "Design a docs example called FAQ Pair, in the manner of GOV.UK (https://www.gov.uk). A question and a direct answer. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #101418, type #d7ffe4, accent #7ddea0 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “FAQ Pair” and this line: A question and a direct answer.",
    "preview": {
      "layout": "table",
      "page": "#101418",
      "ink": "#d7ffe4",
      "accent": "#7ddea0",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "FAQ Pair"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "FAQ1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "FAQ2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "FAQ3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "docs-figure-note",
    "name": "Figure Note",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "iFixit",
        "url": "https://www.ifixit.com",
        "note": "A figure number and what it shows."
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
        "text": "Page #efe8f5, type #241833, accent #5b3a8c."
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
    "shortPrompt": "Match iFixit for a docs screen called Figure Note. A figure number and what it shows. Use the list arrangement. Page #efe8f5, type #241833, accent #5b3a8c.",
    "fullPrompt": "Design a docs example called Figure Note, in the manner of iFixit (https://www.ifixit.com). A figure number and what it shows. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #efe8f5, type #241833, accent #5b3a8c used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Figure Note” and this line: A figure number and what it shows.",
    "preview": {
      "layout": "list",
      "page": "#efe8f5",
      "ink": "#241833",
      "accent": "#5b3a8c",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Figure Note"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "A figure number and what it shows.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "iFixit notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Figure Note guide"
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
    "id": "docs-version-head",
    "name": "Version Head",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "Python docs",
        "url": "https://docs.python.org",
        "note": "Which version this page is for."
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
        "text": "Page #f4efe6, type #1c1612, accent #9c3418."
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
    "shortPrompt": "Match Python docs for a docs screen called Version Head. Which version this page is for. Use the manual arrangement. Page #f4efe6, type #1c1612, accent #9c3418.",
    "fullPrompt": "Design a docs example called Version Head, in the manner of Python docs (https://docs.python.org). Which version this page is for. Arrangement: manual. A contents rail and one section. Serif title, plain steps. Colors: page #f4efe6, type #1c1612, accent #9c3418 used once. Density: Medium. Do not add a marketing banner above the steps. The visible words should include “Version Head” and this line: Which version this page is for.",
    "preview": {
      "layout": "manual",
      "page": "#f4efe6",
      "ink": "#1c1612",
      "accent": "#9c3418",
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
          "text": "Which version this page is for.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "docs-sample-call",
    "name": "Sample Call",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "GitHub API",
        "url": "https://docs.github.com/en/rest",
        "note": "A request and a short response."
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
        "text": "Page #ffffff, type #1d1d1f, accent #6e6e73."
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
    "shortPrompt": "Match GitHub API for a docs screen called Sample Call. A request and a short response. Use the columns arrangement. Page #ffffff, type #1d1d1f, accent #6e6e73.",
    "fullPrompt": "Design a docs example called Sample Call, in the manner of GitHub API (https://docs.github.com/en/rest). A request and a short response. Arrangement: columns. A headline over three narrow columns. Small serif. Colors: page #ffffff, type #1d1d1f, accent #6e6e73 used once. Density: High. Do not add a single wide marketing column. The visible words should include “Sample Call” and this line: A request and a short response.",
    "preview": {
      "layout": "columns",
      "page": "#ffffff",
      "ink": "#1d1d1f",
      "accent": "#6e6e73",
      "lines": [
        {
          "key": "title",
          "label": "Headline",
          "text": "Sample Call"
        },
        {
          "key": "col1",
          "label": "Column 1",
          "text": "A request and a short response.",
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
    "id": "docs-runbook",
    "name": "Runbook",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "PagerDuty",
        "url": "https://response.pagerduty.com",
        "note": "What to do when the alarm fires."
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
        "text": "Page #2c1810, type #f3e6d0, accent #e0a15a."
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
    "shortPrompt": "Match PagerDuty for a docs screen called Runbook. What to do when the alarm fires. Use the log arrangement. Page #2c1810, type #f3e6d0, accent #e0a15a.",
    "fullPrompt": "Design a docs example called Runbook, in the manner of PagerDuty (https://response.pagerduty.com). What to do when the alarm fires. Arrangement: log. One column of log lines. Monospace only. Colors: page #2c1810, type #f3e6d0, accent #e0a15a used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Runbook” and this line: What to do when the alarm fires.",
    "preview": {
      "layout": "log",
      "page": "#2c1810",
      "ink": "#f3e6d0",
      "accent": "#e0a15a",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open runbook"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "What to do when the alarm fires.",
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
    "id": "docs-review-thread",
    "name": "Review Thread",
    "uses": [
      "docs"
    ],
    "references": [
      {
        "name": "GitHub",
        "url": "https://github.com",
        "note": "A comment on a change."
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
        "text": "Page #e8eef6, type #10233f, accent #1d4e89."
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
    "shortPrompt": "Match GitHub for a docs screen called Review Thread. A comment on a change. Use the table arrangement. Page #e8eef6, type #10233f, accent #1d4e89.",
    "fullPrompt": "Design a docs example called Review Thread, in the manner of GitHub (https://github.com). A comment on a change. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #e8eef6, type #10233f, accent #1d4e89 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Review Thread” and this line: A comment on a change.",
    "preview": {
      "layout": "table",
      "page": "#e8eef6",
      "ink": "#10233f",
      "accent": "#1d4e89",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Review Thread"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "REVIEW1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "REVIEW2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "REVIEW3|Item 3|$18"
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
    "id": "shop-star-line",
    "name": "Star Line",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Etsy",
        "url": "https://www.etsy.com",
        "note": "A maker, a title, and a price."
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
    "avoid": "A tiny gray price.",
    "shortPrompt": "Match Etsy for a shop screen called Star Line. A maker, a title, and a price. Use the shop arrangement. Page #0e3b32, type #c6a56a, accent #c6a56a.",
    "fullPrompt": "Design a shop example called Star Line, in the manner of Etsy (https://www.etsy.com). A maker, a title, and a price. Arrangement: shop. Name, price, one fact, one bar. The price is as loud as the name. Colors: page #0e3b32, type #c6a56a, accent #c6a56a used once. Density: Medium. Do not add a tiny gray price. The visible words should include “Star Line” and this line: A maker, a title, and a price.",
    "preview": {
      "layout": "shop",
      "page": "#0e3b32",
      "ink": "#c6a56a",
      "accent": "#c6a56a",
      "lines": [
        {
          "key": "name",
          "label": "Product",
          "text": "STAR"
        },
        {
          "key": "price",
          "label": "Price",
          "text": "$24"
        },
        {
          "key": "fact",
          "label": "Fact",
          "text": "A maker, a title, and a price.",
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
    "id": "shop-bundle",
    "name": "Bundle",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Apple",
        "url": "https://www.apple.com",
        "note": "Two things sold together."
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
        "text": "Page #f6f6ef, type #000000, accent #ff6600."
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
    "shortPrompt": "Match Apple for a shop screen called Bundle. Two things sold together. Use the table arrangement. Page #f6f6ef, type #000000, accent #ff6600.",
    "fullPrompt": "Design a shop example called Bundle, in the manner of Apple (https://www.apple.com). Two things sold together. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #f6f6ef, type #000000, accent #ff6600 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Bundle” and this line: Two things sold together.",
    "preview": {
      "layout": "table",
      "page": "#f6f6ef",
      "ink": "#000000",
      "accent": "#ff6600",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Bundle"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "BUNDLE1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "BUNDLE2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "BUNDLE3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "shop-open-hours",
    "name": "Open Hours",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Yelp",
        "url": "https://www.yelp.com",
        "note": "When the shop is open today."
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
        "text": "Page #121212, type #ffffff, accent #1ed760."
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
    "shortPrompt": "Match Yelp for a shop screen called Open Hours. When the shop is open today. Use the list arrangement. Page #121212, type #ffffff, accent #1ed760.",
    "fullPrompt": "Design a shop example called Open Hours, in the manner of Yelp (https://www.yelp.com). When the shop is open today. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #121212, type #ffffff, accent #1ed760 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Open Hours” and this line: When the shop is open today.",
    "preview": {
      "layout": "list",
      "page": "#121212",
      "ink": "#ffffff",
      "accent": "#1ed760",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Open Hours"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "When the shop is open today.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Yelp notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Open Hours guide"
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
    "id": "shop-sale-banner",
    "name": "Sale Banner",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Target",
        "url": "https://www.target.com",
        "note": "A percent off and the end date."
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
        "text": "Page #f2f2f7, type #000000, accent #007aff."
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
    "shortPrompt": "Match Target for a shop screen called Sale Banner. A percent off and the end date. Use the receipt arrangement. Page #f2f2f7, type #000000, accent #007aff.",
    "fullPrompt": "Design a shop example called Sale Banner, in the manner of Target (https://www.target.com). A percent off and the end date. Arrangement: receipt. A title and priced lines. Tabular amounts on the right. Colors: page #f2f2f7, type #000000, accent #007aff used once. Density: Medium. Do not add a product photo instead of the lines. The visible words should include “Sale Banner” and this line: A percent off and the end date.",
    "preview": {
      "layout": "receipt",
      "page": "#f2f2f7",
      "ink": "#000000",
      "accent": "#007aff",
      "lines": [
        {
          "key": "title",
          "label": "Receipt",
          "text": "Sale Banner"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "SALE|$12"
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
    "id": "shop-ingredients",
    "name": "Ingredients",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Whole Foods",
        "url": "https://www.wholefoodsmarket.com",
        "note": "What is in the jar."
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
        "text": "Page #100e08, type #ffb000, accent #ffb000."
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
    "shortPrompt": "Match Whole Foods for a shop screen called Ingredients. What is in the jar. Use the split arrangement. Page #100e08, type #ffb000, accent #ffb000.",
    "fullPrompt": "Design a shop example called Ingredients, in the manner of Whole Foods (https://www.wholefoodsmarket.com). What is in the jar. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #100e08, type #ffb000, accent #ffb000 used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Ingredients” and this line: What is in the jar.",
    "preview": {
      "layout": "split",
      "page": "#100e08",
      "ink": "#ffb000",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Ingredients",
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
    "id": "shop-order-state",
    "name": "Order State",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Amazon",
        "url": "https://www.amazon.com",
        "note": "Shipped, or not yet."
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
        "text": "Page #0c0c0c, type #f2f2f2, accent #ffb000."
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
    "shortPrompt": "Match Amazon for a shop screen called Order State. Shipped, or not yet. Use the shop arrangement. Page #0c0c0c, type #f2f2f2, accent #ffb000.",
    "fullPrompt": "Design a shop example called Order State, in the manner of Amazon (https://www.amazon.com). Shipped, or not yet. Arrangement: shop. Name, price, one fact, one bar. The price is as loud as the name. Colors: page #0c0c0c, type #f2f2f2, accent #ffb000 used once. Density: Medium. Do not add a tiny gray price. The visible words should include “Order State” and this line: Shipped, or not yet.",
    "preview": {
      "layout": "shop",
      "page": "#0c0c0c",
      "ink": "#f2f2f2",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "name",
          "label": "Product",
          "text": "ORDER"
        },
        {
          "key": "price",
          "label": "Price",
          "text": "$24"
        },
        {
          "key": "fact",
          "label": "Fact",
          "text": "Shipped, or not yet.",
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
    "id": "shop-gift-wrap",
    "name": "Gift Wrap",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Etsy",
        "url": "https://www.etsy.com",
        "note": "A gift note on the receipt."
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
        "text": "Page #e4e0d6, type #161616, accent #161616."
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
    "shortPrompt": "Match Etsy for a shop screen called Gift Wrap. A gift note on the receipt. Use the table arrangement. Page #e4e0d6, type #161616, accent #161616.",
    "fullPrompt": "Design a shop example called Gift Wrap, in the manner of Etsy (https://www.etsy.com). A gift note on the receipt. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #e4e0d6, type #161616, accent #161616 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Gift Wrap” and this line: A gift note on the receipt.",
    "preview": {
      "layout": "table",
      "page": "#e4e0d6",
      "ink": "#161616",
      "accent": "#161616",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Gift Wrap"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "GIFT1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "GIFT2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "GIFT3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "shop-shelf-card",
    "name": "Shelf Card",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Grocery stores",
        "url": "https://www.kroger.com",
        "note": "Unit price under the name."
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
        "text": "Page #f3ead7, type #231c14, accent #231c14."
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
    "shortPrompt": "Match Grocery stores for a shop screen called Shelf Card. Unit price under the name. Use the list arrangement. Page #f3ead7, type #231c14, accent #231c14.",
    "fullPrompt": "Design a shop example called Shelf Card, in the manner of Grocery stores (https://www.kroger.com). Unit price under the name. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #f3ead7, type #231c14, accent #231c14 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Shelf Card” and this line: Unit price under the name.",
    "preview": {
      "layout": "list",
      "page": "#f3ead7",
      "ink": "#231c14",
      "accent": "#231c14",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Shelf Card"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "Unit price under the name.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Grocery stores notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Shelf Card guide"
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
    "id": "shop-was-price",
    "name": "Was Price",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "eBay",
        "url": "https://www.ebay.com",
        "note": "The old price and the new one."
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
        "text": "Page #0b1f3a, type #f4efe4, accent #f2c14e."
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
    "shortPrompt": "Match eBay for a shop screen called Was Price. The old price and the new one. Use the receipt arrangement. Page #0b1f3a, type #f4efe4, accent #f2c14e.",
    "fullPrompt": "Design a shop example called Was Price, in the manner of eBay (https://www.ebay.com). The old price and the new one. Arrangement: receipt. A title and priced lines. Tabular amounts on the right. Colors: page #0b1f3a, type #f4efe4, accent #f2c14e used once. Density: Medium. Do not add a product photo instead of the lines. The visible words should include “Was Price” and this line: The old price and the new one.",
    "preview": {
      "layout": "receipt",
      "page": "#0b1f3a",
      "ink": "#f4efe4",
      "accent": "#f2c14e",
      "lines": [
        {
          "key": "title",
          "label": "Receipt",
          "text": "Was Price"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "WAS|$12"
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
    "id": "shop-pickup",
    "name": "Pickup",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Target",
        "url": "https://www.target.com",
        "note": "A store and a time window."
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
        "text": "Page #1a1a1a, type #ffffff, accent #e23d28."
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
    "shortPrompt": "Match Target for a shop screen called Pickup. A store and a time window. Use the split arrangement. Page #1a1a1a, type #ffffff, accent #e23d28.",
    "fullPrompt": "Design a shop example called Pickup, in the manner of Target (https://www.target.com). A store and a time window. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #1a1a1a, type #ffffff, accent #e23d28 used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Pickup” and this line: A store and a time window.",
    "preview": {
      "layout": "split",
      "page": "#1a1a1a",
      "ink": "#ffffff",
      "accent": "#e23d28",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Pickup",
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
    "id": "shop-paper-receipt",
    "name": "Paper Receipt",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Square",
        "url": "https://squareup.com",
        "note": "Lines and a total."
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
        "text": "Page #fff8f0, type #3d2914, accent #c2410c."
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
    "shortPrompt": "Match Square for a shop screen called Paper Receipt. Lines and a total. Use the shop arrangement. Page #fff8f0, type #3d2914, accent #c2410c.",
    "fullPrompt": "Design a shop example called Paper Receipt, in the manner of Square (https://squareup.com). Lines and a total. Arrangement: shop. Name, price, one fact, one bar. The price is as loud as the name. Colors: page #fff8f0, type #3d2914, accent #c2410c used once. Density: Medium. Do not add a tiny gray price. The visible words should include “Paper Receipt” and this line: Lines and a total.",
    "preview": {
      "layout": "shop",
      "page": "#fff8f0",
      "ink": "#3d2914",
      "accent": "#c2410c",
      "lines": [
        {
          "key": "name",
          "label": "Product",
          "text": "PAPER"
        },
        {
          "key": "price",
          "label": "Price",
          "text": "$24"
        },
        {
          "key": "fact",
          "label": "Fact",
          "text": "Lines and a total.",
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
    "id": "shop-collection",
    "name": "Collection",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "SSENSE",
        "url": "https://www.ssense.com",
        "note": "A season name and three pieces."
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
        "text": "Page #e7f0ea, type #143028, accent #0f6e56."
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
    "shortPrompt": "Match SSENSE for a shop screen called Collection. A season name and three pieces. Use the table arrangement. Page #e7f0ea, type #143028, accent #0f6e56.",
    "fullPrompt": "Design a shop example called Collection, in the manner of SSENSE (https://www.ssense.com). A season name and three pieces. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #e7f0ea, type #143028, accent #0f6e56 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Collection” and this line: A season name and three pieces.",
    "preview": {
      "layout": "table",
      "page": "#e7f0ea",
      "ink": "#143028",
      "accent": "#0f6e56",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Collection"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "COLLECTION1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "COLLECTION2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "COLLECTION3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "shop-sold-out",
    "name": "Sold Out",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Nike",
        "url": "https://www.nike.com",
        "note": "The item and the word sold out."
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
        "text": "Page #f7f3ea, type #2a1818, accent #8c2f39."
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
    "shortPrompt": "Match Nike for a shop screen called Sold Out. The item and the word sold out. Use the list arrangement. Page #f7f3ea, type #2a1818, accent #8c2f39.",
    "fullPrompt": "Design a shop example called Sold Out, in the manner of Nike (https://www.nike.com). The item and the word sold out. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #f7f3ea, type #2a1818, accent #8c2f39 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Sold Out” and this line: The item and the word sold out.",
    "preview": {
      "layout": "list",
      "page": "#f7f3ea",
      "ink": "#2a1818",
      "accent": "#8c2f39",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Sold Out"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "The item and the word sold out.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Nike notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Sold Out guide"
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
    "id": "shop-swatch",
    "name": "Swatch",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Farrow & Ball",
        "url": "https://www.farrow-ball.com",
        "note": "A color name and a code."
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
        "text": "Page #101418, type #d7ffe4, accent #7ddea0."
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
    "shortPrompt": "Match Farrow & Ball for a shop screen called Swatch. A color name and a code. Use the receipt arrangement. Page #101418, type #d7ffe4, accent #7ddea0.",
    "fullPrompt": "Design a shop example called Swatch, in the manner of Farrow & Ball (https://www.farrow-ball.com). A color name and a code. Arrangement: receipt. A title and priced lines. Tabular amounts on the right. Colors: page #101418, type #d7ffe4, accent #7ddea0 used once. Density: Medium. Do not add a product photo instead of the lines. The visible words should include “Swatch” and this line: A color name and a code.",
    "preview": {
      "layout": "receipt",
      "page": "#101418",
      "ink": "#d7ffe4",
      "accent": "#7ddea0",
      "lines": [
        {
          "key": "title",
          "label": "Receipt",
          "text": "Swatch"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "SWATCH|$12"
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
    "id": "shop-ships-by",
    "name": "Ships By",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Etsy",
        "url": "https://www.etsy.com",
        "note": "When it leaves the shop."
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
        "text": "Page #efe8f5, type #241833, accent #5b3a8c."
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
    "shortPrompt": "Match Etsy for a shop screen called Ships By. When it leaves the shop. Use the split arrangement. Page #efe8f5, type #241833, accent #5b3a8c.",
    "fullPrompt": "Design a shop example called Ships By, in the manner of Etsy (https://www.etsy.com). When it leaves the shop. Arrangement: split. The frame is cut in half. One condensed line and one button. Colors: page #efe8f5, type #241833, accent #5b3a8c used once. Density: Extremely sparse. Do not add feature grids and extra navigation. The visible words should include “Ships By” and this line: When it leaves the shop.",
    "preview": {
      "layout": "split",
      "page": "#efe8f5",
      "ink": "#241833",
      "accent": "#5b3a8c",
      "lines": [
        {
          "key": "title",
          "label": "Line",
          "text": "Ships\nBy",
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
    "id": "shop-restock",
    "name": "Restock",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "IKEA",
        "url": "https://www.ikea.com",
        "note": "The date it comes back."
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
        "text": "Page #f4efe6, type #1c1612, accent #9c3418."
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
    "shortPrompt": "Match IKEA for a shop screen called Restock. The date it comes back. Use the shop arrangement. Page #f4efe6, type #1c1612, accent #9c3418.",
    "fullPrompt": "Design a shop example called Restock, in the manner of IKEA (https://www.ikea.com). The date it comes back. Arrangement: shop. Name, price, one fact, one bar. The price is as loud as the name. Colors: page #f4efe6, type #1c1612, accent #9c3418 used once. Density: Medium. Do not add a tiny gray price. The visible words should include “Restock” and this line: The date it comes back.",
    "preview": {
      "layout": "shop",
      "page": "#f4efe6",
      "ink": "#1c1612",
      "accent": "#9c3418",
      "lines": [
        {
          "key": "name",
          "label": "Product",
          "text": "RESTOCK"
        },
        {
          "key": "price",
          "label": "Price",
          "text": "$24"
        },
        {
          "key": "fact",
          "label": "Fact",
          "text": "The date it comes back.",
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
    "id": "shop-market-stall",
    "name": "Market Stall",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Etsy",
        "url": "https://www.etsy.com",
        "note": "A stall name and what they sell."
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
        "text": "Page #ffffff, type #1d1d1f, accent #6e6e73."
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
    "shortPrompt": "Match Etsy for a shop screen called Market Stall. A stall name and what they sell. Use the table arrangement. Page #ffffff, type #1d1d1f, accent #6e6e73.",
    "fullPrompt": "Design a shop example called Market Stall, in the manner of Etsy (https://www.etsy.com). A stall name and what they sell. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #ffffff, type #1d1d1f, accent #6e6e73 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Market Stall” and this line: A stall name and what they sell.",
    "preview": {
      "layout": "table",
      "page": "#ffffff",
      "ink": "#1d1d1f",
      "accent": "#6e6e73",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Market Stall"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "MARKET1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "MARKET2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "MARKET3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "shop-compare",
    "name": "Compare",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Wirecutter",
        "url": "https://www.nytimes.com/wirecutter/",
        "note": "Two products and a price."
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
        "text": "Page #2c1810, type #f3e6d0, accent #e0a15a."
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
    "shortPrompt": "Match Wirecutter for a shop screen called Compare. Two products and a price. Use the list arrangement. Page #2c1810, type #f3e6d0, accent #e0a15a.",
    "fullPrompt": "Design a shop example called Compare, in the manner of Wirecutter (https://www.nytimes.com/wirecutter/). Two products and a price. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #2c1810, type #f3e6d0, accent #e0a15a used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Compare” and this line: Two products and a price.",
    "preview": {
      "layout": "list",
      "page": "#2c1810",
      "ink": "#f3e6d0",
      "accent": "#e0a15a",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Compare"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "Two products and a price.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Wirecutter notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Compare guide"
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
    "id": "shop-promise",
    "name": "Promise",
    "uses": [
      "shop"
    ],
    "references": [
      {
        "name": "Zappos",
        "url": "https://www.zappos.com",
        "note": "Shipping and the return window."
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
        "text": "Page #e8eef6, type #10233f, accent #1d4e89."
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
    "shortPrompt": "Match Zappos for a shop screen called Promise. Shipping and the return window. Use the receipt arrangement. Page #e8eef6, type #10233f, accent #1d4e89.",
    "fullPrompt": "Design a shop example called Promise, in the manner of Zappos (https://www.zappos.com). Shipping and the return window. Arrangement: receipt. A title and priced lines. Tabular amounts on the right. Colors: page #e8eef6, type #10233f, accent #1d4e89 used once. Density: Medium. Do not add a product photo instead of the lines. The visible words should include “Promise” and this line: Shipping and the return window.",
    "preview": {
      "layout": "receipt",
      "page": "#e8eef6",
      "ink": "#10233f",
      "accent": "#1d4e89",
      "lines": [
        {
          "key": "title",
          "label": "Receipt",
          "text": "Promise"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "PROMISE|$12"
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
    "id": "social-comment-stack",
    "name": "Comment Stack",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Reddit",
        "url": "https://www.reddit.com",
        "note": "A post and two replies."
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
        "text": "Page #0e3b32, type #c6a56a, accent #c6a56a."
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
    "shortPrompt": "Match Reddit for a social screen called Comment Stack. A post and two replies. Use the chat arrangement. Page #0e3b32, type #c6a56a, accent #c6a56a.",
    "fullPrompt": "Design a social example called Comment Stack, in the manner of Reddit (https://www.reddit.com). A post and two replies. Arrangement: chat. Bubbles on the left and the right. Short system lines. Colors: page #0e3b32, type #c6a56a, accent #c6a56a used once. Density: A handful of messages. Do not add an email header and a card feed. The visible words should include “Comment Stack” and this line: A post and two replies.",
    "preview": {
      "layout": "chat",
      "page": "#0e3b32",
      "ink": "#c6a56a",
      "accent": "#c6a56a",
      "lines": [
        {
          "key": "a",
          "label": "Message 1",
          "text": "A post and two replies.",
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
    "id": "social-follow-row",
    "name": "Follow Row",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Instagram",
        "url": "https://www.instagram.com",
        "note": "Names you might follow."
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
        "text": "Page #f6f6ef, type #000000, accent #ff6600."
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
    "shortPrompt": "Match Instagram for a social screen called Follow Row. Names you might follow. Use the feed arrangement. Page #f6f6ef, type #000000, accent #ff6600.",
    "fullPrompt": "Design a social example called Follow Row, in the manner of Instagram (https://www.instagram.com). Names you might follow. Arrangement: feed. A name, a post, and a meta line. Plain sans. Colors: page #f6f6ef, type #000000, accent #ff6600 used once. Density: One post, not a wall. Do not add an endless card wall in this specimen. The visible words should include “Follow Row” and this line: Names you might follow.",
    "preview": {
      "layout": "feed",
      "page": "#f6f6ef",
      "ink": "#000000",
      "accent": "#ff6600",
      "lines": [
        {
          "key": "name",
          "label": "Name",
          "text": "Follow Row"
        },
        {
          "key": "body",
          "label": "Post",
          "text": "Names you might follow.",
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
    "id": "social-reply",
    "name": "Reply",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "iMessage",
        "url": "https://www.apple.com/ios/messages/",
        "note": "One question and one answer."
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
        "text": "Page #121212, type #ffffff, accent #1ed760."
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
    "shortPrompt": "Match iMessage for a social screen called Reply. One question and one answer. Use the covers arrangement. Page #121212, type #ffffff, accent #1ed760.",
    "fullPrompt": "Design a social example called Reply, in the manner of iMessage (https://www.apple.com/ios/messages/). One question and one answer. Arrangement: covers. A greeting and four squares. Bold name, small labels. Colors: page #121212, type #ffffff, accent #1ed760 used once. Density: Medium. Do not add white cards and a pastel page. The visible words should include “Reply” and this line: One question and one answer.",
    "preview": {
      "layout": "covers",
      "page": "#121212",
      "ink": "#ffffff",
      "accent": "#1ed760",
      "lines": [
        {
          "key": "hello",
          "label": "Greeting",
          "text": "Reply"
        },
        {
          "key": "section",
          "label": "Section",
          "text": "REPLY"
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
    "id": "social-event-yes",
    "name": "Event Yes",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com",
        "note": "An event and a going line."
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
        "text": "Page #f2f2f7, type #000000, accent #007aff."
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
    "shortPrompt": "Match Facebook for a social screen called Event Yes. An event and a going line. Use the list arrangement. Page #f2f2f7, type #000000, accent #007aff.",
    "fullPrompt": "Design a social example called Event Yes, in the manner of Facebook (https://www.facebook.com). An event and a going line. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #f2f2f7, type #000000, accent #007aff used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Event Yes” and this line: An event and a going line.",
    "preview": {
      "layout": "list",
      "page": "#f2f2f7",
      "ink": "#000000",
      "accent": "#007aff",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Event Yes"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "An event and a going line.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Facebook notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Event Yes guide"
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
    "id": "social-group-room",
    "name": "Group Room",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "WhatsApp",
        "url": "https://www.whatsapp.com",
        "note": "A group name and the last lines."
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
        "text": "Page #100e08, type #ffb000, accent #ffb000."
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
    "shortPrompt": "Match WhatsApp for a social screen called Group Room. A group name and the last lines. Use the profile arrangement. Page #100e08, type #ffb000, accent #ffb000.",
    "fullPrompt": "Design a social example called Group Room, in the manner of WhatsApp (https://www.whatsapp.com). A group name and the last lines. Arrangement: profile. A name, a handle, and one line. The name is the largest type. Colors: page #100e08, type #ffb000, accent #ffb000 used once. Density: Sparse. Do not add a photo grid before the name. The visible words should include “Group Room” and this line: A group name and the last lines.",
    "preview": {
      "layout": "profile",
      "page": "#100e08",
      "ink": "#ffb000",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "name",
          "label": "Name",
          "text": "Group Room"
        },
        {
          "key": "handle",
          "label": "Handle",
          "text": "@group-room"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "A group name and the last lines.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "social-caption",
    "name": "Caption",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Instagram",
        "url": "https://www.instagram.com",
        "note": "A caption under an implied picture."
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
        "text": "Page #0c0c0c, type #f2f2f2, accent #ffb000."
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
    "shortPrompt": "Match Instagram for a social screen called Caption. A caption under an implied picture. Use the chat arrangement. Page #0c0c0c, type #f2f2f2, accent #ffb000.",
    "fullPrompt": "Design a social example called Caption, in the manner of Instagram (https://www.instagram.com). A caption under an implied picture. Arrangement: chat. Bubbles on the left and the right. Short system lines. Colors: page #0c0c0c, type #f2f2f2, accent #ffb000 used once. Density: A handful of messages. Do not add an email header and a card feed. The visible words should include “Caption” and this line: A caption under an implied picture.",
    "preview": {
      "layout": "chat",
      "page": "#0c0c0c",
      "ink": "#f2f2f2",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "a",
          "label": "Message 1",
          "text": "A caption under an implied picture.",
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
    "id": "social-react-bar",
    "name": "React Bar",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Slack",
        "url": "https://slack.com",
        "note": "A message and two reactions."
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
        "text": "Page #e4e0d6, type #161616, accent #161616."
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
    "shortPrompt": "Match Slack for a social screen called React Bar. A message and two reactions. Use the feed arrangement. Page #e4e0d6, type #161616, accent #161616.",
    "fullPrompt": "Design a social example called React Bar, in the manner of Slack (https://slack.com). A message and two reactions. Arrangement: feed. A name, a post, and a meta line. Plain sans. Colors: page #e4e0d6, type #161616, accent #161616 used once. Density: One post, not a wall. Do not add an endless card wall in this specimen. The visible words should include “React Bar” and this line: A message and two reactions.",
    "preview": {
      "layout": "feed",
      "page": "#e4e0d6",
      "ink": "#161616",
      "accent": "#161616",
      "lines": [
        {
          "key": "name",
          "label": "Name",
          "text": "React Bar"
        },
        {
          "key": "body",
          "label": "Post",
          "text": "A message and two reactions.",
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
    "id": "social-mention",
    "name": "Mention",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Slack",
        "url": "https://slack.com",
        "note": "Someone was named in the line."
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
        "text": "Page #f3ead7, type #231c14, accent #231c14."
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
    "shortPrompt": "Match Slack for a social screen called Mention. Someone was named in the line. Use the covers arrangement. Page #f3ead7, type #231c14, accent #231c14.",
    "fullPrompt": "Design a social example called Mention, in the manner of Slack (https://slack.com). Someone was named in the line. Arrangement: covers. A greeting and four squares. Bold name, small labels. Colors: page #f3ead7, type #231c14, accent #231c14 used once. Density: Medium. Do not add white cards and a pastel page. The visible words should include “Mention” and this line: Someone was named in the line.",
    "preview": {
      "layout": "covers",
      "page": "#f3ead7",
      "ink": "#231c14",
      "accent": "#231c14",
      "lines": [
        {
          "key": "hello",
          "label": "Greeting",
          "text": "Mention"
        },
        {
          "key": "section",
          "label": "Section",
          "text": "MENTION"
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
    "id": "social-live-title",
    "name": "Live Title",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Twitch",
        "url": "https://www.twitch.tv",
        "note": "A stream title and who is live."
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
        "text": "Page #0b1f3a, type #f4efe4, accent #f2c14e."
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
    "shortPrompt": "Match Twitch for a social screen called Live Title. A stream title and who is live. Use the list arrangement. Page #0b1f3a, type #f4efe4, accent #f2c14e.",
    "fullPrompt": "Design a social example called Live Title, in the manner of Twitch (https://www.twitch.tv). A stream title and who is live. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #0b1f3a, type #f4efe4, accent #f2c14e used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Live Title” and this line: A stream title and who is live.",
    "preview": {
      "layout": "list",
      "page": "#0b1f3a",
      "ink": "#f4efe4",
      "accent": "#f2c14e",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Live Title"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "A stream title and who is live.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Twitch notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Live Title guide"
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
    "id": "social-playlist",
    "name": "Playlist",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Spotify",
        "url": "https://open.spotify.com",
        "note": "A playlist name and three tracks."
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
        "text": "Page #1a1a1a, type #ffffff, accent #e23d28."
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
    "shortPrompt": "Match Spotify for a social screen called Playlist. A playlist name and three tracks. Use the profile arrangement. Page #1a1a1a, type #ffffff, accent #e23d28.",
    "fullPrompt": "Design a social example called Playlist, in the manner of Spotify (https://open.spotify.com). A playlist name and three tracks. Arrangement: profile. A name, a handle, and one line. The name is the largest type. Colors: page #1a1a1a, type #ffffff, accent #e23d28 used once. Density: Sparse. Do not add a photo grid before the name. The visible words should include “Playlist” and this line: A playlist name and three tracks.",
    "preview": {
      "layout": "profile",
      "page": "#1a1a1a",
      "ink": "#ffffff",
      "accent": "#e23d28",
      "lines": [
        {
          "key": "name",
          "label": "Name",
          "text": "Playlist"
        },
        {
          "key": "handle",
          "label": "Handle",
          "text": "@playlist"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "A playlist name and three tracks.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "social-club-list",
    "name": "Club List",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Discord",
        "url": "https://discord.com",
        "note": "Servers or clubs as a plain list."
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
        "text": "Page #fff8f0, type #3d2914, accent #c2410c."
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
    "shortPrompt": "Match Discord for a social screen called Club List. Servers or clubs as a plain list. Use the chat arrangement. Page #fff8f0, type #3d2914, accent #c2410c.",
    "fullPrompt": "Design a social example called Club List, in the manner of Discord (https://discord.com). Servers or clubs as a plain list. Arrangement: chat. Bubbles on the left and the right. Short system lines. Colors: page #fff8f0, type #3d2914, accent #c2410c used once. Density: A handful of messages. Do not add an email header and a card feed. The visible words should include “Club List” and this line: Servers or clubs as a plain list.",
    "preview": {
      "layout": "chat",
      "page": "#fff8f0",
      "ink": "#3d2914",
      "accent": "#c2410c",
      "lines": [
        {
          "key": "a",
          "label": "Message 1",
          "text": "Servers or clubs as a plain list.",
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
    "id": "social-check-in",
    "name": "Check In",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Foursquare",
        "url": "https://foursquare.com",
        "note": "A place and that you are there."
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
        "text": "Page #e7f0ea, type #143028, accent #0f6e56."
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
    "shortPrompt": "Match Foursquare for a social screen called Check In. A place and that you are there. Use the feed arrangement. Page #e7f0ea, type #143028, accent #0f6e56.",
    "fullPrompt": "Design a social example called Check In, in the manner of Foursquare (https://foursquare.com). A place and that you are there. Arrangement: feed. A name, a post, and a meta line. Plain sans. Colors: page #e7f0ea, type #143028, accent #0f6e56 used once. Density: One post, not a wall. Do not add an endless card wall in this specimen. The visible words should include “Check In” and this line: A place and that you are there.",
    "preview": {
      "layout": "feed",
      "page": "#e7f0ea",
      "ink": "#143028",
      "accent": "#0f6e56",
      "lines": [
        {
          "key": "name",
          "label": "Name",
          "text": "Check In"
        },
        {
          "key": "body",
          "label": "Post",
          "text": "A place and that you are there.",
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
    "id": "social-two-poll",
    "name": "Two Poll",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "X",
        "url": "https://x.com",
        "note": "A question and two choices."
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
        "text": "Page #f7f3ea, type #2a1818, accent #8c2f39."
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
    "shortPrompt": "Match X for a social screen called Two Poll. A question and two choices. Use the covers arrangement. Page #f7f3ea, type #2a1818, accent #8c2f39.",
    "fullPrompt": "Design a social example called Two Poll, in the manner of X (https://x.com). A question and two choices. Arrangement: covers. A greeting and four squares. Bold name, small labels. Colors: page #f7f3ea, type #2a1818, accent #8c2f39 used once. Density: Medium. Do not add white cards and a pastel page. The visible words should include “Two Poll” and this line: A question and two choices.",
    "preview": {
      "layout": "covers",
      "page": "#f7f3ea",
      "ink": "#2a1818",
      "accent": "#8c2f39",
      "lines": [
        {
          "key": "hello",
          "label": "Greeting",
          "text": "Two Poll"
        },
        {
          "key": "section",
          "label": "Section",
          "text": "TWO"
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
    "id": "social-share-sheet",
    "name": "Share Sheet",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "iOS",
        "url": "https://www.apple.com/ios/",
        "note": "Where this can go."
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
        "text": "Page #101418, type #d7ffe4, accent #7ddea0."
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
    "shortPrompt": "Match iOS for a social screen called Share Sheet. Where this can go. Use the list arrangement. Page #101418, type #d7ffe4, accent #7ddea0.",
    "fullPrompt": "Design a social example called Share Sheet, in the manner of iOS (https://www.apple.com/ios/). Where this can go. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #101418, type #d7ffe4, accent #7ddea0 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Share Sheet” and this line: Where this can go.",
    "preview": {
      "layout": "list",
      "page": "#101418",
      "ink": "#d7ffe4",
      "accent": "#7ddea0",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Share Sheet"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "Where this can go.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "iOS notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Share Sheet guide"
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
    "id": "social-ping",
    "name": "Ping",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Slack",
        "url": "https://slack.com",
        "note": "A notification in one line."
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
        "text": "Page #efe8f5, type #241833, accent #5b3a8c."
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
    "shortPrompt": "Match Slack for a social screen called Ping. A notification in one line. Use the profile arrangement. Page #efe8f5, type #241833, accent #5b3a8c.",
    "fullPrompt": "Design a social example called Ping, in the manner of Slack (https://slack.com). A notification in one line. Arrangement: profile. A name, a handle, and one line. The name is the largest type. Colors: page #efe8f5, type #241833, accent #5b3a8c used once. Density: Sparse. Do not add a photo grid before the name. The visible words should include “Ping” and this line: A notification in one line.",
    "preview": {
      "layout": "profile",
      "page": "#efe8f5",
      "ink": "#241833",
      "accent": "#5b3a8c",
      "lines": [
        {
          "key": "name",
          "label": "Name",
          "text": "Ping"
        },
        {
          "key": "handle",
          "label": "Handle",
          "text": "@ping"
        },
        {
          "key": "line",
          "label": "Line",
          "text": "A notification in one line.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "social-request",
    "name": "Request",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Facebook",
        "url": "https://www.facebook.com",
        "note": "Someone wants to connect."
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
        "text": "Page #f4efe6, type #1c1612, accent #9c3418."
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
    "shortPrompt": "Match Facebook for a social screen called Request. Someone wants to connect. Use the chat arrangement. Page #f4efe6, type #1c1612, accent #9c3418.",
    "fullPrompt": "Design a social example called Request, in the manner of Facebook (https://www.facebook.com). Someone wants to connect. Arrangement: chat. Bubbles on the left and the right. Short system lines. Colors: page #f4efe6, type #1c1612, accent #9c3418 used once. Density: A handful of messages. Do not add an email header and a card feed. The visible words should include “Request” and this line: Someone wants to connect.",
    "preview": {
      "layout": "chat",
      "page": "#f4efe6",
      "ink": "#1c1612",
      "accent": "#9c3418",
      "lines": [
        {
          "key": "a",
          "label": "Message 1",
          "text": "Someone wants to connect.",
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
    "id": "social-topic",
    "name": "Topic",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Discord",
        "url": "https://discord.com",
        "note": "The channel and its topic."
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
        "text": "Page #ffffff, type #1d1d1f, accent #6e6e73."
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
    "shortPrompt": "Match Discord for a social screen called Topic. The channel and its topic. Use the feed arrangement. Page #ffffff, type #1d1d1f, accent #6e6e73.",
    "fullPrompt": "Design a social example called Topic, in the manner of Discord (https://discord.com). The channel and its topic. Arrangement: feed. A name, a post, and a meta line. Plain sans. Colors: page #ffffff, type #1d1d1f, accent #6e6e73 used once. Density: One post, not a wall. Do not add an endless card wall in this specimen. The visible words should include “Topic” and this line: The channel and its topic.",
    "preview": {
      "layout": "feed",
      "page": "#ffffff",
      "ink": "#1d1d1f",
      "accent": "#6e6e73",
      "lines": [
        {
          "key": "name",
          "label": "Name",
          "text": "Topic"
        },
        {
          "key": "body",
          "label": "Post",
          "text": "The channel and its topic.",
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
    "id": "social-voice",
    "name": "Voice",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Discord",
        "url": "https://discord.com",
        "note": "Who is in the room."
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
        "text": "Page #2c1810, type #f3e6d0, accent #e0a15a."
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
    "shortPrompt": "Match Discord for a social screen called Voice. Who is in the room. Use the covers arrangement. Page #2c1810, type #f3e6d0, accent #e0a15a.",
    "fullPrompt": "Design a social example called Voice, in the manner of Discord (https://discord.com). Who is in the room. Arrangement: covers. A greeting and four squares. Bold name, small labels. Colors: page #2c1810, type #f3e6d0, accent #e0a15a used once. Density: Medium. Do not add white cards and a pastel page. The visible words should include “Voice” and this line: Who is in the room.",
    "preview": {
      "layout": "covers",
      "page": "#2c1810",
      "ink": "#f3e6d0",
      "accent": "#e0a15a",
      "lines": [
        {
          "key": "hello",
          "label": "Greeting",
          "text": "Voice"
        },
        {
          "key": "section",
          "label": "Section",
          "text": "VOICE"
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
    "id": "social-story-time",
    "name": "Story Time",
    "uses": [
      "social"
    ],
    "references": [
      {
        "name": "Instagram",
        "url": "https://www.instagram.com",
        "note": "A story label and how long it lasts."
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
        "text": "Page #e8eef6, type #10233f, accent #1d4e89."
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
    "shortPrompt": "Match Instagram for a social screen called Story Time. A story label and how long it lasts. Use the list arrangement. Page #e8eef6, type #10233f, accent #1d4e89.",
    "fullPrompt": "Design a social example called Story Time, in the manner of Instagram (https://www.instagram.com). A story label and how long it lasts. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #e8eef6, type #10233f, accent #1d4e89 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Story Time” and this line: A story label and how long it lasts.",
    "preview": {
      "layout": "list",
      "page": "#e8eef6",
      "ink": "#10233f",
      "accent": "#1d4e89",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Story Time"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "A story label and how long it lasts.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Instagram notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Story Time guide"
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
    "id": "reading-margin",
    "name": "Margin",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "Hypothesis",
        "url": "https://web.hypothes.is",
        "note": "A note beside a sentence."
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
        "text": "Page #0e3b32, type #c6a56a, accent #c6a56a."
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
    "shortPrompt": "Match Hypothesis for a reading screen called Margin. A note beside a sentence. Use the essay arrangement. Page #0e3b32, type #c6a56a, accent #c6a56a.",
    "fullPrompt": "Design a reading example called Margin, in the manner of Hypothesis (https://web.hypothes.is). A note beside a sentence. Arrangement: essay. A kicker, a headline, and a deck. Old-style serif. Colors: page #0e3b32, type #c6a56a, accent #c6a56a used once. Density: Airy. Do not add cards, buttons, and a bright accent. The visible words should include “Margin” and this line: A note beside a sentence.",
    "preview": {
      "layout": "essay",
      "page": "#0e3b32",
      "ink": "#c6a56a",
      "accent": "#c6a56a",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "MARGIN"
        },
        {
          "key": "title",
          "label": "Headline",
          "text": "Margin"
        },
        {
          "key": "deck",
          "label": "Deck",
          "text": "A note beside a sentence.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "reading-foot",
    "name": "Foot",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "Wikipedia",
        "url": "https://www.wikipedia.org",
        "note": "A footnote under the paragraph."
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
        "text": "Page #f6f6ef, type #000000, accent #ff6600."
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
    "shortPrompt": "Match Wikipedia for a reading screen called Foot. A footnote under the paragraph. Use the columns arrangement. Page #f6f6ef, type #000000, accent #ff6600.",
    "fullPrompt": "Design a reading example called Foot, in the manner of Wikipedia (https://www.wikipedia.org). A footnote under the paragraph. Arrangement: columns. A headline over three narrow columns. Small serif. Colors: page #f6f6ef, type #000000, accent #ff6600 used once. Density: High. Do not add a single wide marketing column. The visible words should include “Foot” and this line: A footnote under the paragraph.",
    "preview": {
      "layout": "columns",
      "page": "#f6f6ef",
      "ink": "#000000",
      "accent": "#ff6600",
      "lines": [
        {
          "key": "title",
          "label": "Headline",
          "text": "Foot"
        },
        {
          "key": "col1",
          "label": "Column 1",
          "text": "A footnote under the paragraph.",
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
    "id": "reading-poem",
    "name": "Poem",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "Poetry Foundation",
        "url": "https://www.poetryfoundation.org",
        "note": "Short lines, lots of air."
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
        "text": "Page #121212, type #ffffff, accent #1ed760."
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
    "shortPrompt": "Match Poetry Foundation for a reading screen called Poem. Short lines, lots of air. Use the quote arrangement. Page #121212, type #ffffff, accent #1ed760.",
    "fullPrompt": "Design a reading example called Poem, in the manner of Poetry Foundation (https://www.poetryfoundation.org). Short lines, lots of air. Arrangement: quote. One large quote and a name. Serif, italic quote. Colors: page #121212, type #ffffff, accent #1ed760 used once. Density: Airy. Do not add a row of logos under the quote. The visible words should include “Poem” and this line: Short lines, lots of air.",
    "preview": {
      "layout": "quote",
      "page": "#121212",
      "ink": "#ffffff",
      "accent": "#1ed760",
      "lines": [
        {
          "key": "quote",
          "label": "Quote",
          "text": "Short lines, lots of air.",
          "rows": 3
        },
        {
          "key": "by",
          "label": "Name",
          "text": "Poem"
        }
      ]
    }
  },
  {
    "id": "reading-interview",
    "name": "Interview",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The New Yorker",
        "url": "https://www.newyorker.com",
        "note": "A question and an answer."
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
        "text": "Page #f2f2f7, type #000000, accent #007aff."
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
    "shortPrompt": "Match The New Yorker for a reading screen called Interview. A question and an answer. Use the letter arrangement. Page #f2f2f7, type #000000, accent #007aff.",
    "fullPrompt": "Design a reading example called Interview, in the manner of The New Yorker (https://www.newyorker.com). A question and an answer. Arrangement: letter. Who it is for, then a short letter. Serif, like paper mail. Colors: page #f2f2f7, type #000000, accent #007aff used once. Density: Medium. Do not add a web form chrome around the letter. The visible words should include “Interview” and this line: A question and an answer.",
    "preview": {
      "layout": "letter",
      "page": "#f2f2f7",
      "ink": "#000000",
      "accent": "#007aff",
      "lines": [
        {
          "key": "who",
          "label": "To",
          "text": "Dear reader"
        },
        {
          "key": "title",
          "label": "Subject",
          "text": "Interview"
        },
        {
          "key": "body",
          "label": "Letter",
          "text": "A question and an answer.",
          "rows": 3
        }
      ]
    }
  },
  {
    "id": "reading-byline",
    "name": "Byline",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The Guardian",
        "url": "https://www.theguardian.com",
        "note": "Who wrote it and from where."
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
        "text": "Page #100e08, type #ffb000, accent #ffb000."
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
    "shortPrompt": "Match The Guardian for a reading screen called Byline. Who wrote it and from where. Use the stack arrangement. Page #100e08, type #ffb000, accent #ffb000.",
    "fullPrompt": "Design a reading example called Byline, in the manner of The Guardian (https://www.theguardian.com). Who wrote it and from where. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #100e08, type #ffb000, accent #ffb000 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Byline” and this line: Who wrote it and from where.",
    "preview": {
      "layout": "stack",
      "page": "#100e08",
      "ink": "#ffb000",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "BYLINE"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Byline"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "Who wrote it and from where.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on The Guardian."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Byline"
        }
      ]
    }
  },
  {
    "id": "reading-recipe",
    "name": "Recipe",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "NYT Cooking",
        "url": "https://cooking.nytimes.com",
        "note": "A title and the first steps."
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
        "text": "Page #0c0c0c, type #f2f2f2, accent #ffb000."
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
    "shortPrompt": "Match NYT Cooking for a reading screen called Recipe. A title and the first steps. Use the essay arrangement. Page #0c0c0c, type #f2f2f2, accent #ffb000.",
    "fullPrompt": "Design a reading example called Recipe, in the manner of NYT Cooking (https://cooking.nytimes.com). A title and the first steps. Arrangement: essay. A kicker, a headline, and a deck. Old-style serif. Colors: page #0c0c0c, type #f2f2f2, accent #ffb000 used once. Density: Airy. Do not add cards, buttons, and a bright accent. The visible words should include “Recipe” and this line: A title and the first steps.",
    "preview": {
      "layout": "essay",
      "page": "#0c0c0c",
      "ink": "#f2f2f2",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "RECIPE"
        },
        {
          "key": "title",
          "label": "Headline",
          "text": "Recipe"
        },
        {
          "key": "deck",
          "label": "Deck",
          "text": "A title and the first steps.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "reading-review",
    "name": "Review",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "Pitchfork",
        "url": "https://pitchfork.com",
        "note": "A work and a short judgment."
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
        "text": "Page #e4e0d6, type #161616, accent #161616."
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
    "shortPrompt": "Match Pitchfork for a reading screen called Review. A work and a short judgment. Use the columns arrangement. Page #e4e0d6, type #161616, accent #161616.",
    "fullPrompt": "Design a reading example called Review, in the manner of Pitchfork (https://pitchfork.com). A work and a short judgment. Arrangement: columns. A headline over three narrow columns. Small serif. Colors: page #e4e0d6, type #161616, accent #161616 used once. Density: High. Do not add a single wide marketing column. The visible words should include “Review” and this line: A work and a short judgment.",
    "preview": {
      "layout": "columns",
      "page": "#e4e0d6",
      "ink": "#161616",
      "accent": "#161616",
      "lines": [
        {
          "key": "title",
          "label": "Headline",
          "text": "Review"
        },
        {
          "key": "col1",
          "label": "Column 1",
          "text": "A work and a short judgment.",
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
    "id": "reading-serial",
    "name": "Serial",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "Substack",
        "url": "https://substack.com",
        "note": "Part two of a running piece."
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
        "text": "Page #f3ead7, type #231c14, accent #231c14."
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
    "shortPrompt": "Match Substack for a reading screen called Serial. Part two of a running piece. Use the quote arrangement. Page #f3ead7, type #231c14, accent #231c14.",
    "fullPrompt": "Design a reading example called Serial, in the manner of Substack (https://substack.com). Part two of a running piece. Arrangement: quote. One large quote and a name. Serif, italic quote. Colors: page #f3ead7, type #231c14, accent #231c14 used once. Density: Airy. Do not add a row of logos under the quote. The visible words should include “Serial” and this line: Part two of a running piece.",
    "preview": {
      "layout": "quote",
      "page": "#f3ead7",
      "ink": "#231c14",
      "accent": "#231c14",
      "lines": [
        {
          "key": "quote",
          "label": "Quote",
          "text": "Part two of a running piece.",
          "rows": 3
        },
        {
          "key": "by",
          "label": "Name",
          "text": "Serial"
        }
      ]
    }
  },
  {
    "id": "reading-caption",
    "name": "Caption",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The New Yorker",
        "url": "https://www.newyorker.com",
        "note": "A caption that is almost an essay."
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
        "text": "Page #0b1f3a, type #f4efe4, accent #f2c14e."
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
    "shortPrompt": "Match The New Yorker for a reading screen called Caption. A caption that is almost an essay. Use the letter arrangement. Page #0b1f3a, type #f4efe4, accent #f2c14e.",
    "fullPrompt": "Design a reading example called Caption, in the manner of The New Yorker (https://www.newyorker.com). A caption that is almost an essay. Arrangement: letter. Who it is for, then a short letter. Serif, like paper mail. Colors: page #0b1f3a, type #f4efe4, accent #f2c14e used once. Density: Medium. Do not add a web form chrome around the letter. The visible words should include “Caption” and this line: A caption that is almost an essay.",
    "preview": {
      "layout": "letter",
      "page": "#0b1f3a",
      "ink": "#f4efe4",
      "accent": "#f2c14e",
      "lines": [
        {
          "key": "who",
          "label": "To",
          "text": "Dear reader"
        },
        {
          "key": "title",
          "label": "Subject",
          "text": "Caption"
        },
        {
          "key": "body",
          "label": "Letter",
          "text": "A caption that is almost an essay.",
          "rows": 3
        }
      ]
    }
  },
  {
    "id": "reading-index",
    "name": "Index",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "A book index",
        "url": "https://www.wikipedia.org",
        "note": "A term and the pages."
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
        "text": "Page #1a1a1a, type #ffffff, accent #e23d28."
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
    "shortPrompt": "Match A book index for a reading screen called Index. A term and the pages. Use the stack arrangement. Page #1a1a1a, type #ffffff, accent #e23d28.",
    "fullPrompt": "Design a reading example called Index, in the manner of A book index (https://www.wikipedia.org). A term and the pages. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #1a1a1a, type #ffffff, accent #e23d28 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Index” and this line: A term and the pages.",
    "preview": {
      "layout": "stack",
      "page": "#1a1a1a",
      "ink": "#ffffff",
      "accent": "#e23d28",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "INDEX"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Index"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "A term and the pages.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on A book index."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Index"
        }
      ]
    }
  },
  {
    "id": "reading-end-note",
    "name": "End Note",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The Atlantic",
        "url": "https://www.theatlantic.com",
        "note": "The note after the piece."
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
        "text": "Page #fff8f0, type #3d2914, accent #c2410c."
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
    "shortPrompt": "Match The Atlantic for a reading screen called End Note. The note after the piece. Use the essay arrangement. Page #fff8f0, type #3d2914, accent #c2410c.",
    "fullPrompt": "Design a reading example called End Note, in the manner of The Atlantic (https://www.theatlantic.com). The note after the piece. Arrangement: essay. A kicker, a headline, and a deck. Old-style serif. Colors: page #fff8f0, type #3d2914, accent #c2410c used once. Density: Airy. Do not add cards, buttons, and a bright accent. The visible words should include “End Note” and this line: The note after the piece.",
    "preview": {
      "layout": "essay",
      "page": "#fff8f0",
      "ink": "#3d2914",
      "accent": "#c2410c",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "END"
        },
        {
          "key": "title",
          "label": "Headline",
          "text": "End Note"
        },
        {
          "key": "deck",
          "label": "Deck",
          "text": "The note after the piece.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "reading-dialogue",
    "name": "Dialogue",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The Paris Review",
        "url": "https://www.theparisreview.org",
        "note": "Two speakers, no bubbles."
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
        "text": "Page #e7f0ea, type #143028, accent #0f6e56."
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
    "shortPrompt": "Match The Paris Review for a reading screen called Dialogue. Two speakers, no bubbles. Use the columns arrangement. Page #e7f0ea, type #143028, accent #0f6e56.",
    "fullPrompt": "Design a reading example called Dialogue, in the manner of The Paris Review (https://www.theparisreview.org). Two speakers, no bubbles. Arrangement: columns. A headline over three narrow columns. Small serif. Colors: page #e7f0ea, type #143028, accent #0f6e56 used once. Density: High. Do not add a single wide marketing column. The visible words should include “Dialogue” and this line: Two speakers, no bubbles.",
    "preview": {
      "layout": "columns",
      "page": "#e7f0ea",
      "ink": "#143028",
      "accent": "#0f6e56",
      "lines": [
        {
          "key": "title",
          "label": "Headline",
          "text": "Dialogue"
        },
        {
          "key": "col1",
          "label": "Column 1",
          "text": "Two speakers, no bubbles.",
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
    "id": "reading-abstract",
    "name": "Abstract",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "PubMed",
        "url": "https://pubmed.ncbi.nlm.nih.gov",
        "note": "A title and a four-line abstract."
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
        "text": "Page #f7f3ea, type #2a1818, accent #8c2f39."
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
    "shortPrompt": "Match PubMed for a reading screen called Abstract. A title and a four-line abstract. Use the quote arrangement. Page #f7f3ea, type #2a1818, accent #8c2f39.",
    "fullPrompt": "Design a reading example called Abstract, in the manner of PubMed (https://pubmed.ncbi.nlm.nih.gov). A title and a four-line abstract. Arrangement: quote. One large quote and a name. Serif, italic quote. Colors: page #f7f3ea, type #2a1818, accent #8c2f39 used once. Density: Airy. Do not add a row of logos under the quote. The visible words should include “Abstract” and this line: A title and a four-line abstract.",
    "preview": {
      "layout": "quote",
      "page": "#f7f3ea",
      "ink": "#2a1818",
      "accent": "#8c2f39",
      "lines": [
        {
          "key": "quote",
          "label": "Quote",
          "text": "A title and a four-line abstract.",
          "rows": 3
        },
        {
          "key": "by",
          "label": "Name",
          "text": "Abstract"
        }
      ]
    }
  },
  {
    "id": "reading-side-fact",
    "name": "Side Fact",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The Economist",
        "url": "https://www.economist.com",
        "note": "A fact beside the column."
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
        "text": "Page #101418, type #d7ffe4, accent #7ddea0."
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
    "shortPrompt": "Match The Economist for a reading screen called Side Fact. A fact beside the column. Use the letter arrangement. Page #101418, type #d7ffe4, accent #7ddea0.",
    "fullPrompt": "Design a reading example called Side Fact, in the manner of The Economist (https://www.economist.com). A fact beside the column. Arrangement: letter. Who it is for, then a short letter. Serif, like paper mail. Colors: page #101418, type #d7ffe4, accent #7ddea0 used once. Density: Medium. Do not add a web form chrome around the letter. The visible words should include “Side Fact” and this line: A fact beside the column.",
    "preview": {
      "layout": "letter",
      "page": "#101418",
      "ink": "#d7ffe4",
      "accent": "#7ddea0",
      "lines": [
        {
          "key": "who",
          "label": "To",
          "text": "Dear reader"
        },
        {
          "key": "title",
          "label": "Subject",
          "text": "Side Fact"
        },
        {
          "key": "body",
          "label": "Letter",
          "text": "A fact beside the column.",
          "rows": 3
        }
      ]
    }
  },
  {
    "id": "reading-drop-cap",
    "name": "Drop Cap",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The New Yorker",
        "url": "https://www.newyorker.com",
        "note": "A story that starts with a large letter."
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
        "text": "Page #efe8f5, type #241833, accent #5b3a8c."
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
    "shortPrompt": "Match The New Yorker for a reading screen called Drop Cap. A story that starts with a large letter. Use the stack arrangement. Page #efe8f5, type #241833, accent #5b3a8c.",
    "fullPrompt": "Design a reading example called Drop Cap, in the manner of The New Yorker (https://www.newyorker.com). A story that starts with a large letter. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #efe8f5, type #241833, accent #5b3a8c used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Drop Cap” and this line: A story that starts with a large letter.",
    "preview": {
      "layout": "stack",
      "page": "#efe8f5",
      "ink": "#241833",
      "accent": "#5b3a8c",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "DROP"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Drop Cap"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "A story that starts with a large letter.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on The New Yorker."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Drop Cap"
        }
      ]
    }
  },
  {
    "id": "reading-continued",
    "name": "Continued",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The Washington Post",
        "url": "https://www.washingtonpost.com",
        "note": "The jump line from another page."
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
        "text": "Page #f4efe6, type #1c1612, accent #9c3418."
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
    "shortPrompt": "Match The Washington Post for a reading screen called Continued. The jump line from another page. Use the essay arrangement. Page #f4efe6, type #1c1612, accent #9c3418.",
    "fullPrompt": "Design a reading example called Continued, in the manner of The Washington Post (https://www.washingtonpost.com). The jump line from another page. Arrangement: essay. A kicker, a headline, and a deck. Old-style serif. Colors: page #f4efe6, type #1c1612, accent #9c3418 used once. Density: Airy. Do not add cards, buttons, and a bright accent. The visible words should include “Continued” and this line: The jump line from another page.",
    "preview": {
      "layout": "essay",
      "page": "#f4efe6",
      "ink": "#1c1612",
      "accent": "#9c3418",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "CONTINUED"
        },
        {
          "key": "title",
          "label": "Headline",
          "text": "Continued"
        },
        {
          "key": "deck",
          "label": "Deck",
          "text": "The jump line from another page.",
          "rows": 2
        }
      ]
    }
  },
  {
    "id": "reading-colophon",
    "name": "Colophon",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "A printed book",
        "url": "https://www.theparisreview.org",
        "note": "Who set the type."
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
        "text": "Page #ffffff, type #1d1d1f, accent #6e6e73."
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
    "shortPrompt": "Match A printed book for a reading screen called Colophon. Who set the type. Use the columns arrangement. Page #ffffff, type #1d1d1f, accent #6e6e73.",
    "fullPrompt": "Design a reading example called Colophon, in the manner of A printed book (https://www.theparisreview.org). Who set the type. Arrangement: columns. A headline over three narrow columns. Small serif. Colors: page #ffffff, type #1d1d1f, accent #6e6e73 used once. Density: High. Do not add a single wide marketing column. The visible words should include “Colophon” and this line: Who set the type.",
    "preview": {
      "layout": "columns",
      "page": "#ffffff",
      "ink": "#1d1d1f",
      "accent": "#6e6e73",
      "lines": [
        {
          "key": "title",
          "label": "Headline",
          "text": "Colophon"
        },
        {
          "key": "col1",
          "label": "Column 1",
          "text": "Who set the type.",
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
    "id": "reading-deck",
    "name": "Deck",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The Atlantic",
        "url": "https://www.theatlantic.com",
        "note": "The deck under a headline."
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
        "text": "Page #2c1810, type #f3e6d0, accent #e0a15a."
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
    "shortPrompt": "Match The Atlantic for a reading screen called Deck. The deck under a headline. Use the quote arrangement. Page #2c1810, type #f3e6d0, accent #e0a15a.",
    "fullPrompt": "Design a reading example called Deck, in the manner of The Atlantic (https://www.theatlantic.com). The deck under a headline. Arrangement: quote. One large quote and a name. Serif, italic quote. Colors: page #2c1810, type #f3e6d0, accent #e0a15a used once. Density: Airy. Do not add a row of logos under the quote. The visible words should include “Deck” and this line: The deck under a headline.",
    "preview": {
      "layout": "quote",
      "page": "#2c1810",
      "ink": "#f3e6d0",
      "accent": "#e0a15a",
      "lines": [
        {
          "key": "quote",
          "label": "Quote",
          "text": "The deck under a headline.",
          "rows": 3
        },
        {
          "key": "by",
          "label": "Name",
          "text": "Deck"
        }
      ]
    }
  },
  {
    "id": "reading-kicker",
    "name": "Kicker",
    "uses": [
      "reading"
    ],
    "references": [
      {
        "name": "The Guardian",
        "url": "https://www.theguardian.com",
        "note": "A small label above the story."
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
        "text": "Page #e8eef6, type #10233f, accent #1d4e89."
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
    "shortPrompt": "Match The Guardian for a reading screen called Kicker. A small label above the story. Use the letter arrangement. Page #e8eef6, type #10233f, accent #1d4e89.",
    "fullPrompt": "Design a reading example called Kicker, in the manner of The Guardian (https://www.theguardian.com). A small label above the story. Arrangement: letter. Who it is for, then a short letter. Serif, like paper mail. Colors: page #e8eef6, type #10233f, accent #1d4e89 used once. Density: Medium. Do not add a web form chrome around the letter. The visible words should include “Kicker” and this line: A small label above the story.",
    "preview": {
      "layout": "letter",
      "page": "#e8eef6",
      "ink": "#10233f",
      "accent": "#1d4e89",
      "lines": [
        {
          "key": "who",
          "label": "To",
          "text": "Dear reader"
        },
        {
          "key": "title",
          "label": "Subject",
          "text": "Kicker"
        },
        {
          "key": "body",
          "label": "Letter",
          "text": "A small label above the story.",
          "rows": 3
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
    "id": "settings-theme",
    "name": "Theme",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Slack",
        "url": "https://slack.com",
        "note": "Light or dark, as a choice."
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
        "text": "Page #0e3b32, type #c6a56a, accent #c6a56a."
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
    "shortPrompt": "Match Slack for a settings screen called Theme. Light or dark, as a choice. Use the groups arrangement. Page #0e3b32, type #c6a56a, accent #c6a56a.",
    "fullPrompt": "Design a settings example called Theme, in the manner of Slack (https://slack.com). Light or dark, as a choice. Arrangement: groups. A section label and setting rows. System sans. Value on the right. Colors: page #0e3b32, type #c6a56a, accent #c6a56a used once. Density: Comfortable rows. Do not add desktop window chrome on every row. The visible words should include “Theme” and this line: Light or dark, as a choice.",
    "preview": {
      "layout": "groups",
      "page": "#0e3b32",
      "ink": "#c6a56a",
      "accent": "#c6a56a",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Theme"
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
          "text": "THEME"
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
    "id": "settings-language",
    "name": "Language",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "iPhone Settings",
        "url": "https://support.apple.com",
        "note": "The language row."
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
        "text": "Page #f6f6ef, type #000000, accent #ff6600."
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
    "shortPrompt": "Match iPhone Settings for a settings screen called Language. The language row. Use the window arrangement. Page #f6f6ef, type #000000, accent #ff6600.",
    "fullPrompt": "Design a settings example called Language, in the manner of iPhone Settings (https://support.apple.com). The language row. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #f6f6ef, type #000000, accent #ff6600 used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Language” and this line: The language row.",
    "preview": {
      "layout": "window",
      "page": "#f6f6ef",
      "ink": "#000000",
      "accent": "#ff6600",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Language"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "The language row."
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
    "id": "settings-billing",
    "name": "Billing",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Stripe",
        "url": "https://stripe.com",
        "note": "The card on file."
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
        "text": "Page #121212, type #ffffff, accent #1ed760."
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
    "shortPrompt": "Match Stripe for a settings screen called Billing. The card on file. Use the list arrangement. Page #121212, type #ffffff, accent #1ed760.",
    "fullPrompt": "Design a settings example called Billing, in the manner of Stripe (https://stripe.com). The card on file. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #121212, type #ffffff, accent #1ed760 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Billing” and this line: The card on file.",
    "preview": {
      "layout": "list",
      "page": "#121212",
      "ink": "#ffffff",
      "accent": "#1ed760",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Billing"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "The card on file.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Stripe notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Billing guide"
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
    "id": "settings-devices",
    "name": "Devices",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Google Account",
        "url": "https://myaccount.google.com",
        "note": "Phones signed in."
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
        "text": "Page #f2f2f7, type #000000, accent #007aff."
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
    "shortPrompt": "Match Google Account for a settings screen called Devices. Phones signed in. Use the stack arrangement. Page #f2f2f7, type #000000, accent #007aff.",
    "fullPrompt": "Design a settings example called Devices, in the manner of Google Account (https://myaccount.google.com). Phones signed in. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #f2f2f7, type #000000, accent #007aff used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Devices” and this line: Phones signed in.",
    "preview": {
      "layout": "stack",
      "page": "#f2f2f7",
      "ink": "#000000",
      "accent": "#007aff",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "DEVICES"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Devices"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "Phones signed in.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Google Account."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Devices"
        }
      ]
    }
  },
  {
    "id": "settings-password",
    "name": "Password",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "1Password",
        "url": "https://1password.com",
        "note": "Change the password."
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
        "text": "Page #100e08, type #ffb000, accent #ffb000."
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
    "shortPrompt": "Match 1Password for a settings screen called Password. Change the password. Use the form arrangement. Page #100e08, type #ffb000, accent #ffb000.",
    "fullPrompt": "Design a settings example called Password, in the manner of 1Password (https://1password.com). Change the password. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #100e08, type #ffb000, accent #ffb000 used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Password” and this line: Change the password.",
    "preview": {
      "layout": "form",
      "page": "#100e08",
      "ink": "#ffb000",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Password"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "Change the password.",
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
    "id": "settings-blocked",
    "name": "Blocked",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "X",
        "url": "https://x.com",
        "note": "People you have blocked."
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
        "text": "Page #0c0c0c, type #f2f2f2, accent #ffb000."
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
    "shortPrompt": "Match X for a settings screen called Blocked. People you have blocked. Use the groups arrangement. Page #0c0c0c, type #f2f2f2, accent #ffb000.",
    "fullPrompt": "Design a settings example called Blocked, in the manner of X (https://x.com). People you have blocked. Arrangement: groups. A section label and setting rows. System sans. Value on the right. Colors: page #0c0c0c, type #f2f2f2, accent #ffb000 used once. Density: Comfortable rows. Do not add desktop window chrome on every row. The visible words should include “Blocked” and this line: People you have blocked.",
    "preview": {
      "layout": "groups",
      "page": "#0c0c0c",
      "ink": "#f2f2f2",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Blocked"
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
          "text": "BLOCKED"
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
    "id": "settings-storage",
    "name": "Storage",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "iPhone Settings",
        "url": "https://support.apple.com",
        "note": "How full the phone is."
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
        "text": "Page #e4e0d6, type #161616, accent #161616."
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
    "shortPrompt": "Match iPhone Settings for a settings screen called Storage. How full the phone is. Use the window arrangement. Page #e4e0d6, type #161616, accent #161616.",
    "fullPrompt": "Design a settings example called Storage, in the manner of iPhone Settings (https://support.apple.com). How full the phone is. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #e4e0d6, type #161616, accent #161616 used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Storage” and this line: How full the phone is.",
    "preview": {
      "layout": "window",
      "page": "#e4e0d6",
      "ink": "#161616",
      "accent": "#161616",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Storage"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "How full the"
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
    "id": "settings-shortcuts",
    "name": "Shortcuts",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "VS Code",
        "url": "https://code.visualstudio.com",
        "note": "A command and its keys."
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
        "text": "Page #f3ead7, type #231c14, accent #231c14."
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
    "shortPrompt": "Match VS Code for a settings screen called Shortcuts. A command and its keys. Use the list arrangement. Page #f3ead7, type #231c14, accent #231c14.",
    "fullPrompt": "Design a settings example called Shortcuts, in the manner of VS Code (https://code.visualstudio.com). A command and its keys. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #f3ead7, type #231c14, accent #231c14 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Shortcuts” and this line: A command and its keys.",
    "preview": {
      "layout": "list",
      "page": "#f3ead7",
      "ink": "#231c14",
      "accent": "#231c14",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Shortcuts"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "A command and its keys.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "VS Code notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Shortcuts guide"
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
    "id": "settings-connected",
    "name": "Connected",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Google Account",
        "url": "https://myaccount.google.com",
        "note": "Apps that have access."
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
        "text": "Page #0b1f3a, type #f4efe4, accent #f2c14e."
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
    "shortPrompt": "Match Google Account for a settings screen called Connected. Apps that have access. Use the stack arrangement. Page #0b1f3a, type #f4efe4, accent #f2c14e.",
    "fullPrompt": "Design a settings example called Connected, in the manner of Google Account (https://myaccount.google.com). Apps that have access. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #0b1f3a, type #f4efe4, accent #f2c14e used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Connected” and this line: Apps that have access.",
    "preview": {
      "layout": "stack",
      "page": "#0b1f3a",
      "ink": "#f4efe4",
      "accent": "#f2c14e",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "CONNECTED"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Connected"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "Apps that have access.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Google Account."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Connected"
        }
      ]
    }
  },
  {
    "id": "settings-quiet-hours",
    "name": "Quiet Hours",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "iOS Focus",
        "url": "https://support.apple.com",
        "note": "When alerts stay silent."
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
        "text": "Page #1a1a1a, type #ffffff, accent #e23d28."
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
    "shortPrompt": "Match iOS Focus for a settings screen called Quiet Hours. When alerts stay silent. Use the form arrangement. Page #1a1a1a, type #ffffff, accent #e23d28.",
    "fullPrompt": "Design a settings example called Quiet Hours, in the manner of iOS Focus (https://support.apple.com). When alerts stay silent. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #1a1a1a, type #ffffff, accent #e23d28 used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Quiet Hours” and this line: When alerts stay silent.",
    "preview": {
      "layout": "form",
      "page": "#1a1a1a",
      "ink": "#ffffff",
      "accent": "#e23d28",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Quiet Hours"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "When alerts stay silent.",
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
    "id": "settings-backup",
    "name": "Backup",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "iCloud",
        "url": "https://www.apple.com/icloud/",
        "note": "The last backup time."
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
        "text": "Page #fff8f0, type #3d2914, accent #c2410c."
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
    "shortPrompt": "Match iCloud for a settings screen called Backup. The last backup time. Use the groups arrangement. Page #fff8f0, type #3d2914, accent #c2410c.",
    "fullPrompt": "Design a settings example called Backup, in the manner of iCloud (https://www.apple.com/icloud/). The last backup time. Arrangement: groups. A section label and setting rows. System sans. Value on the right. Colors: page #fff8f0, type #3d2914, accent #c2410c used once. Density: Comfortable rows. Do not add desktop window chrome on every row. The visible words should include “Backup” and this line: The last backup time.",
    "preview": {
      "layout": "groups",
      "page": "#fff8f0",
      "ink": "#3d2914",
      "accent": "#c2410c",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Backup"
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
          "text": "BACKUP"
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
    "id": "settings-your-name",
    "name": "Your Name",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Instagram",
        "url": "https://www.instagram.com",
        "note": "The name on the account."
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
        "text": "Page #e7f0ea, type #143028, accent #0f6e56."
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
    "shortPrompt": "Match Instagram for a settings screen called Your Name. The name on the account. Use the window arrangement. Page #e7f0ea, type #143028, accent #0f6e56.",
    "fullPrompt": "Design a settings example called Your Name, in the manner of Instagram (https://www.instagram.com). The name on the account. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #e7f0ea, type #143028, accent #0f6e56 used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Your Name” and this line: The name on the account.",
    "preview": {
      "layout": "window",
      "page": "#e7f0ea",
      "ink": "#143028",
      "accent": "#0f6e56",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Your Name"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "The name on"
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
    "id": "settings-mail-pref",
    "name": "Mail Pref",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Gmail",
        "url": "https://mail.google.com",
        "note": "What mail you want."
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
        "text": "Page #f7f3ea, type #2a1818, accent #8c2f39."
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
    "shortPrompt": "Match Gmail for a settings screen called Mail Pref. What mail you want. Use the list arrangement. Page #f7f3ea, type #2a1818, accent #8c2f39.",
    "fullPrompt": "Design a settings example called Mail Pref, in the manner of Gmail (https://mail.google.com). What mail you want. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #f7f3ea, type #2a1818, accent #8c2f39 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Mail Pref” and this line: What mail you want.",
    "preview": {
      "layout": "list",
      "page": "#f7f3ea",
      "ink": "#2a1818",
      "accent": "#8c2f39",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Mail Pref"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "What mail you want.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Gmail notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Mail Pref guide"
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
    "id": "settings-two-factor",
    "name": "Two Factor",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Google Account",
        "url": "https://myaccount.google.com",
        "note": "The second step is on."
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
        "text": "Page #101418, type #d7ffe4, accent #7ddea0."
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
    "shortPrompt": "Match Google Account for a settings screen called Two Factor. The second step is on. Use the stack arrangement. Page #101418, type #d7ffe4, accent #7ddea0.",
    "fullPrompt": "Design a settings example called Two Factor, in the manner of Google Account (https://myaccount.google.com). The second step is on. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #101418, type #d7ffe4, accent #7ddea0 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Two Factor” and this line: The second step is on.",
    "preview": {
      "layout": "stack",
      "page": "#101418",
      "ink": "#d7ffe4",
      "accent": "#7ddea0",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "TWO"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Two Factor"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "The second step is on.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Google Account."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Two Factor"
        }
      ]
    }
  },
  {
    "id": "settings-sessions",
    "name": "Sessions",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "GitHub",
        "url": "https://github.com/settings/sessions",
        "note": "Where you are signed in."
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
        "text": "Page #efe8f5, type #241833, accent #5b3a8c."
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
    "shortPrompt": "Match GitHub for a settings screen called Sessions. Where you are signed in. Use the form arrangement. Page #efe8f5, type #241833, accent #5b3a8c.",
    "fullPrompt": "Design a settings example called Sessions, in the manner of GitHub (https://github.com/settings/sessions). Where you are signed in. Arrangement: form. A title, a hint, and one button. Plain sans. The button is a verb. Colors: page #efe8f5, type #241833, accent #5b3a8c used once. Density: Low. One task. Do not add more than one competing button. The visible words should include “Sessions” and this line: Where you are signed in.",
    "preview": {
      "layout": "form",
      "page": "#efe8f5",
      "ink": "#241833",
      "accent": "#5b3a8c",
      "lines": [
        {
          "key": "title",
          "label": "Task",
          "text": "Sessions"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "Where you are signed in.",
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
    "id": "settings-delete",
    "name": "Delete",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Instagram",
        "url": "https://www.instagram.com",
        "note": "The dangerous row, set apart."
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
        "text": "Page #f4efe6, type #1c1612, accent #9c3418."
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
    "shortPrompt": "Match Instagram for a settings screen called Delete. The dangerous row, set apart. Use the groups arrangement. Page #f4efe6, type #1c1612, accent #9c3418.",
    "fullPrompt": "Design a settings example called Delete, in the manner of Instagram (https://www.instagram.com). The dangerous row, set apart. Arrangement: groups. A section label and setting rows. System sans. Value on the right. Colors: page #f4efe6, type #1c1612, accent #9c3418 used once. Density: Comfortable rows. Do not add desktop window chrome on every row. The visible words should include “Delete” and this line: The dangerous row, set apart.",
    "preview": {
      "layout": "groups",
      "page": "#f4efe6",
      "ink": "#1c1612",
      "accent": "#9c3418",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Delete"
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
          "text": "DELETE"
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
    "id": "settings-access",
    "name": "Access",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "iPhone Settings",
        "url": "https://support.apple.com",
        "note": "Text size and motion."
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
        "text": "Page #ffffff, type #1d1d1f, accent #6e6e73."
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
    "shortPrompt": "Match iPhone Settings for a settings screen called Access. Text size and motion. Use the window arrangement. Page #ffffff, type #1d1d1f, accent #6e6e73.",
    "fullPrompt": "Design a settings example called Access, in the manner of iPhone Settings (https://support.apple.com). Text size and motion. Arrangement: window. A title bar, two fields, and a status line. Small system type. Colors: page #ffffff, type #1d1d1f, accent #6e6e73 used once. Density: Compact. Do not add pill buttons and a dark marketing hero. The visible words should include “Access” and this line: Text size and motion.",
    "preview": {
      "layout": "window",
      "page": "#ffffff",
      "ink": "#1d1d1f",
      "accent": "#6e6e73",
      "lines": [
        {
          "key": "title",
          "label": "Window",
          "text": "Access"
        },
        {
          "key": "name",
          "label": "Field 1",
          "text": "Text size and"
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
    "id": "settings-default",
    "name": "Default",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Android settings",
        "url": "https://www.android.com",
        "note": "The app that opens links."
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
        "text": "Page #2c1810, type #f3e6d0, accent #e0a15a."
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
    "shortPrompt": "Match Android settings for a settings screen called Default. The app that opens links. Use the list arrangement. Page #2c1810, type #f3e6d0, accent #e0a15a.",
    "fullPrompt": "Design a settings example called Default, in the manner of Android settings (https://www.android.com). The app that opens links. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #2c1810, type #f3e6d0, accent #e0a15a used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Default” and this line: The app that opens links.",
    "preview": {
      "layout": "list",
      "page": "#2c1810",
      "ink": "#f3e6d0",
      "accent": "#e0a15a",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Default"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "The app that opens links.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Android settings notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Default guide"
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
    "id": "settings-sign-out",
    "name": "Sign Out",
    "uses": [
      "settings"
    ],
    "references": [
      {
        "name": "Netflix",
        "url": "https://www.netflix.com",
        "note": "This device, or all of them."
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
        "text": "Page #e8eef6, type #10233f, accent #1d4e89."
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
    "shortPrompt": "Match Netflix for a settings screen called Sign Out. This device, or all of them. Use the stack arrangement. Page #e8eef6, type #10233f, accent #1d4e89.",
    "fullPrompt": "Design a settings example called Sign Out, in the manner of Netflix (https://www.netflix.com). This device, or all of them. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #e8eef6, type #10233f, accent #1d4e89 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Sign Out” and this line: This device, or all of them.",
    "preview": {
      "layout": "stack",
      "page": "#e8eef6",
      "ink": "#10233f",
      "accent": "#1d4e89",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "SIGN"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Sign Out"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "This device, or all of them.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on Netflix."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Sign Out"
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
  },
  {
    "id": "search-people",
    "name": "People",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "LinkedIn",
        "url": "https://www.linkedin.com",
        "note": "Names that match."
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
        "text": "Page #0e3b32, type #c6a56a, accent #c6a56a."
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
    "shortPrompt": "Match LinkedIn for a search screen called People. Names that match. Use the search arrangement. Page #0e3b32, type #c6a56a, accent #c6a56a.",
    "fullPrompt": "Design a search example called People, in the manner of LinkedIn (https://www.linkedin.com). Names that match. Arrangement: search. A word, one field, two buttons. The word carries the only color. Colors: page #0e3b32, type #c6a56a, accent #c6a56a used once. Density: As low as a homepage. Do not add results and a sidebar on this screen. The visible words should include “People” and this line: Names that match.",
    "preview": {
      "layout": "search",
      "page": "#0e3b32",
      "ink": "#c6a56a",
      "accent": "#c6a56a",
      "lines": [
        {
          "key": "word",
          "label": "Word",
          "text": "PEOPLE"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "Names that match.",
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
    "id": "search-files",
    "name": "Files",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Finder",
        "url": "https://support.apple.com/guide/mac-help/welcome/mac",
        "note": "Files that match the words."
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
        "text": "Page #f6f6ef, type #000000, accent #ff6600."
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
    "shortPrompt": "Match Finder for a search screen called Files. Files that match the words. Use the list arrangement. Page #f6f6ef, type #000000, accent #ff6600.",
    "fullPrompt": "Design a search example called Files, in the manner of Finder (https://support.apple.com/guide/mac-help/welcome/mac). Files that match the words. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #f6f6ef, type #000000, accent #ff6600 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Files” and this line: Files that match the words.",
    "preview": {
      "layout": "list",
      "page": "#f6f6ef",
      "ink": "#000000",
      "accent": "#ff6600",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Files"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "Files that match the words.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Finder notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Files guide"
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
    "id": "search-map-query",
    "name": "Map Query",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Google Maps",
        "url": "https://maps.google.com",
        "note": "A place query and three hits."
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
        "text": "Page #121212, type #ffffff, accent #1ed760."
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
    "shortPrompt": "Match Google Maps for a search screen called Map Query. A place query and three hits. Use the table arrangement. Page #121212, type #ffffff, accent #1ed760.",
    "fullPrompt": "Design a search example called Map Query, in the manner of Google Maps (https://maps.google.com). A place query and three hits. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #121212, type #ffffff, accent #1ed760 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Map Query” and this line: A place query and three hits.",
    "preview": {
      "layout": "table",
      "page": "#121212",
      "ink": "#ffffff",
      "accent": "#1ed760",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Map Query"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "MAP1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "MAP2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "MAP3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "search-help-find",
    "name": "Help Find",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Apple Support",
        "url": "https://support.apple.com",
        "note": "Help articles for the words."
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
        "text": "Page #f2f2f7, type #000000, accent #007aff."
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
    "shortPrompt": "Match Apple Support for a search screen called Help Find. Help articles for the words. Use the log arrangement. Page #f2f2f7, type #000000, accent #007aff.",
    "fullPrompt": "Design a search example called Help Find, in the manner of Apple Support (https://support.apple.com). Help articles for the words. Arrangement: log. One column of log lines. Monospace only. Colors: page #f2f2f7, type #000000, accent #007aff used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Help Find” and this line: Help articles for the words.",
    "preview": {
      "layout": "log",
      "page": "#f2f2f7",
      "ink": "#000000",
      "accent": "#007aff",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open help-find"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Help articles for the words.",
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
    "id": "search-code-find",
    "name": "Code Find",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "GitHub",
        "url": "https://github.com/search",
        "note": "Code hits for a symbol."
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
        "text": "Page #100e08, type #ffb000, accent #ffb000."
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
    "shortPrompt": "Match GitHub for a search screen called Code Find. Code hits for a symbol. Use the stack arrangement. Page #100e08, type #ffb000, accent #ffb000.",
    "fullPrompt": "Design a search example called Code Find, in the manner of GitHub (https://github.com/search). Code hits for a symbol. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #100e08, type #ffb000, accent #ffb000 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Code Find” and this line: Code hits for a symbol.",
    "preview": {
      "layout": "stack",
      "page": "#100e08",
      "ink": "#ffb000",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "CODE"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Code Find"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "Code hits for a symbol.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on GitHub."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Code Find"
        }
      ]
    }
  },
  {
    "id": "search-product-find",
    "name": "Product Find",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Amazon",
        "url": "https://www.amazon.com",
        "note": "Products for the words."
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
        "text": "Page #0c0c0c, type #f2f2f2, accent #ffb000."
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
    "shortPrompt": "Match Amazon for a search screen called Product Find. Products for the words. Use the search arrangement. Page #0c0c0c, type #f2f2f2, accent #ffb000.",
    "fullPrompt": "Design a search example called Product Find, in the manner of Amazon (https://www.amazon.com). Products for the words. Arrangement: search. A word, one field, two buttons. The word carries the only color. Colors: page #0c0c0c, type #f2f2f2, accent #ffb000 used once. Density: As low as a homepage. Do not add results and a sidebar on this screen. The visible words should include “Product Find” and this line: Products for the words.",
    "preview": {
      "layout": "search",
      "page": "#0c0c0c",
      "ink": "#f2f2f2",
      "accent": "#ffb000",
      "lines": [
        {
          "key": "word",
          "label": "Word",
          "text": "PRODUCT"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "Products for the words.",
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
    "id": "search-define",
    "name": "Define",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Merriam-Webster",
        "url": "https://www.merriam-webster.com",
        "note": "A word and a definition."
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
        "text": "Page #e4e0d6, type #161616, accent #161616."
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
    "shortPrompt": "Match Merriam-Webster for a search screen called Define. A word and a definition. Use the list arrangement. Page #e4e0d6, type #161616, accent #161616.",
    "fullPrompt": "Design a search example called Define, in the manner of Merriam-Webster (https://www.merriam-webster.com). A word and a definition. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #e4e0d6, type #161616, accent #161616 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Define” and this line: A word and a definition.",
    "preview": {
      "layout": "list",
      "page": "#e4e0d6",
      "ink": "#161616",
      "accent": "#161616",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Define"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "A word and a definition.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Merriam-Webster notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Define guide"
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
    "id": "search-address",
    "name": "Address",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "USPS",
        "url": "https://www.usps.com",
        "note": "A lookup for a street."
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
        "text": "Page #f3ead7, type #231c14, accent #231c14."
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
    "shortPrompt": "Match USPS for a search screen called Address. A lookup for a street. Use the table arrangement. Page #f3ead7, type #231c14, accent #231c14.",
    "fullPrompt": "Design a search example called Address, in the manner of USPS (https://www.usps.com). A lookup for a street. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #f3ead7, type #231c14, accent #231c14 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Address” and this line: A lookup for a street.",
    "preview": {
      "layout": "table",
      "page": "#f3ead7",
      "ink": "#231c14",
      "accent": "#231c14",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Address"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "ADDRESS1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "ADDRESS2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "ADDRESS3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "search-ticker",
    "name": "Ticker",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Yahoo Finance",
        "url": "https://finance.yahoo.com",
        "note": "A symbol and a name."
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
        "text": "Page #0b1f3a, type #f4efe4, accent #f2c14e."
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
    "shortPrompt": "Match Yahoo Finance for a search screen called Ticker. A symbol and a name. Use the log arrangement. Page #0b1f3a, type #f4efe4, accent #f2c14e.",
    "fullPrompt": "Design a search example called Ticker, in the manner of Yahoo Finance (https://finance.yahoo.com). A symbol and a name. Arrangement: log. One column of log lines. Monospace only. Colors: page #0b1f3a, type #f4efe4, accent #f2c14e used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Ticker” and this line: A symbol and a name.",
    "preview": {
      "layout": "log",
      "page": "#0b1f3a",
      "ink": "#f4efe4",
      "accent": "#f2c14e",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open ticker"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "A symbol and a name.",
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
    "id": "search-recipe-find",
    "name": "Recipe Find",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "NYT Cooking",
        "url": "https://cooking.nytimes.com",
        "note": "Dishes for an ingredient."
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
        "text": "Page #1a1a1a, type #ffffff, accent #e23d28."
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
    "shortPrompt": "Match NYT Cooking for a search screen called Recipe Find. Dishes for an ingredient. Use the stack arrangement. Page #1a1a1a, type #ffffff, accent #e23d28.",
    "fullPrompt": "Design a search example called Recipe Find, in the manner of NYT Cooking (https://cooking.nytimes.com). Dishes for an ingredient. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #1a1a1a, type #ffffff, accent #e23d28 used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “Recipe Find” and this line: Dishes for an ingredient.",
    "preview": {
      "layout": "stack",
      "page": "#1a1a1a",
      "ink": "#ffffff",
      "accent": "#e23d28",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "RECIPE"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "Recipe Find"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "Dishes for an ingredient.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Seen on NYT Cooking."
        },
        {
          "key": "c",
          "label": "Line 3",
          "text": "Recipe Find"
        }
      ]
    }
  },
  {
    "id": "search-job-find",
    "name": "Job Find",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "LinkedIn",
        "url": "https://www.linkedin.com/jobs",
        "note": "Roles that match."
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
        "text": "Page #fff8f0, type #3d2914, accent #c2410c."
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
    "shortPrompt": "Match LinkedIn for a search screen called Job Find. Roles that match. Use the search arrangement. Page #fff8f0, type #3d2914, accent #c2410c.",
    "fullPrompt": "Design a search example called Job Find, in the manner of LinkedIn (https://www.linkedin.com/jobs). Roles that match. Arrangement: search. A word, one field, two buttons. The word carries the only color. Colors: page #fff8f0, type #3d2914, accent #c2410c used once. Density: As low as a homepage. Do not add results and a sidebar on this screen. The visible words should include “Job Find” and this line: Roles that match.",
    "preview": {
      "layout": "search",
      "page": "#fff8f0",
      "ink": "#3d2914",
      "accent": "#c2410c",
      "lines": [
        {
          "key": "word",
          "label": "Word",
          "text": "JOB"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "Roles that match.",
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
    "id": "search-image-words",
    "name": "Image Words",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Google",
        "url": "https://www.google.com",
        "note": "A query meant for pictures, shown as text hits."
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
        "text": "Page #e7f0ea, type #143028, accent #0f6e56."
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
    "shortPrompt": "Match Google for a search screen called Image Words. A query meant for pictures, shown as text hits. Use the list arrangement. Page #e7f0ea, type #143028, accent #0f6e56.",
    "fullPrompt": "Design a search example called Image Words, in the manner of Google (https://www.google.com). A query meant for pictures, shown as text hits. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #e7f0ea, type #143028, accent #0f6e56 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Image Words” and this line: A query meant for pictures, shown as text hits.",
    "preview": {
      "layout": "list",
      "page": "#e7f0ea",
      "ink": "#143028",
      "accent": "#0f6e56",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Image Words"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "A query meant for pictures, shown as text hits.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Google notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Image Words guide"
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
    "id": "search-filters",
    "name": "Filters",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Airbnb",
        "url": "https://www.airbnb.com",
        "note": "Price and dates as the query."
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
        "text": "Page #f7f3ea, type #2a1818, accent #8c2f39."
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
    "shortPrompt": "Match Airbnb for a search screen called Filters. Price and dates as the query. Use the table arrangement. Page #f7f3ea, type #2a1818, accent #8c2f39.",
    "fullPrompt": "Design a search example called Filters, in the manner of Airbnb (https://www.airbnb.com). Price and dates as the query. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #f7f3ea, type #2a1818, accent #8c2f39 used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Filters” and this line: Price and dates as the query.",
    "preview": {
      "layout": "table",
      "page": "#f7f3ea",
      "ink": "#2a1818",
      "accent": "#8c2f39",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Filters"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "FILTERS1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "FILTERS2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "FILTERS3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "search-saved",
    "name": "Saved",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Google",
        "url": "https://www.google.com",
        "note": "A search you kept."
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
        "text": "Page #101418, type #d7ffe4, accent #7ddea0."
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
    "shortPrompt": "Match Google for a search screen called Saved. A search you kept. Use the log arrangement. Page #101418, type #d7ffe4, accent #7ddea0.",
    "fullPrompt": "Design a search example called Saved, in the manner of Google (https://www.google.com). A search you kept. Arrangement: log. One column of log lines. Monospace only. Colors: page #101418, type #d7ffe4, accent #7ddea0 used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Saved” and this line: A search you kept.",
    "preview": {
      "layout": "log",
      "page": "#101418",
      "ink": "#d7ffe4",
      "accent": "#7ddea0",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open saved"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "A search you kept.",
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
    "id": "search-none-found",
    "name": "None Found",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Google",
        "url": "https://www.google.com",
        "note": "The words, and that nothing matched."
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
        "text": "Page #efe8f5, type #241833, accent #5b3a8c."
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
    "shortPrompt": "Match Google for a search screen called None Found. The words, and that nothing matched. Use the stack arrangement. Page #efe8f5, type #241833, accent #5b3a8c.",
    "fullPrompt": "Design a search example called None Found, in the manner of Google (https://www.google.com). The words, and that nothing matched. Arrangement: stack. A kicker, a title, and three short lines. Mixed sizes, one column. Colors: page #efe8f5, type #241833, accent #5b3a8c used once. Density: Medium. Do not add a hero image and a card grid. The visible words should include “None Found” and this line: The words, and that nothing matched.",
    "preview": {
      "layout": "stack",
      "page": "#efe8f5",
      "ink": "#241833",
      "accent": "#5b3a8c",
      "lines": [
        {
          "key": "kicker",
          "label": "Kicker",
          "text": "NONE"
        },
        {
          "key": "title",
          "label": "Title",
          "text": "None Found"
        },
        {
          "key": "a",
          "label": "Line 1",
          "text": "The words, and that nothing matched.",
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
          "text": "None Found"
        }
      ]
    }
  },
  {
    "id": "search-site-find",
    "name": "Site Find",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Wikipedia",
        "url": "https://www.wikipedia.org",
        "note": "Search inside one site."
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
        "text": "Page #f4efe6, type #1c1612, accent #9c3418."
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
    "shortPrompt": "Match Wikipedia for a search screen called Site Find. Search inside one site. Use the search arrangement. Page #f4efe6, type #1c1612, accent #9c3418.",
    "fullPrompt": "Design a search example called Site Find, in the manner of Wikipedia (https://www.wikipedia.org). Search inside one site. Arrangement: search. A word, one field, two buttons. The word carries the only color. Colors: page #f4efe6, type #1c1612, accent #9c3418 used once. Density: As low as a homepage. Do not add results and a sidebar on this screen. The visible words should include “Site Find” and this line: Search inside one site.",
    "preview": {
      "layout": "search",
      "page": "#f4efe6",
      "ink": "#1c1612",
      "accent": "#9c3418",
      "lines": [
        {
          "key": "word",
          "label": "Word",
          "text": "SITE"
        },
        {
          "key": "hint",
          "label": "Hint",
          "text": "Search inside one site.",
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
    "id": "search-palette",
    "name": "Palette",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Raycast",
        "url": "https://www.raycast.com",
        "note": "Commands matching what you typed."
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
        "text": "Page #ffffff, type #1d1d1f, accent #6e6e73."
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
    "shortPrompt": "Match Raycast for a search screen called Palette. Commands matching what you typed. Use the list arrangement. Page #ffffff, type #1d1d1f, accent #6e6e73.",
    "fullPrompt": "Design a search example called Palette, in the manner of Raycast (https://www.raycast.com). Commands matching what you typed. Arrangement: list. A heading and a stack of links. Default-size links. Colors: page #ffffff, type #1d1d1f, accent #6e6e73 used once. Density: Plain and tight. Do not add thumbnails and colored cards. The visible words should include “Palette” and this line: Commands matching what you typed.",
    "preview": {
      "layout": "list",
      "page": "#ffffff",
      "ink": "#1d1d1f",
      "accent": "#6e6e73",
      "lines": [
        {
          "key": "title",
          "label": "Heading",
          "text": "Palette"
        },
        {
          "key": "a",
          "label": "Link 1",
          "text": "Commands matching what you typed.",
          "rows": 2
        },
        {
          "key": "b",
          "label": "Link 2",
          "text": "Raycast notes"
        },
        {
          "key": "c",
          "label": "Link 3",
          "text": "Palette guide"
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
    "id": "search-did-you-mean",
    "name": "Did You Mean",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "Google",
        "url": "https://www.google.com",
        "note": "A spelling and a suggestion."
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
        "text": "Page #2c1810, type #f3e6d0, accent #e0a15a."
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
    "shortPrompt": "Match Google for a search screen called Did You Mean. A spelling and a suggestion. Use the table arrangement. Page #2c1810, type #f3e6d0, accent #e0a15a.",
    "fullPrompt": "Design a search example called Did You Mean, in the manner of Google (https://www.google.com). A spelling and a suggestion. Arrangement: table. A colored header and three tight rows. Small sans. Prices or codes line up. Colors: page #2c1810, type #f3e6d0, accent #e0a15a used once. Density: High. Do not add lifestyle photos and huge heroes. The visible words should include “Did You Mean” and this line: A spelling and a suggestion.",
    "preview": {
      "layout": "table",
      "page": "#2c1810",
      "ink": "#f3e6d0",
      "accent": "#e0a15a",
      "lines": [
        {
          "key": "title",
          "label": "Title",
          "text": "Did You Mean"
        },
        {
          "key": "p1",
          "label": "Row 1",
          "text": "DID1|Item 1|$6"
        },
        {
          "key": "p2",
          "label": "Row 2",
          "text": "DID2|Item 2|$12"
        },
        {
          "key": "p3",
          "label": "Row 3",
          "text": "DID3|Item 3|$18"
        }
      ]
    }
  },
  {
    "id": "search-docs-find",
    "name": "Docs Find",
    "uses": [
      "search"
    ],
    "references": [
      {
        "name": "MDN",
        "url": "https://developer.mozilla.org",
        "note": "Doc pages for a term."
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
        "text": "Page #e8eef6, type #10233f, accent #1d4e89."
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
    "shortPrompt": "Match MDN for a search screen called Docs Find. Doc pages for a term. Use the log arrangement. Page #e8eef6, type #10233f, accent #1d4e89.",
    "fullPrompt": "Design a search example called Docs Find, in the manner of MDN (https://developer.mozilla.org). Doc pages for a term. Arrangement: log. One column of log lines. Monospace only. Colors: page #e8eef6, type #10233f, accent #1d4e89 used once. Density: Tight, like a log. Do not add panels, glow, and serif headlines. The visible words should include “Docs Find” and this line: Doc pages for a term.",
    "preview": {
      "layout": "log",
      "page": "#e8eef6",
      "ink": "#10233f",
      "accent": "#1d4e89",
      "lines": [
        {
          "key": "a",
          "label": "Line 1",
          "text": "$ open docs-find"
        },
        {
          "key": "b",
          "label": "Line 2",
          "text": "Doc pages for a term.",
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
  }
];

export const extraById: Record<string, StyleEntry> = Object.fromEntries(
  extraStyles.map((style) => [style.id, style]),
);
