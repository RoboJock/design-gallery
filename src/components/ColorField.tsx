"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";

type Hsv = { h: number; s: number; v: number };
type Spot = { x: number; y: number; left: number; top: number };

const POP_W = 220;
const POP_H = 224;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function parseHex(input: string) {
  const raw = input.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return `#${raw
      .split("")
      .map((part) => part + part)
      .join("")
      .toLowerCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) return `#${raw.toLowerCase()}`;
  return null;
}

function hexToRgb(hex: string) {
  const parsed = parseHex(hex) ?? "#000000";
  const n = Number.parseInt(parsed.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgbToHex(r: number, g: number, b: number) {
  return `#${[r, g, b].map((part) => clamp(Math.round(part), 0, 255).toString(16).padStart(2, "0")).join("")}`;
}

function rgbToHsv(r: number, g: number, b: number): Hsv {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  let h = 0;
  if (delta !== 0) {
    if (max === rn) h = ((gn - bn) / delta) % 6;
    else if (max === gn) h = (bn - rn) / delta + 2;
    else h = (rn - gn) / delta + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max === 0 ? 0 : delta / max, v: max };
}

function hsvToRgb(h: number, s: number, v: number) {
  const c = v * s;
  const hp = ((((h % 360) + 360) % 360) / 60);
  const x = c * (1 - Math.abs((hp % 2) - 1));
  const m = v - c;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hp < 1) [r, g, b] = [c, x, 0];
  else if (hp < 2) [r, g, b] = [x, c, 0];
  else if (hp < 3) [r, g, b] = [0, c, x];
  else if (hp < 4) [r, g, b] = [0, x, c];
  else if (hp < 5) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 };
}

function hexToHsv(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHsv(r, g, b);
}

function hsvToHex(hsv: Hsv) {
  const { r, g, b } = hsvToRgb(hsv.h, hsv.s, hsv.v);
  return rgbToHex(r, g, b);
}

function place(x: number, y: number, width: number, height: number) {
  const margin = 8;
  let left = x;
  let top = y;
  if (left + width > window.innerWidth - margin) left = x - width;
  if (top + height > window.innerHeight - margin) top = y - height;
  left = clamp(left, margin, Math.max(margin, window.innerWidth - width - margin));
  top = clamp(top, margin, Math.max(margin, window.innerHeight - height - margin));
  return { left, top };
}

function pointOn(event: ReactPointerEvent<HTMLElement>, axis: "x" | "y") {
  const rect = event.currentTarget.getBoundingClientRect();
  if (axis === "x") return clamp((event.clientX - rect.left) / rect.width, 0, 1);
  return clamp((event.clientY - rect.top) / rect.height, 0, 1);
}

export function ColorField({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  const panelId = useId();
  const rootRef = useRef<HTMLLabelElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const hsvRef = useRef<Hsv>(hexToHsv(value));
  const [hsv, setHsv] = useState<Hsv>(() => hexToHsv(value));
  const [draft, setDraft] = useState(value);
  const [spot, setSpot] = useState<Spot | null>(null);
  hsvRef.current = hsv;

  useEffect(() => {
    if (dragging.current) return;
    const next = hexToHsv(value);
    setHsv((current) => ({ ...next, h: next.s < 0.001 ? current.h : next.h }));
    setDraft(parseHex(value) ?? value);
  }, [value]);

  useLayoutEffect(() => {
    if (!spot || !popRef.current) return;
    const rect = popRef.current.getBoundingClientRect();
    const next = place(spot.x, spot.y, rect.width, rect.height);
    if (next.left !== spot.left || next.top !== spot.top) {
      setSpot((current) => (current ? { ...current, ...next } : current));
    }
  }, [spot]);

  useEffect(() => {
    if (!spot) return;
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (popRef.current?.contains(target) || rootRef.current?.contains(target)) return;
      setSpot(null);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSpot(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [spot]);

  function commit(next: Hsv) {
    setHsv(next);
    const hex = hsvToHex(next);
    setDraft(hex);
    if (hex !== (parseHex(value) ?? value)) onChange(hex);
  }

  function onOpen(event: ReactMouseEvent<HTMLLabelElement>) {
    event.preventDefault();
    if (spot) {
      setSpot(null);
      return;
    }
    const fromPointer = event.detail > 0;
    const rect = buttonRef.current?.getBoundingClientRect();
    const x = fromPointer ? event.clientX : (rect?.left ?? 0);
    const y = fromPointer ? event.clientY : (rect?.bottom ?? 0);
    setSpot({ x, y, ...place(x, y, POP_W, POP_H) });
  }

  function hold(event: ReactPointerEvent<HTMLElement>) {
    event.preventDefault();
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function release(event: ReactPointerEvent<HTMLElement>) {
    dragging.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  const hue = `hsl(${hsv.h} 100% 50%)`;

  return (
    <label ref={rootRef} onClick={onOpen}>
      {children}
      <button
        ref={buttonRef}
        type="button"
        className="colorSwatch"
        style={{ background: parseHex(value) ?? value }}
        aria-label={label}
        aria-expanded={spot ? true : false}
        aria-haspopup="dialog"
        aria-controls={spot ? panelId : undefined}
      />
      {spot
        ? createPortal(
            <div
              ref={popRef}
              id={panelId}
              className="colorPop"
              role="dialog"
              aria-label={label}
              style={{ left: spot.left, top: spot.top }}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => event.stopPropagation()}
            >
              <div
                className="colorPad"
                style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${hue})` }}
                onPointerDown={(event) => {
                  hold(event);
                  commit({ ...hsvRef.current, s: pointOn(event, "x"), v: 1 - pointOn(event, "y") });
                }}
                onPointerMove={(event) => {
                  if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                  commit({ ...hsvRef.current, s: pointOn(event, "x"), v: 1 - pointOn(event, "y") });
                }}
                onPointerUp={release}
              >
                <span className="colorThumb" style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%` }} />
              </div>
              <div
                className="colorHue"
                onPointerDown={(event) => {
                  hold(event);
                  commit({ ...hsvRef.current, h: pointOn(event, "x") * 359.99 });
                }}
                onPointerMove={(event) => {
                  if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                  commit({ ...hsvRef.current, h: pointOn(event, "x") * 359.99 });
                }}
                onPointerUp={release}
              >
                <span className="colorThumb" style={{ left: `${(hsv.h / 360) * 100}%`, top: "50%" }} />
              </div>
              <input
                className="colorHex"
                value={draft}
                spellCheck={false}
                aria-label={`${label} hex`}
                onChange={(event) => {
                  const next = event.target.value;
                  setDraft(next);
                  const body = next.trim().replace(/^#/, "");
                  if (/^[0-9a-fA-F]{6}$/.test(body)) onChange(`#${body.toLowerCase()}`);
                }}
                onBlur={() => {
                  const parsed = parseHex(draft);
                  if (parsed) onChange(parsed);
                  else setDraft(parseHex(value) ?? value);
                }}
              />
            </div>,
            document.body,
          )
        : null}
    </label>
  );
}
