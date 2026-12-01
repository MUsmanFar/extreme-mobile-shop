"use client";
import { useEffect, useRef, type ReactNode } from "react";

export function ScrollChapter({
  children,
  tone = "paper",
}: {
  children: ReactNode;
  tone?: "paper" | "ink" | "mist";
}) {
  const holder = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const sync = () =>
      el.style.setProperty("--panel-height", el.offsetHeight + "px");
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    sync();
    return () => observer.disconnect();
  }, []);
  return (
    <div className={"scroll-chapter chapter-" + tone}>
      <div className="chapter-sheet" ref={holder}>
        {children}
      </div>
    </div>
  );
}
