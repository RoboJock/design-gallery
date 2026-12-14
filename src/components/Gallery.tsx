"use client";

import { useEffect, useState } from "react";
import { styles as repoStyles, type StyleEntry } from "../data/styles";
import { matchesQuery } from "../lib/search";
import { linesFor, specFor } from "../lib/spec";
import { wildShots } from "../lib/wildShots";
import { AuthProvider, useAuth } from "./AuthProvider";
import { Builder } from "./Builder";
import { CopyButton } from "./CopyButton";
import { PreviewStage } from "./PreviewStage";
import { StylePreview } from "./previews";
import { ThemeToggle } from "./ThemeToggle";

export function Gallery({ styleId }: { styleId?: string }) {
  return (
    <AuthProvider>
      <GalleryView styleId={styleId} />
    </AuthProvider>
  );
}

function GalleryView({ styleId }: { styleId?: string }) {
  const { published, publishedReady, favorites, user, setAuthOpen, toggleFavorite } = useAuth();
  const styles = [...repoStyles, ...published];
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [pathId, setPathId] = useState<string | null>(null);
  const [building, setBuilding] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const activeId = styleId ?? pathId;

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    const match = window.location.pathname.match(/^\/style\/([^/]+)\/?$/);
    setPathId(match ? decodeURIComponent(match[1]) : null);
  }, []);

  const visible = styles.filter((style) => {
    if (favoritesOnly && !favorites.has(style.id)) return false;
    return matchesQuery(style, query);
  });
  const open = styles.find((style) => style.id === activeId) ?? null;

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
    window.location.assign(`/style/${pick.id}`);
  }

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("gallery-theme", next);
  }

  if (activeId) {
    return (
      <main className="page">
        <div className="topbar">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <AccountControls />
        </div>
        {open ? (
          <StyleArticle style={open} saved={favorites.has(open.id)} onHeart={() => void onHeart(open.id)} />
        ) : publishedReady ? (
          <>
            <a className="textBtn styleBack" href="/">
              Design gallery
            </a>
            <p className="empty">Nothing matches that.</p>
          </>
        ) : null}
      </main>
    );
  }

  return (
    <main className="page">
      <div className="topbar">
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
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
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search names, categories, prompts, or words in an example"
          type="search"
        />
      </label>

      <div className="filters" role="toolbar" aria-label="Gallery actions">
        <button
          type="button"
          className={favoritesOnly ? "filter on" : "filter"}
          aria-pressed={favoritesOnly}
          onClick={() => setFavoritesOnly((value) => !value)}
        >
          Favorites
        </button>
        <button type="button" className="textBtn" onClick={surprise} disabled={!visible.length}>
          Random
        </button>
        <button type="button" className="textBtn" onClick={() => setBuilding(true)}>
          New design
        </button>
      </div>
      <p className="count">
        {visible.length} {visible.length === 1 ? "style" : "styles"}
      </p>

      {favoritesOnly && !user ? <p className="empty">Sign in to see saved designs.</p> : null}
      {visible.length === 0 && !(favoritesOnly && !user) ? <p className="empty">Nothing matches that.</p> : null}

      <div className="grid">
        {visible.map((style) => (
          <a key={style.id} className="tile" href={`/style/${style.id}`}>
            <div className="thumb" inert>
              <PreviewStage>
                <StylePreview id={style.id} preview={style.preview && style.ownerId ? style.preview : undefined} />
              </PreviewStage>
            </div>
            <div className="nameRow">
              <span className="namePair">
                <p className="caption">{style.name}</p>
                <button
                  type="button"
                  className={favorites.has(style.id) ? "heart on" : "heart"}
                  aria-pressed={favorites.has(style.id)}
                  aria-label={favorites.has(style.id) ? `Remove ${style.name} from favorites` : `Save ${style.name}`}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    void onHeart(style.id);
                  }}
                >
                  {favorites.has(style.id) ? "♥" : "♡"}
                </button>
              </span>
              <span className="seeStyle">See the style</span>
            </div>
          </a>
        ))}
      </div>

      {building ? <Builder theme={theme} onToggleTheme={toggleTheme} onClose={() => setBuilding(false)} /> : null}
    </main>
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

function StyleArticle({
  style,
  saved,
  onHeart,
}: {
  style: StyleEntry;
  saved: boolean;
  onHeart: () => void;
}) {
  const { user, removeDesign } = useAuth();
  const spec = specFor(style);
  const [scale, setScale] = useState(1);
  const [ink, setInk] = useState(spec.ink);
  const [page, setPage] = useState(spec.page);
  const [lines, setLines] = useState(() => linesFor(style));
  const [message, setMessage] = useState("");

  function resetPreview() {
    setScale(1);
    setInk(spec.ink);
    setPage(spec.page);
    setLines(linesFor(style));
  }

  return (
    <article className="styleSheet">
      <a className="textBtn styleBack" href="/">
        Design gallery
      </a>
      <div className="titleRow">
        <h1 id="style-title">{style.name}</h1>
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
        <div className="styleStage">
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
          {style.preview?.layout === "wire"
            ? null
            : spec.fields.map((field) => (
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
        <div className="styleFrame">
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
        <div className="styleNotes">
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

        {style.references.length ? (
          <>
            <h3 className="sectionLabel">In the wild</h3>
            <ul className="refs">
              {style.references.map((reference) => (
                <li key={reference.name}>
                  {wildShots[reference.url] ? (
                    <a className="refShot" href={reference.url} target="_blank" rel="noreferrer" aria-label={reference.name}>
                      <img src={wildShots[reference.url]} alt="" />
                    </a>
                  ) : null}
                  <div>
                    <a href={reference.url} target="_blank" rel="noreferrer">
                      {reference.name}
                    </a>
                    <span>{reference.note}</span>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {user && style.ownerId === user.uid ? (
          <button
            type="button"
            className="textBtn removeDesign"
            onClick={() => {
              void removeDesign(style.id)
                .then(() => {
                  window.location.assign("/");
                })
                .catch((error: unknown) => {
                  setMessage(error instanceof Error ? error.message : "Couldn't remove that.");
                });
            }}
          >
            Remove this design
          </button>
        ) : null}
        {message ? <p className="formNote">{message}</p> : null}
    </article>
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

