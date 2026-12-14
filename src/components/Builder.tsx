"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { USES, type UseId } from "../data/styles";
import { BOX_KINDS, BOXES, boxTitle, boxesInReadingOrder, boxesToLines, writeBlockPrompt, type BoxKind, type WireBox } from "../lib/blocks";
import { useAuth } from "./AuthProvider";
import { CopyButton } from "./CopyButton";
import { ThemeToggle } from "./ThemeToggle";

const START: WireBox[] = [
  { id: "1", kind: "header", name: "Header", x: 4, y: 4, w: 92, h: 12 },
  { id: "2", kind: "hero", name: "Hero", x: 4, y: 20, w: 92, h: 40 },
  { id: "3", kind: "cards", name: "Cards", x: 4, y: 66, w: 92, h: 28 },
];

const ADDED: Record<BoxKind, { w: number; h: number }> = {
  header: { w: 92, h: 12 },
  hero: { w: 64, h: 30 },
  cards: { w: 70, h: 24 },
  text: { w: 48, h: 16 },
  button: { w: 26, h: 10 },
};

const SNAP = 1.8;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function axisTargets(boxes: WireBox[], edge: "x" | "y", size: "w" | "h") {
  const targets = [0, 4, 50, 96, 100];
  for (const box of boxes) {
    targets.push(box[edge], box[edge] + box[size], box[edge] + box[size] / 2);
  }
  return targets;
}

function snapMove(pos: number, size: number, targets: number[], min: number, max: number) {
  const edges = [pos, pos + size, pos + size / 2];
  let best = pos;
  let guide: number | null = null;
  let gap = SNAP;
  for (const edge of edges) {
    for (const target of targets) {
      const distance = Math.abs(edge - target);
      if (distance < gap) {
        gap = distance;
        best = pos + (target - edge);
        guide = target;
      }
    }
  }
  const next = clamp(best, min, max);
  return { pos: next, guide: Math.abs(next - best) < 0.05 ? guide : null };
}

function snapEdge(value: number, targets: number[]) {
  let best = value;
  let guide: number | null = null;
  let gap = SNAP;
  for (const target of targets) {
    const distance = Math.abs(value - target);
    if (distance < gap) {
      gap = distance;
      best = target;
      guide = target;
    }
  }
  return { value: best, guide };
}

function freshStart() {
  return START.map((box) => ({ ...box }));
}

export function Builder({
  onClose,
  theme,
  onToggleTheme,
}: {
  onClose: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}) {
  const { publish } = useAuth();
  const nextId = useRef(4);
  const sheetRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    id: string;
    mode: "move" | "resize";
    x: number;
    y: number;
    box: WireBox;
    width: number;
    height: number;
    before: WireBox[];
  } | null>(null);
  const [active, setActive] = useState("1");
  const [name, setName] = useState("New specimen");
  const [uses, setUses] = useState<UseId[]>(["landing"]);
  const [page, setPage] = useState("#f4efe6");
  const [ink, setInk] = useState("#1c1612");
  const [accent, setAccent] = useState("#9c3418");
  const [brief, setBrief] = useState("");
  const [boxes, setBoxes] = useState<WireBox[]>(freshStart);
  const [guides, setGuides] = useState<{ x: number | null; y: number | null }>({ x: null, y: null });
  const [canUndo, setCanUndo] = useState(false);
  const history = useRef<WireBox[][]>([]);
  const boxesRef = useRef(boxes);
  const activeRef = useRef(active);
  const naming = useRef<string | null>(null);
  boxesRef.current = boxes;
  activeRef.current = active;
  const [shortPrompt, setShortPrompt] = useState("");
  const [fullPrompt, setFullPrompt] = useState("");
  const [promptsTouched, setPromptsTouched] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const written = useMemo(
    () => writeBlockPrompt({ name, uses, page, ink, accent, brief, boxes }),
    [accent, boxes, brief, ink, name, page, uses],
  );

  useEffect(() => {
    if (promptsTouched) return;
    setShortPrompt(written.shortPrompt);
    setFullPrompt(written.fullPrompt);
  }, [promptsTouched, written]);

  function remember() {
    history.current.push(boxesRef.current.map((box) => ({ ...box })));
    if (history.current.length > 40) history.current.shift();
    setCanUndo(true);
  }

  function undo() {
    const previous = history.current.pop();
    setCanUndo(history.current.length > 0);
    if (!previous) return;
    boxesRef.current = previous;
    setBoxes(previous);
    setActive((current) => (previous.some((box) => box.id === current) ? current : previous[0]?.id ?? ""));
    setGuides({ x: null, y: null });
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = !!target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z" && !event.shiftKey && !typing) {
        event.preventDefault();
        undo();
        return;
      }
      if (typing) return;
      const step = event.shiftKey ? 4 : 1;
      const move = {
        ArrowLeft: [-step, 0],
        ArrowRight: [step, 0],
        ArrowUp: [0, -step],
        ArrowDown: [0, step],
      } as const;
      const delta = move[event.key as keyof typeof move];
      const id = activeRef.current;
      if (!delta || !id) return;
      event.preventDefault();
      remember();
      const next = boxesRef.current.map((box) => {
        if (box.id !== id) return box;
        return {
          ...box,
          x: clamp(box.x + delta[0], 0, 100 - box.w),
          y: clamp(box.y + delta[1], 0, 100 - box.h),
        };
      });
      boxesRef.current = next;
      setBoxes(next);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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

  function addBox(kind: BoxKind) {
    if (boxesRef.current.length >= 8) return;
    remember();
    const id = String(nextId.current);
    nextId.current += 1;
    const size = ADDED[kind];
    const count = boxesRef.current.length;
    const x = clamp(8 + (count % 3) * 6, 0, 100 - size.w);
    const y = clamp(8 + count * 7, 0, 100 - size.h);
    const next = [...boxesRef.current, { id, kind, name: BOXES[kind].label, x, y, ...size }];
    boxesRef.current = next;
    setActive(id);
    setBoxes(next);
  }

  function duplicateBox() {
    if (boxesRef.current.length >= 8) return;
    const source = boxesRef.current.find((box) => box.id === activeRef.current);
    if (!source) return;
    remember();
    const id = String(nextId.current);
    nextId.current += 1;
    const copy = {
      ...source,
      id,
      x: clamp(source.x + 3, 0, 100 - source.w),
      y: clamp(source.y + 3, 0, 100 - source.h),
    };
    const next = [...boxesRef.current, copy];
    boxesRef.current = next;
    setActive(id);
    setBoxes(next);
  }

  function removeBox(id: string) {
    remember();
    const next = boxesRef.current.filter((box) => box.id !== id);
    boxesRef.current = next;
    setBoxes(next);
    setActive((current) => (current === id ? "" : current));
  }

  function renameBox(id: string, value: string) {
    if (naming.current !== id) {
      remember();
      naming.current = id;
    }
    const next = boxesRef.current.map((box) => (box.id === id ? { ...box, name: value.slice(0, 32) } : box));
    boxesRef.current = next;
    setBoxes(next);
  }

  function resetTemplate() {
    remember();
    nextId.current = 4;
    const next = freshStart();
    boxesRef.current = next;
    setBoxes(next);
    setActive("1");
    setGuides({ x: null, y: null });
  }

  function alignBox(edge: "left" | "center" | "right" | "top" | "middle" | "bottom") {
    if (!activeRef.current) return;
    remember();
    const next = boxesRef.current.map((box) => {
      if (box.id !== activeRef.current) return box;
      if (edge === "left") return { ...box, x: 4 };
      if (edge === "right") return { ...box, x: clamp(96 - box.w, 0, 100 - box.w) };
      if (edge === "center") return { ...box, x: (100 - box.w) / 2 };
      if (edge === "top") return { ...box, y: 4 };
      if (edge === "bottom") return { ...box, y: clamp(96 - box.h, 0, 100 - box.h) };
      return { ...box, y: (100 - box.h) / 2 };
    });
    boxesRef.current = next;
    setBoxes(next);
  }

  function beginDrag(event: React.PointerEvent, id: string, mode: "move" | "resize") {
    event.preventDefault();
    event.stopPropagation();
    const sheet = sheetRef.current?.getBoundingClientRect();
    const box = boxes.find((item) => item.id === id);
    if (!sheet || !box || sheet.width < 1 || sheet.height < 1) return;
    dragRef.current = {
      id,
      mode,
      x: event.clientX,
      y: event.clientY,
      box: { ...box },
      width: sheet.width,
      height: sheet.height,
      before: boxesRef.current.map((item) => ({ ...item })),
    };
    setActive(id);
    setBoxes((current) => {
      const index = current.findIndex((item) => item.id === id);
      if (index < 0 || index === current.length - 1) return current;
      const copy = current.slice();
      const [item] = copy.splice(index, 1);
      copy.push(item);
      return copy;
    });
    sheetRef.current?.setPointerCapture(event.pointerId);
  }

  function onDrag(event: React.PointerEvent) {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = ((event.clientX - drag.x) / drag.width) * 100;
    const dy = ((event.clientY - drag.y) / drag.height) * 100;
    setBoxes((current) => {
      const others = current.filter((box) => box.id !== drag.id);
      let guideX: number | null = null;
      let guideY: number | null = null;
      const next = current.map((box) => {
        if (box.id !== drag.id) return box;
        if (drag.mode === "move") {
          const x = snapMove(drag.box.x + dx, drag.box.w, axisTargets(others, "x", "w"), 0, 100 - drag.box.w);
          const y = snapMove(drag.box.y + dy, drag.box.h, axisTargets(others, "y", "h"), 0, 100 - drag.box.h);
          guideX = x.guide;
          guideY = y.guide;
          return { ...box, x: x.pos, y: y.pos };
        }
        const right = snapEdge(drag.box.x + drag.box.w + dx, axisTargets(others, "x", "w"));
        const bottom = snapEdge(drag.box.y + drag.box.h + dy, axisTargets(others, "y", "h"));
        guideX = right.guide;
        guideY = bottom.guide;
        return {
          ...box,
          w: clamp(right.value - drag.box.x, 10, 100 - drag.box.x),
          h: clamp(bottom.value - drag.box.y, 8, 100 - drag.box.y),
        };
      });
      boxesRef.current = next;
      setGuides({ x: guideX, y: guideY });
      return next;
    });
  }

  function endDrag() {
    const drag = dragRef.current;
    dragRef.current = null;
    setGuides({ x: null, y: null });
    if (!drag?.before) return;
    const now = boxesRef.current.find((box) => box.id === drag.id);
    const before = drag.before.find((box) => box.id === drag.id);
    if (!now || !before) return;
    const moved = now.x !== before.x || now.y !== before.y || now.w !== before.w || now.h !== before.h;
    if (!moved) return;
    history.current.push(drag.before);
    if (history.current.length > 40) history.current.shift();
    setCanUndo(true);
  }

  async function onPublish(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await publish({
        name,
        uses,
        layout: "wire",
        page,
        ink,
        accent,
        font: "plex",
        radius: 0,
        lines: boxesToLines(boxes),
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
    <div className="make">
      <form onSubmit={onPublish}>
        <div className="makeHead">
          <div>
            <button type="button" className="textBtn" onClick={onClose}>
              Back
            </button>
            <h2>New design</h2>
          </div>
          <div className="makeActions">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button type="button" className="textBtn" onClick={undo} disabled={!canUndo}>
              Undo
            </button>
            <button type="button" className="textBtn" onClick={resetTemplate}>
              Reset template
            </button>
            <button type="submit" className="copy" disabled={busy || !name.trim() || boxes.length === 0}>
              {busy ? "Publishing…" : "Publish"}
            </button>
          </div>
        </div>

        <div className="makeGrid">
          <section>
            <div className="sheetStage">
              <div className="addRail">
                {BOX_KINDS.map((kind) => (
                  <button key={kind} type="button" className="copy" onClick={() => addBox(kind)} disabled={boxes.length >= 8}>
                    {BOXES[kind].label}
                  </button>
                ))}
              </div>
            <div className="sheetFrame">
              <div
                ref={sheetRef}
                className="sheet"
                style={{ background: page, color: ink, ["--accent" as string]: accent }}
                onPointerMove={onDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                {guides.x != null ? <i className="guide guideX" style={{ left: `${guides.x}%` }} /> : null}
                {guides.y != null ? <i className="guide guideY" style={{ top: `${guides.y}%` }} /> : null}
                {boxes.map((box) => (
                  <div
                    key={box.id}
                    className={box.id === active ? "piece on" : "piece"}
                    style={{
                      left: `${box.x}%`,
                      top: `${box.y}%`,
                      width: `${box.w}%`,
                      height: `${box.h}%`,
                      ...(box.kind === "button" ? { background: accent, color: page, borderColor: accent } : {}),
                    }}
                    onPointerDown={(event) => beginDrag(event, box.id, "move")}
                  >
                    {box.kind === "cards" ? (
                      <span className="pieceCards">
                        <i />
                        <i />
                        <i />
                      </span>
                    ) : null}
                    <span className="pieceName">{boxTitle(box)}</span>
                    {box.kind === "header" ? <i className="pieceRule" /> : null}
                    <i
                      className="grip"
                      onPointerDown={(event) => beginDrag(event, box.id, "resize")}
                    />
                  </div>
                ))}
              </div>
            </div>
            </div>
            <div className="sheetFoot">
            <p className="formNote">Drag a piece to move it. Drag the corner to resize it. Arrow keys nudge the selected box.</p>
            <div className="alignRow">
              <button type="button" className="copy" disabled={!active || boxes.length >= 8} onClick={duplicateBox}>
                Duplicate
              </button>
              {(
                [
                  ["left", "Left"],
                  ["center", "Center"],
                  ["right", "Right"],
                  ["top", "Top"],
                  ["middle", "Middle"],
                  ["bottom", "Bottom"],
                ] as const
              ).map(([edge, label]) => (
                <button key={edge} type="button" className="copy" disabled={!active} onClick={() => alignBox(edge)}>
                  {label}
                </button>
              ))}
            </div>

            <ol className="sheetList">
              {boxesInReadingOrder(boxes).map((box, index) => (
                <li key={box.id}>
                  <span>
                    {index + 1}. {BOXES[box.kind].label}
                  </span>
                  <input
                    className="boxName"
                    value={box.name}
                    maxLength={32}
                    aria-label={`Name for ${BOXES[box.kind].label}`}
                    onChange={(event) => renameBox(box.id, event.target.value)}
                    onBlur={() => {
                      naming.current = null;
                    }}
                  />
                  <button type="button" className="textBtn" onClick={() => removeBox(box.id)}>
                    Remove
                  </button>
                </li>
              ))}
            </ol>
            {boxes.length === 0 ? <p className="formNote">Add at least one box.</p> : null}
            </div>
          </section>

          <section>
            <label className="tuneField">
              Name
              <input value={name} maxLength={60} onChange={(event) => setName(event.target.value)} required />
            </label>

            <p className="sectionLabel">Tags</p>
            <div className="tagRow">
              {USES.map((use) => (
                <button
                  key={use.id}
                  type="button"
                  className={uses.includes(use.id) ? "filter on" : "filter"}
                  onClick={() => toggleUse(use.id)}
                >
                  {use.label}
                </button>
              ))}
            </div>

            <p className="sectionLabel">Colors</p>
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
                <input
                  type="color"
                  value={accent}
                  aria-label="Accent color"
                  onChange={(event) => setAccent(event.target.value)}
                />
              </label>
            </div>

            <label className="tuneField">
              Brief
              <textarea
                rows={4}
                maxLength={500}
                value={brief}
                placeholder="A quiet shop for one lamp."
                onChange={(event) => setBrief(event.target.value)}
              />
            </label>

            <div className="promptHead">
              <p className="sectionLabel">Structured prompt</p>
              <CopyButton text={fullPrompt} label="Copy" />
            </div>
            <textarea
              className="promptEdit"
              rows={10}
              maxLength={2000}
              value={fullPrompt}
              aria-label="Structured prompt"
              onChange={(event) => {
                setPromptsTouched(true);
                setFullPrompt(event.target.value);
              }}
            />

            <div className="promptHead">
              <p className="sectionLabel">Short prompt</p>
              <CopyButton text={shortPrompt} label="Copy" />
            </div>
            <textarea
              className="promptEdit"
              rows={4}
              maxLength={400}
              value={shortPrompt}
              aria-label="Short prompt"
              onChange={(event) => {
                setPromptsTouched(true);
                setShortPrompt(event.target.value);
              }}
            />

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
            </div>
            {message ? <p className="formNote">{message}</p> : null}
          </section>
        </div>
      </form>
    </div>
  );
}
