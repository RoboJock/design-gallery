"use client";

import { useEffect, useMemo, useState } from "react";
import { USES, type UseId } from "../data/styles";
import { FONTS, LAYOUT_IDS, LAYOUTS, type FontId, type LayoutId } from "../lib/layouts";
import { writePrompts } from "../lib/prompts";
import { sampleLines } from "../lib/sampleLines";
import { useAuth } from "./AuthProvider";
import { GeneratedView } from "./previews/GeneratedView";
import { PreviewStage } from "./PreviewStage";

export function Builder({ onClose }: { onClose: () => void }) {
  const { publish } = useAuth();
  const [name, setName] = useState("New specimen");
  const [uses, setUses] = useState<UseId[]>(["landing"]);
  const [layout, setLayout] = useState<LayoutId>("poster");
  const [page, setPage] = useState("#f4efe6");
  const [ink, setInk] = useState("#1c1612");
  const [accent, setAccent] = useState("#9c3418");
  const [font, setFont] = useState<FontId>("plex");
  const [radius, setRadius] = useState(0);
  const [shortPrompt, setShortPrompt] = useState("");
  const [fullPrompt, setFullPrompt] = useState("");
  const [promptsTouched, setPromptsTouched] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const written = useMemo(
    () => writePrompts({ name, uses, layout, page, ink, accent }),
    [accent, ink, layout, name, page, uses],
  );

  useEffect(() => {
    if (promptsTouched) return;
    setShortPrompt(written.shortPrompt);
    setFullPrompt(written.fullPrompt);
  }, [promptsTouched, written]);

  const preview = {
    layout,
    page,
    ink,
    accent,
    font,
    radius,
    lines: sampleLines(layout, name, "A short line in this arrangement."),
  };
  const lines = Object.fromEntries(preview.lines.map((line) => [line.key, line.text]));

  function toggleUse(id: UseId) {
    setUses((current) => {
      if (current.includes(id)) {
        const next = current.filter((use) => use !== id);
        return next.length ? next : current;
      }
      if (current.length >= 3) return current;
      return [...current, id];
    });
  }

  async function onPublish(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await publish({
        name,
        uses,
        layout,
        page,
        ink,
        accent,
        font,
        radius,
        shortPrompt,
        fullPrompt,
      });
      onClose();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Couldn't publish that.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="scrim" onClick={onClose}>
      <form
        className="dialog builder"
        onSubmit={onPublish}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="dialogBar">
          <p className="uses">New design</p>
          <button type="button" className="textBtn" onClick={onClose}>
            Close
          </button>
        </div>
        <h2>Make a layout</h2>
        <PreviewStage>
          <GeneratedView preview={preview} lines={lines} />
        </PreviewStage>

        <label className="tuneField">
          Name
          <input value={name} maxLength={60} onChange={(event) => setName(event.target.value)} required />
        </label>

        <fieldset className="tagSet">
          <legend>Tags</legend>
          {USES.map((use) => (
            <label key={use.id}>
              <input
                type="checkbox"
                checked={uses.includes(use.id)}
                onChange={() => toggleUse(use.id)}
              />
              {use.label}
            </label>
          ))}
        </fieldset>

        <label className="tuneField">
          Layout
          <select value={layout} onChange={(event) => setLayout(event.target.value as LayoutId)}>
            {LAYOUT_IDS.map((id) => (
              <option key={id} value={id}>
                {LAYOUTS[id].label}
              </option>
            ))}
          </select>
        </label>

        <div className="tuneRow">
          <label>
            Page
            <input type="color" value={page} aria-label="Page color" onChange={(event) => setPage(event.target.value)} />
          </label>
          <label>
            Text
            <input type="color" value={ink} aria-label="Text color" onChange={(event) => setInk(event.target.value)} />
          </label>
          <label>
            Accent
            <input type="color" value={accent} aria-label="Accent color" onChange={(event) => setAccent(event.target.value)} />
          </label>
          <label>
            Font
            <select value={font} aria-label="Font" onChange={(event) => setFont(event.target.value as FontId)}>
              {FONTS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Corners
            <input
              type="range"
              min={0}
              max={24}
              step={1}
              value={radius}
              aria-label="Corner radius"
              onChange={(event) => setRadius(Number(event.target.value))}
            />
          </label>
        </div>

        <label className="tuneField">
          Short prompt
          <textarea
            rows={3}
            value={shortPrompt}
            onChange={(event) => {
              setPromptsTouched(true);
              setShortPrompt(event.target.value);
            }}
          />
        </label>
        <label className="tuneField">
          Full brief
          <textarea
            rows={6}
            value={fullPrompt}
            onChange={(event) => {
              setPromptsTouched(true);
              setFullPrompt(event.target.value);
            }}
          />
        </label>
        <div className="promptBar">
          <button
            type="button"
            className="textBtn"
            onClick={() => {
              setPromptsTouched(false);
              setShortPrompt(written.shortPrompt);
              setFullPrompt(written.fullPrompt);
            }}
          >
            Write again
          </button>
          <button type="submit" className="copy" disabled={busy || !name.trim()}>
            {busy ? "Publishing…" : "Publish"}
          </button>
        </div>
        {message ? <p className="formNote">{message}</p> : null}
      </form>
    </div>
  );
}
