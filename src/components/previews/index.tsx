"use client";

import { createContext, useContext, type JSX } from "react";
import type { StylePreviewConfig } from "../../data/styles";
import { extraById } from "../../data/extra-styles";
import { GeneratedView } from "./GeneratedView";
import { fieldText } from "./copy";
import { AlbumArt, HarborPhoto, HingeFigure, LampStill, ListingThumb, OutdoorClip, PhoneStill, StreetPhoto } from "./scenes";
import styles from "./previews.module.css";

const LinesContext = createContext<Record<string, string> | null>(null);

function usePiece(id: string, key: string) {
  const lines = useContext(LinesContext);
  if (lines && key in lines) return lines[key];
  return fieldText(id, key);
}

function Lines({ text }: { text: string }) {
  const parts = text.split("\n");
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {index > 0 ? <br /> : null}
          {part}
        </span>
      ))}
    </>
  );
}

function cells(value: string) {
  const [a = "", b = "", c = ""] = value.split("|");
  return [a, b, c] as const;
}

const WORD_COLORS = ["#4285f4", "#ea4335", "#fbbc05", "#4285f4", "#34a853", "#ea4335"];

function SwissPoster() {
  const num = usePiece("swiss-poster", "num");
  const city = usePiece("swiss-poster", "city");
  const title = usePiece("swiss-poster", "title");
  const body = usePiece("swiss-poster", "body");
  const link = usePiece("swiss-poster", "link");
  return (
    <div className={styles.swiss}>
      <div className={styles.swissTop}>
        <span>{num}</span>
        <span>{city}</span>
      </div>
      <h3>
        <Lines text={title} />
      </h3>
      <div className={styles.swissBar} />
      <p>{body}</p>
      <a href="#swiss-poster">{link}</a>
    </div>
  );
}

function SundayEditorial() {
  const kicker = usePiece("sunday-editorial", "kicker");
  const title = usePiece("sunday-editorial", "title");
  const deck = usePiece("sunday-editorial", "deck");
  const by = usePiece("sunday-editorial", "by");
  const quote = usePiece("sunday-editorial", "quote");
  return (
    <div className={styles.edit}>
      <p className={styles.kicker}>{kicker}</p>
      <h3>{title}</h3>
      <p className={styles.deck}>{deck}</p>
      <HarborPhoto />
      <p className={styles.by}>{by}</p>
      <blockquote>{quote}</blockquote>
    </div>
  );
}

function ConcreteBrutal() {
  const head = usePiece("concrete-brutal", "head");
  const left = usePiece("concrete-brutal", "left");
  const right = usePiece("concrete-brutal", "right");
  const button = usePiece("concrete-brutal", "button");
  return (
    <div className={styles.brute}>
      <div className={styles.bruteHead}>{head}</div>
      <div className={styles.bruteGrid}>
        <div>{left}</div>
        <div>{right}</div>
      </div>
      <button type="button">{button}</button>
    </div>
  );
}

function BeigeWorkstation() {
  const title = usePiece("beige-workstation", "title");
  const name = usePiece("beige-workstation", "name");
  const desk = usePiece("beige-workstation", "desk");
  const status = usePiece("beige-workstation", "status");
  return (
    <div className={styles.win}>
      <div className={styles.winFrame}>
        <div className={styles.winBar}>
          <span>{title}</span>
          <span>_ □ ✕</span>
        </div>
        <div className={styles.winMenu}>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
        </div>
        <form className={styles.winForm}>
          <label>
            Name
            <input readOnly value={name} />
          </label>
          <label>
            Desk
            <input readOnly value={desk} />
          </label>
          <div className={styles.winButtons}>
            <button type="button">OK</button>
            <button type="button">Cancel</button>
          </div>
        </form>
        <div className={styles.winStatus}>{status}</div>
      </div>
    </div>
  );
}

function PhosphorDesk() {
  const ls = usePiece("phosphor-desk", "ls");
  const files = usePiece("phosphor-desk", "files");
  const cat = usePiece("phosphor-desk", "cat");
  const note = usePiece("phosphor-desk", "note");
  const prompt = usePiece("phosphor-desk", "prompt");
  return (
    <div className={styles.term}>
      <p>{ls}</p>
      <p>{files}</p>
      <p>{cat}</p>
      <p className={styles.dim}>{note}</p>
      <p>
        {prompt} <span className={styles.caret}>█</span>
      </p>
    </div>
  );
}

function DecoTicket() {
  const place = usePiece("deco-ticket", "place");
  const when = usePiece("deco-ticket", "when");
  const admit = usePiece("deco-ticket", "admit");
  return (
    <div className={styles.deco}>
      <div className={styles.decoFrame}>
        <p>{place}</p>
        <h3>
          <Lines text={when} />
        </h3>
        <p>{admit}</p>
      </div>
    </div>
  );
}

function LedgerForm() {
  const form = usePiece("ledger-form", "form");
  const no = usePiece("ledger-form", "no");
  const nameLabel = usePiece("ledger-form", "nameLabel");
  const name = usePiece("ledger-form", "name");
  const cityLabel = usePiece("ledger-form", "cityLabel");
  const city = usePiece("ledger-form", "city");
  const reasonLabel = usePiece("ledger-form", "reasonLabel");
  const reason = usePiece("ledger-form", "reason");
  const stamp = usePiece("ledger-form", "stamp");
  return (
    <div className={styles.ledger}>
      <div className={styles.ledgerHead}>
        <span>{form}</span>
        <span>{no}</span>
      </div>
      <div className={styles.ledgerRow}>
        <strong>{nameLabel}</strong>
        <span>{name}</span>
      </div>
      <div className={styles.ledgerRow}>
        <strong>{cityLabel}</strong>
        <span>{city}</span>
      </div>
      <div className={styles.ledgerRow}>
        <strong>{reasonLabel}</strong>
        <span>{reason}</span>
      </div>
      <div className={styles.stamp}>{stamp}</div>
    </div>
  );
}

function ColumnNewsprint() {
  const title = usePiece("column-newsprint", "title");
  const col1 = usePiece("column-newsprint", "col1");
  const col2 = usePiece("column-newsprint", "col2");
  const col3 = usePiece("column-newsprint", "col3");
  return (
    <div className={styles.news}>
      <h3>{title}</h3>
      <StreetPhoto />
      <div className={styles.cols}>
        <p>{col1}</p>
        <p>{col2}</p>
        <p>{col3}</p>
      </div>
    </div>
  );
}

function SplitCampaign() {
  const title = usePiece("split-campaign", "title");
  const button = usePiece("split-campaign", "button");
  return (
    <div className={styles.split}>
      <div className={styles.splitColor}>
        <OutdoorClip fill />
      </div>
      <div className={styles.splitType}>
        <h3>
          <Lines text={title} />
        </h3>
        <button type="button">{button}</button>
      </div>
    </div>
  );
}

function OpsTape() {
  const h1 = usePiece("ops-tape", "h1");
  const h2 = usePiece("ops-tape", "h2");
  const h3 = usePiece("ops-tape", "h3");
  const rows = [
    cells(usePiece("ops-tape", "r1")),
    cells(usePiece("ops-tape", "r2")),
    cells(usePiece("ops-tape", "r3")),
    cells(usePiece("ops-tape", "r4")),
    cells(usePiece("ops-tape", "r5")),
  ];
  return (
    <div className={styles.ops}>
      <div className={styles.opsHead}>
        <span>{h1}</span>
        <span>{h2}</span>
        <span>{h3}</span>
      </div>
      {rows.map((row) => (
        <div className={styles.opsRow} key={row.join("-")}>
          <span>{row[0]}</span>
          <span>{row[1]}</span>
          <span>{row[2]}</span>
        </div>
      ))}
    </div>
  );
}

function FieldManual() {
  const a = usePiece("field-manual", "a");
  const b = usePiece("field-manual", "b");
  const c = usePiece("field-manual", "c");
  const title = usePiece("field-manual", "title");
  const body = usePiece("field-manual", "body");
  const link = usePiece("field-manual", "link");
  return (
    <div className={styles.manual}>
      <nav>
        <div>{a}</div>
        <div className={styles.on}>{b}</div>
        <div>{c}</div>
      </nav>
      <article>
        <h3>{title}</h3>
        <p>{body}</p>
        <p>
          See <a href="#field-manual">{link}</a> before you tighten it.
        </p>
        <HingeFigure />
      </article>
    </div>
  );
}

function StartHere() {
  const title = usePiece("start-here", "title");
  const hint = usePiece("start-here", "hint");
  const button = usePiece("start-here", "button");
  return (
    <div className={styles.start}>
      <h3>{title}</h3>
      <p>{hint}</p>
      <button type="button">{button}</button>
    </div>
  );
}

function ProductAir() {
  const title = usePiece("product-air", "title");
  const line = usePiece("product-air", "line");
  return (
    <div className={styles.air}>
      <h3>{title}</h3>
      <p>{line}</p>
      <PhoneStill />
    </div>
  );
}

function BigBox() {
  const name = usePiece("big-box", "name");
  const price = usePiece("big-box", "price");
  const fact = usePiece("big-box", "fact");
  const button = usePiece("big-box", "button");
  return (
    <div className={styles.box}>
      <h3>{name}</h3>
      <p className={styles.price}>{price}</p>
      <p className={styles.fact}>{fact}</p>
      <LampStill />
      <button type="button">{button}</button>
    </div>
  );
}

function NightGrid() {
  const hello = usePiece("night-grid", "hello");
  const section = usePiece("night-grid", "section");
  const covers = [
    ["#1db954", usePiece("night-grid", "a")],
    ["#509bf5", usePiece("night-grid", "b")],
    ["#e91429", usePiece("night-grid", "c")],
    ["#f59b23", usePiece("night-grid", "d")],
  ] as const;
  return (
    <div className={styles.night}>
      <h3>{hello}</h3>
      <p className={styles.green}>{section}</p>
      <div className={styles.covers}>
        {covers.map(([, label], index) => (
          <div key={label}>
            <AlbumArt index={index} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrangeList() {
  const bar = usePiece("orange-list", "bar");
  const stories = [
    [usePiece("orange-list", "t1"), usePiece("orange-list", "m1")],
    [usePiece("orange-list", "t2"), usePiece("orange-list", "m2")],
    [usePiece("orange-list", "t3"), usePiece("orange-list", "m3")],
  ];
  return (
    <div className={styles.hn}>
      <div className={styles.hnBar}>{bar}</div>
      <ol>
        {stories.map(([title, meta]) => (
          <li key={title}>
            <a href="#orange-list">{title}</a>
            <small>{meta}</small>
          </li>
        ))}
      </ol>
    </div>
  );
}

function GroupedSettings() {
  const title = usePiece("grouped-settings", "title");
  const group = usePiece("grouped-settings", "group");
  const row1 = usePiece("grouped-settings", "row1");
  const val1 = usePiece("grouped-settings", "val1");
  const row2 = usePiece("grouped-settings", "row2");
  return (
    <div className={styles.settings}>
      <h3>{title}</h3>
      <p>{group}</p>
      <ul>
        <li>
          {row1} <span>{val1}</span>
        </li>
        <li>
          {row2} <span>›</span>
        </li>
      </ul>
    </div>
  );
}

function PartsTable() {
  const title = usePiece("parts-table", "title");
  const rows = [
    cells(usePiece("parts-table", "p1")),
    cells(usePiece("parts-table", "p2")),
    cells(usePiece("parts-table", "p3")),
  ];
  return (
    <div className={styles.parts}>
      <h3>{title}</h3>
      <table>
        <thead>
          <tr>
            <th>Part</th>
            <th>Size</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("-")}>
              <td>{row[0]}</td>
              <td>{row[1]}</td>
              <td>{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PlainListings() {
  const title = usePiece("plain-listings", "title");
  const items = [usePiece("plain-listings", "a"), usePiece("plain-listings", "b"), usePiece("plain-listings", "c"), usePiece("plain-listings", "d")].map(
    (value) => {
      const [name = "", place = ""] = value.split("|");
      return [name, place] as const;
    },
  );
  return (
    <div className={styles.listings}>
      <h3>{title}</h3>
      {items.map(([name, place], index) => (
        <a key={name} href="#plain-listings">
          <ListingThumb index={index} />
          <span>
            {name} <em>{place}</em>
          </span>
        </a>
      ))}
    </div>
  );
}

function OneField() {
  const word = usePiece("one-field", "word");
  const search = usePiece("one-field", "search");
  const lucky = usePiece("one-field", "lucky");
  return (
    <div className={styles.find}>
      <p className={styles.findWord} aria-hidden="true">
        {[...word].map((letter, index) => (
          <span key={`${letter}-${index}`} style={{ color: WORD_COLORS[index % WORD_COLORS.length] }}>
            {letter}
          </span>
        ))}
      </p>
      <input readOnly aria-label="Search" value="" />
      <div>
        <button type="button">{search}</button>
        <button type="button">{lucky}</button>
      </div>
    </div>
  );
}

function MessageLane() {
  const a = usePiece("message-lane", "a");
  const b = usePiece("message-lane", "b");
  const c = usePiece("message-lane", "c");
  return (
    <div className={styles.thread}>
      <p className={styles.them}>{a}</p>
      <p className={styles.mine}>{b}</p>
      <p className={styles.them}>{c}</p>
    </div>
  );
}

const previews: Record<string, () => JSX.Element> = {
  "swiss-poster": SwissPoster,
  "sunday-editorial": SundayEditorial,
  "concrete-brutal": ConcreteBrutal,
  "beige-workstation": BeigeWorkstation,
  "phosphor-desk": PhosphorDesk,
  "deco-ticket": DecoTicket,
  "ledger-form": LedgerForm,
  "column-newsprint": ColumnNewsprint,
  "split-campaign": SplitCampaign,
  "ops-tape": OpsTape,
  "field-manual": FieldManual,
  "start-here": StartHere,
  "product-air": ProductAir,
  "big-box": BigBox,
  "night-grid": NightGrid,
  "orange-list": OrangeList,
  "grouped-settings": GroupedSettings,
  "parts-table": PartsTable,
  "plain-listings": PlainListings,
  "one-field": OneField,
  "message-lane": MessageLane,
};

export function StylePreview({
  id,
  lines,
  preview,
}: {
  id: string;
  lines?: Record<string, string>;
  preview?: StylePreviewConfig;
}) {
  const config = preview ?? extraById[id]?.preview;
  if (config) {
    const defaults = Object.fromEntries(config.lines.map((line) => [line.key, line.text]));
    return <GeneratedView preview={config} lines={{ ...defaults, ...lines }} />;
  }
  const Preview = previews[id];
  if (!Preview) return null;
  return (
    <LinesContext.Provider value={lines ?? null}>
      <Preview />
    </LinesContext.Provider>
  );
}
