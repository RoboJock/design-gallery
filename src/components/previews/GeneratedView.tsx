import type { CSSProperties } from "react";
import type { StylePreviewConfig } from "../../data/styles";
import { boxTitle, linesToBoxes, type BoxKind } from "../../lib/blocks";
import { fontFamily } from "../../lib/layouts";
import { AlbumArt, HarborPhoto, LampStill, ListingThumb, OutdoorClip, PhoneStill, StreetPhoto } from "./scenes";
import styles from "./generated.module.css";

function Break({ text }: { text: string }) {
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
  return value.split("|");
}

export function GeneratedView({
  preview,
  lines,
}: {
  preview: StylePreviewConfig;
  lines: Record<string, string>;
}) {
  const L = (key: string) => lines[key] ?? "";
  const family = fontFamily(preview.font);
  const paint = {
    background: preview.page,
    color: preview.ink,
    "--accent": preview.accent,
    ...(family ? { "--specimen-font": family } : {}),
    ...(preview.radius ? { borderRadius: `${preview.radius}px` } : {}),
  } as CSSProperties;

  switch (preview.layout) {
    case "poster":
      return (
        <div className={`${styles.root} ${styles.poster}`} style={paint}>
          <p className={styles.kicker}>{L("kicker")}</p>
          <h3>
            <Break text={L("title")} />
          </h3>
          <i className={styles.bar} />
          <p>{L("body")}</p>
        </div>
      );
    case "split": {
      const title = L("title").toLowerCase();
      const media = title.includes("phone") ? (
        <div className={styles.productWell}>
          <PhoneStill />
        </div>
      ) : title.includes("size") ? (
        <div className={styles.productWell}>
          <LampStill />
        </div>
      ) : title.includes("sunday") ? (
        <div className={styles.splitPhoto}>
          <HarborPhoto />
        </div>
      ) : (
        <OutdoorClip fill />
      );
      return (
        <div className={`${styles.root} ${styles.split}`} style={paint}>
          <div className={styles.splitColor}>{media}</div>
          <div className={styles.splitType}>
            <h3>
              <Break text={L("title")} />
            </h3>
            <button type="button">{L("button")}</button>
          </div>
        </div>
      );
    }
    case "center":
    case "profile":
      return (
        <div className={`${styles.root} ${preview.layout === "profile" ? styles.profile : styles.center}`} style={paint}>
          <h3>{L("title") || L("name")}</h3>
          {L("handle") ? <p className={styles.handle}>{L("handle")}</p> : null}
          <p>{L("line")}</p>
        </div>
      );
    case "ticket":
      return (
        <div className={`${styles.root} ${styles.ticket}`} style={paint}>
          <div className={styles.frame}>
            <p>{L("place")}</p>
            <h3>
              <Break text={L("when")} />
            </h3>
            <p>{L("admit")}</p>
          </div>
        </div>
      );
    case "form":
      return (
        <div className={`${styles.root} ${styles.form}`} style={paint}>
          <h3>{L("title")}</h3>
          <p>{L("hint")}</p>
          <button type="button">{L("button")}</button>
        </div>
      );
    case "stack":
      return (
        <div className={`${styles.root} ${styles.stack}`} style={paint}>
          <p className={styles.kicker}>{L("kicker")}</p>
          <h3>{L("title")}</h3>
          <p>{L("a")}</p>
          <p>{L("b")}</p>
          <p>{L("c")}</p>
        </div>
      );
    case "rows":
      return (
        <div className={`${styles.root} ${styles.rows}`} style={paint}>
          <div className={`${styles.row} ${styles.head}`}>
            <span>{L("h1")}</span>
            <span>{L("h2")}</span>
            <span>{L("h3")}</span>
          </div>
          {["r1", "r2", "r3", "r4", "r5"].map((key) => {
            const [a, b, c] = cells(L(key));
            return (
              <div className={styles.row} key={key}>
                <span>{a}</span>
                <span>{b}</span>
                <span>{c}</span>
              </div>
            );
          })}
        </div>
      );
    case "window":
      return (
        <div className={`${styles.root} ${styles.window}`} style={paint}>
          <div className={styles.win}>
            <b>
              <span>{L("title")}</span>
              <span>✕</span>
            </b>
            <label>
              Name
              <input readOnly value={L("name")} />
            </label>
            <label>
              Note
              <input readOnly value={L("desk")} />
            </label>
            <div className={styles.row}>{L("status")}</div>
          </div>
        </div>
      );
    case "log":
      return (
        <div className={`${styles.root} ${styles.log}`} style={paint}>
          <p>{L("a")}</p>
          <p>{L("b")}</p>
          <p>{L("c")}</p>
          <p>{L("d")}</p>
          <p>{L("e")}</p>
        </div>
      );
    case "board":
      return (
        <div className={`${styles.root} ${styles.board}`} style={paint}>
          <h3>{L("title")}</h3>
          <div className={styles.boardCols}>
            {["c1", "c2", "c3"].map((key) => (
              <div key={key}>
                {cells(L(key)).map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      );
    case "stats":
      return (
        <div className={`${styles.root} ${styles.stats}`} style={paint}>
          <h3>{L("title")}</h3>
          <div className={styles.statRow}>
            {["a", "b", "c"].map((key) => {
              const [label, value] = cells(L(key));
              return (
                <div key={key}>
                  <strong>{value}</strong>
                  {label}
                </div>
              );
            })}
          </div>
        </div>
      );
    case "table":
      return (
        <div className={`${styles.root} ${styles.table}`} style={paint}>
          <h3>{L("title")}</h3>
          {["p1", "p2", "p3"].map((key) => {
            const [a, b, c] = cells(L(key));
            return (
              <div className={styles.row} key={key}>
                <span>{a}</span>
                <span>{b}</span>
                <span>{c}</span>
              </div>
            );
          })}
        </div>
      );
    case "manual":
      return (
        <div className={`${styles.root} ${styles.manual}`} style={paint}>
          <nav>
            <div>{L("a")}</div>
            <div>{L("b")}</div>
            <div>{L("c")}</div>
          </nav>
          <article>
            <h3>{L("title")}</h3>
            <p>{L("body")}</p>
          </article>
        </div>
      );
    case "columns":
      return (
        <div className={`${styles.root} ${styles.columns}`} style={paint}>
          <h3>{L("title")}</h3>
          <StreetPhoto />
          <div className={styles.cols}>
            <p>{L("col1")}</p>
            <p>{L("col2")}</p>
            <p>{L("col3")}</p>
          </div>
        </div>
      );
    case "list":
      return (
        <div className={`${styles.root} ${styles.list}`} style={paint}>
          <h3>{L("title")}</h3>
          {["a", "b", "c", "d"].map((key, index) => (
            <a key={key} href={`#${key}`}>
              <ListingThumb index={index} />
              <span>{L(key)}</span>
            </a>
          ))}
        </div>
      );
    case "shop":
      return (
        <div className={`${styles.root} ${styles.shop}`} style={paint}>
          <h3>{L("name")}</h3>
          <p className={styles.price}>{L("price")}</p>
          <p>{L("fact")}</p>
          <LampStill />
          <button type="button">{L("button")}</button>
        </div>
      );
    case "receipt":
      return (
        <div className={`${styles.root} ${styles.receipt}`} style={paint}>
          <h3>{L("title")}</h3>
          {["a", "b", "c", "total"].map((key) => {
            const [label, amount] = cells(L(key));
            return (
              <div key={key}>
                <span>{label}</span>
                <span>{amount}</span>
              </div>
            );
          })}
        </div>
      );
    case "quote":
      return (
        <div className={`${styles.root} ${styles.quote}`} style={paint}>
          <blockquote>{L("quote")}</blockquote>
          <p>{L("by")}</p>
        </div>
      );
    case "essay":
      return (
        <div className={`${styles.root} ${styles.essay}`} style={paint}>
          <p className={styles.kicker}>{L("kicker")}</p>
          <h3>{L("title")}</h3>
          <HarborPhoto />
          <p>{L("deck")}</p>
        </div>
      );
    case "letter":
      return (
        <div className={`${styles.root} ${styles.letter}`} style={paint}>
          <p>{L("who")}</p>
          <h3>{L("title")}</h3>
          <p>{L("body")}</p>
        </div>
      );
    case "chat":
      return (
        <div className={`${styles.root} ${styles.chat}`} style={paint}>
          <p className={styles.them}>{L("a")}</p>
          <p className={styles.mine}>{L("b")}</p>
          <p className={styles.them}>{L("c")}</p>
        </div>
      );
    case "feed":
      return (
        <div className={`${styles.root} ${styles.feed}`} style={paint}>
          <h3>{L("name")}</h3>
          <OutdoorClip />
          <p>{L("body")}</p>
          <p className={styles.meta}>{L("meta")}</p>
        </div>
      );
    case "covers":
      return (
        <div className={`${styles.root} ${styles.covers}`} style={paint}>
          <h3>{L("hello")}</h3>
          <p className={styles.kicker}>{L("section")}</p>
          <div className={styles.coverRow}>
            {["a", "b", "c", "d"].map((key, index) => (
              <div key={key}>
                <AlbumArt index={index} />
                <span>{L(key)}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case "groups":
      return (
        <div className={`${styles.root} ${styles.groups}`} style={paint}>
          <h3>{L("title")}</h3>
          <p className={styles.kicker}>{L("group")}</p>
          <ul>
            <li className={styles.group}>
              <span>{L("row1")}</span>
              <span>{L("val1")}</span>
            </li>
            <li className={styles.group}>
              <span>{L("row2")}</span>
              <span>{L("val2")}</span>
            </li>
          </ul>
        </div>
      );
    case "search":
      return (
        <div className={`${styles.root} ${styles.search}`} style={paint}>
          <h3 className={styles.word}>{L("word")}</h3>
          <input readOnly aria-label={L("hint")} value="" />
          <div>
            <button type="button">{L("search")}</button>
            <button type="button">{L("lucky")}</button>
          </div>
        </div>
      );
    case "wire":
      return (
        <div className={`${styles.root} ${styles.wire}`} style={paint}>
          <WireBlocks lines={lines} page={preview.page} />
        </div>
      );
    case "ledger":
      return (
        <div className={`${styles.root} ${styles.ledger}`} style={paint}>
          <div>
            <span>{L("form")}</span>
            <span>{L("no")}</span>
          </div>
          <div>
            <span>{L("l1")}</span>
            <span>{L("v1")}</span>
          </div>
          <div>
            <span>{L("l2")}</span>
            <span>{L("v2")}</span>
          </div>
        </div>
      );
    default:
      return (
        <div className={styles.root} style={paint}>
          <h3>{L("title") || L("name")}</h3>
          <p>{L("body") || L("line") || L("hint")}</p>
        </div>
      );
  }
}

const BLOCK_CLASS: Record<BoxKind, string> = {
  header: styles.wireHeader,
  hero: styles.wireHero,
  cards: styles.wireCards,
  text: styles.wireText,
  button: styles.wireButton,
};

function WireBlocks({ lines, page }: { lines: Record<string, string>; page: string }) {
  const boxes = linesToBoxes(lines);
  if (!boxes.length) return <p className={styles.wireEmpty}>Add a box</p>;
  return (
    <>
      {boxes.map((box) => (
        <div
          key={box.id}
          className={`${styles.block} ${BLOCK_CLASS[box.kind]}`}
          style={{
            left: `${box.x}%`,
            top: `${box.y}%`,
            width: `${box.w}%`,
            height: `${box.h}%`,
            ...(box.kind === "button" ? { background: "var(--accent)", color: page, borderColor: "var(--accent)" } : {}),
          }}
        >
          {box.kind === "cards" ? (
            <>
              <i />
              <i />
              <i />
            </>
          ) : null}
          <span>{boxTitle(box)}</span>
        </div>
      ))}
    </>
  );
}
