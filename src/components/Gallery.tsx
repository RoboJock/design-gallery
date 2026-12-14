"use client";

import { useEffect, useState } from "react";
import { styles, USES, type StyleEntry, type UseId } from "../data/styles";
import { matchesQuery } from "../lib/search";
import { linesFor, specFor } from "../lib/spec";
import { CopyButton } from "./CopyButton";
import { StylePreview } from "./previews";

type Filter = "all" | UseId;

const pageSize = 8;

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const visible = styles.filter((style) => {
    if (filter !== "all" && !style.uses.includes(filter)) return false;
    return matchesQuery(style, query);
  });
  const pageCount = Math.max(1, Math.ceil(visible.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const pageItems = visible.slice(safePage * pageSize, safePage * pageSize + pageSize);
  const open = styles.find((style) => style.id === openId) ?? null;

  function chooseFilter(next: Filter) {
    setFilter(next);
    setPage(0);
  }

  return (
    <main className="page">
      <header className="mast">
        <p className="kicker">Specimen index</p>
        <h1>Design gallery</h1>
        <p className="lede">
          {styles.length} front-end styles, drawn from sites and apps people already use.
          Click an example to open it. The page works from the files in this repo.
        </p>
      </header>

      <label className="search">
        Search
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(0);
          }}
          placeholder="Search names, categories, prompts, or words in an example"
          type="search"
        />
      </label>

      <div className="filters" role="toolbar" aria-label="Filter by use">
        <button
          type="button"
          className={filter === "all" ? "filter on" : "filter"}
          aria-pressed={filter === "all"}
          onClick={() => chooseFilter("all")}
        >
          All
        </button>
        {USES.map((use) => (
          <button
            key={use.id}
            type="button"
            className={filter === use.id ? "filter on" : "filter"}
            aria-pressed={filter === use.id}
            onClick={() => chooseFilter(use.id)}
          >
            {use.label}
          </button>
        ))}
        <p className="count">
          {visible.length} {visible.length === 1 ? "style" : "styles"}
        </p>
      </div>

      {visible.length === 0 ? <p className="empty">Nothing matches that.</p> : null}

      <div className="grid">
        {pageItems.map((style) => (
          <div
            key={style.id}
            className="tile"
            role="button"
            tabIndex={0}
            onClick={() => setOpenId(style.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setOpenId(style.id);
              }
            }}
          >
            <div className="thumb" inert>
              <StylePreview id={style.id} />
            </div>
            <p className="caption">{style.name}</p>
          </div>
        ))}
      </div>

      {pageCount > 1 ? (
        <nav className="pager" aria-label="Gallery pages">
          <button type="button" className="textBtn" disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>
            Previous
          </button>
          <p>
            {safePage + 1} of {pageCount}
          </p>
          <button
            type="button"
            className="textBtn"
            disabled={safePage >= pageCount - 1}
            onClick={() => setPage(safePage + 1)}
          >
            Next
          </button>
        </nav>
      ) : null}

      {open ? <StyleDialog style={open} onClose={() => setOpenId(null)} /> : null}
    </main>
  );
}

function StyleDialog({ style, onClose }: { style: StyleEntry; onClose: () => void }) {
  const spec = specFor(style);
  const [scale, setScale] = useState(1);
  const [ink, setInk] = useState(spec.ink);
  const [page, setPage] = useState(spec.page);
  const [lines, setLines] = useState(() => linesFor(style));

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  function resetPreview() {
    setScale(1);
    setInk(spec.ink);
    setPage(spec.page);
    setLines(linesFor(style));
  }

  return (
    <div className="scrim" onClick={onClose}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="style-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="dialogBar">
          <p className="uses">
            {style.uses
              .map((id) => USES.find((use) => use.id === id)?.label)
              .filter(Boolean)
              .join(" · ")}
          </p>
          <button type="button" className="textBtn" onClick={onClose}>
            Close
          </button>
        </div>
        <h2 id="style-title">{style.name}</h2>
        <div className="dialogStage">
          <div
            className="tuneFrame"
            style={{
              zoom: scale,
              ["--page" as string]: page,
              ["--ink" as string]: ink,
            }}
          >
            <StylePreview id={style.id} lines={lines} />
          </div>
        </div>

        <div className="tune">
          <div className="tuneHead">
            <h3 className="sectionLabel">Customize</h3>
            <button type="button" className="textBtn" onClick={resetPreview}>
              Reset
            </button>
          </div>
          <div className="tuneRow">
            <label>
              Size
              <input
                type="range"
                min={0.8}
                max={1.45}
                step={0.05}
                value={scale}
                onChange={(event) => setScale(Number(event.target.value))}
              />
            </label>
            <label>
              Text
              <input type="color" value={ink} aria-label="Text color" onChange={(event) => setInk(event.target.value)} />
            </label>
            <label>
              Page
              <input type="color" value={page} aria-label="Page color" onChange={(event) => setPage(event.target.value)} />
            </label>
          </div>
          {spec.fields.map((field) => (
            <label key={field.key} className="tuneField">
              {field.label}
              {field.text.includes("|") ? <span className="tuneHint">Use | between the pieces</span> : null}
              {field.rows ? (
                <textarea
                  rows={field.rows}
                  value={lines[field.key] ?? ""}
                  onChange={(event) => setLines((current) => ({ ...current, [field.key]: event.target.value }))}
                />
              ) : (
                <input
                  type="text"
                  value={lines[field.key] ?? ""}
                  onChange={(event) => setLines((current) => ({ ...current, [field.key]: event.target.value }))}
                />
              )}
            </label>
          ))}
        </div>

        <h3 className="sectionLabel">In the wild</h3>
        <ul className="refs">
          {style.references.map((reference) => (
            <li key={reference.name}>
              <a href={reference.url} target="_blank" rel="noreferrer">
                {reference.name}
              </a>
              <span>{reference.note}</span>
            </li>
          ))}
        </ul>

        <h3 className="sectionLabel">How it looks</h3>
        <dl className="traits">
          {style.traits.map((trait) => (
            <div key={trait.aspect}>
              <dt>{trait.aspect}</dt>
              <dd>{trait.text}</dd>
            </div>
          ))}
        </dl>
        <p className="avoid">
          <span>Avoid. </span>
          {style.avoid}
        </p>

        <h3 className="sectionLabel">Prompts</h3>
        <PromptFold label="Short prompt" text={style.shortPrompt} />
        <PromptFold label="Full brief" text={style.fullPrompt} />
      </div>
    </div>
  );
}

function PromptFold({ label, text }: { label: string; text: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="prompt">
      <div className="promptBar">
        <span>{label}</span>
        <button type="button" className="textBtn" onClick={() => setOpen((value) => !value)}>
          {open ? "Hide" : "Show more"}
        </button>
        <CopyButton text={text} label="Copy" />
      </div>
      {open ? <p className="promptBody">{text}</p> : null}
    </div>
  );
}
