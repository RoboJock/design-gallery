"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const WIDTH = 640;
const HEIGHT = 420;

export function PreviewStage({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      if (!width || !height) return;
      setScale(Math.min(width / WIDTH, height / HEIGHT));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="stage">
      <div className="canvas" style={{ width: WIDTH, height: HEIGHT, ["--fit" as string]: scale }}>
        {children}
      </div>
    </div>
  );
}
