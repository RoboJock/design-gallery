"use client";

import { useEffect, useState } from "react";
import { styles as repoStyles, USES, type StyleEntry, type UseId } from "../data/styles";
import { matchesQuery } from "../lib/search";
import { linesFor, specFor } from "../lib/spec";
import { AuthProvider, useAuth } from "./AuthProvider";
import { Builder } from "./Builder";
import { CopyButton } from "./CopyButton";
import { PreviewStage } from "./PreviewStage";
import { StylePreview } from "./previews";

type Filter = "all" | "favorites" | UseId;

export function Gallery() {
  return (
    <AuthProvider>
      <GalleryView />
    </AuthProvider>
  );
}

function GalleryView() {
  const { published, favorites, user, setAuthOpen, toggleFavorite } = useAuth();
  const styles = [...repoStyles, ...published];
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [rows, setRows] = useState(2);
  const [pageDraft, setPageDraft] = useState("1");
  const [openId, setOpenId] = useState<string | null>(null);
  const [building, setBuilding] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const saved = Number(localStorage.getItem("gallery-rows"));
    if (saved >= 2 && saved <= 10) setRows(saved);
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const visible = styles.filter((style) => {
    if (filter === "favorites" && !favorites.has(style.id)) return false;
    if (filter !== "all" && filter !== "favorites" && !style.uses.includes(filter)) return false;
    return matchesQuery(style, query);
  });
  const pageSize = rows * 4;
  const pageCount = Math.max(1, Math.ceil(visible.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const pageItems = visible.slice(safePage * pageSize, safePage * pageSize + pageSize);
  const open = styles.find((style) => style.id === openId) ?? null;

  useEffect(() => {
    setPageDraft(String(safePage + 1));
  }, [safePage]);

  function chooseFilter(next: Filter) {
    setFilter(next);
    setPage(0);
  }

  function chooseRows(next: number) {
    setRows(next);
    setPage(0);
    localStorage.setItem("gallery-rows", String(next));
  }

  function commitPage() {
    const next = Number(pageDraft);
    if (!Number.isFinite(next)) return;
    setPage(Math.min(pageCount, Math.max(1, Math.floor(next))) - 1);
  }

  async function onHeart(styleId: string) {
    if (!user) {
      setAuthOpen(true);
      return;
    }
    await toggleFavorite(styleId);
  }

  function surprise() {
    if (!visible.length) return;
    const pick = visible[Math.floor(Math.random() * visible.length)];
    setOpenId(pick.id);
  }

  return (
    <main className="page">
      <div className="topbar">
        <ThemeToggle
          theme={theme}
          onToggle={() => {
            const next = theme === "dark" ? "light" : "dark";
            setTheme(next);
            document.documentElement.dataset.theme = next;
            localStorage.setItem("gallery-theme", next);
          }}
        />
        <AccountControls />
      </div>

      <header className="mast">
        <p className="kicker">Specimen index</p>
        <h1>Design gallery</h1>
        <p className="lede">
          {styles.length} front-end styles, drawn from sites and apps people already use. Click an example to open it.
          Saved designs stay with your account.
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
        <button
          type="button"
          className={filter === "favorites" ? "filter on" : "filter"}
          aria-pressed={filter === "favorites"}
          onClick={() => chooseFilter("favorites")}
        >
          Favorites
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
        <button type="button" className="textBtn" onClick={surprise} disabled={!visible.length}>
          Random
        </button>
        <button
          type="button"
          className="textBtn"
          onClick={() => {
            if (!user) setAuthOpen(true);
            else setBuilding(true);
          }}
        >
          New design
        </button>
      </div>
      <p className="count">
        {visible.length} {visible.length === 1 ? "style" : "styles"}
      </p>

      {filter === "favorites" && !user ? <p className="empty">Sign in to see saved designs.</p> : null}
      {visible.length === 0 && !(filter === "favorites" && !user) ? <p className="empty">Nothing matches that.</p> : null}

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
              <PreviewStage>
                <StylePreview id={style.id} preview={style.preview && style.ownerId ? style.preview : undefined} />
              </PreviewStage>
            </div>
            <div className="nameRow">
              <p className="caption">{style.name}</p>
              <button
                type="button"
                className={favorites.has(style.id) ? "heart on" : "heart"}
                aria-pressed={favorites.has(style.id)}
                aria-label={favorites.has(style.id) ? `Remove ${style.name} from favorites` : `Save ${style.name}`}
                onClick={(event) => {
                  event.stopPropagation();
                  void onHeart(style.id);
                }}
              >
                {favorites.has(style.id) ? "♥" : "♡"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <nav className="pager" aria-label="Gallery pages">
        <button type="button" className="textBtn" disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>
          Previous
        </button>
        <label className="pageField">
          Page
          <input
            type="number"
            min={1}
            max={pageCount}
            value={pageDraft}
            aria-label="Page number"
            onChange={(event) => setPageDraft(event.target.value)}
            onBlur={commitPage}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                commitPage();
              }
            }}
          />
          of {pageCount}
        </label>
        <label className="pageField">
          Rows
          <select
            value={rows}
            aria-label="Rows per page"
            onChange={(event) => chooseRows(Number(event.target.value))}
          >
            {Array.from({ length: 9 }, (_, index) => index + 2).map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="textBtn"
          disabled={safePage >= pageCount - 1}
          onClick={() => setPage(safePage + 1)}
        >
          Next
        </button>
      </nav>

      {open ? (
        <StyleDialog
          style={open}
          saved={favorites.has(open.id)}
          onHeart={() => void onHeart(open.id)}
          onClose={() => setOpenId(null)}
        />
      ) : null}
      {building ? <Builder onClose={() => setBuilding(false)} /> : null}
    </main>
  );
}

function ThemeToggle({ theme, onToggle }: { theme: "light" | "dark"; onToggle: () => void }) {
  return (
    <button
      type="button"
      className="themeToggle"
      aria-pressed={theme === "dark"}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      onClick={onToggle}
    >
      {theme === "dark" ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}

function AccountControls() {
  const { user, configured, authOpen, setAuthOpen, signIn, register, signOut } = useAuth();
  const [mode, setMode] = useState<"signin" | "create">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      if (mode === "create") await register(email, password);
      else await signIn(email, password);
      setPassword("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Couldn't sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="account">
      {user ? (
        <>
          <span className="who">{user.email}</span>
          <button type="button" className="textBtn" onClick={() => void signOut()}>
            Sign out
          </button>
        </>
      ) : (
        <button type="button" className="textBtn" onClick={() => setAuthOpen(!authOpen)}>
          Sign in
        </button>
      )}
      {authOpen && !user ? (
        <form className="authForm" onSubmit={submit}>
          {!configured ? <p className="formNote">Firebase isn't set up yet.</p> : null}
          <div className="authModes">
            <button type="button" className={mode === "create" ? "filter on" : "filter"} onClick={() => setMode("create")}>
              Create account
            </button>
            <button type="button" className={mode === "signin" ? "filter on" : "filter"} onClick={() => setMode("signin")}>
              Sign in
            </button>
          </div>
          <label>
            Email
            <input type="email" value={email} autoComplete="email" onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              autoComplete={mode === "create" ? "new-password" : "current-password"}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button type="submit" className="copy" disabled={busy || !configured}>
            {busy ? "Working…" : mode === "create" ? "Create account" : "Sign in"}
          </button>
          {message ? <p className="formNote">{message}</p> : null}
        </form>
      ) : null}
    </div>
  );
}

function StyleDialog({
  style,
  saved,
  onHeart,
  onClose,
}: {
  style: StyleEntry;
  saved: boolean;
  onHeart: () => void;
  onClose: () => void;
}) {
  const { user, removeDesign } = useAuth();
  const spec = specFor(style);
  const [scale, setScale] = useState(1);
  const [ink, setInk] = useState(spec.ink);
  const [page, setPage] = useState(spec.page);
  const [lines, setLines] = useState(() => linesFor(style));
  const [message, setMessage] = useState("");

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
        <div className="titleRow">
          <h2 id="style-title">{style.name}</h2>
          <button
            type="button"
            className={saved ? "heart on" : "heart"}
            aria-pressed={saved}
            aria-label={saved ? "Remove from favorites" : "Save this design"}
            onClick={onHeart}
          >
            {saved ? "♥" : "♡"}
          </button>
        </div>
        <div className="dialogStage">
          <div
            className="tuneFrame"
            style={{
              zoom: scale,
              ["--page" as string]: page,
              ["--ink" as string]: ink,
            }}
          >
            <PreviewStage>
              <StylePreview id={style.id} lines={lines} preview={style.ownerId ? style.preview : undefined} />
            </PreviewStage>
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

        {style.references.length ? (
          <>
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
          </>
        ) : null}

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

        {user && style.ownerId === user.uid ? (
          <button
            type="button"
            className="textBtn removeDesign"
            onClick={() => {
              void removeDesign(style.id)
                .then(onClose)
                .catch((error: unknown) => {
                  setMessage(error instanceof Error ? error.message : "Couldn't remove that.");
                });
            }}
          >
            Remove this design
          </button>
        ) : null}
        {message ? <p className="formNote">{message}</p> : null}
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

function SunIcon() {
  return (
    <svg className="themeIcon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6" />
      </g>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="themeIcon" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M14.5 3.2a8.2 8.2 0 1 0 6.3 13.2A7.2 7.2 0 0 1 14.5 3.2z" />
    </svg>
  );
}
