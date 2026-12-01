"use client";

import { useEffect, useRef } from "react";

/**
 * The resource body (HTML rendered from markdown at build time). Wires the copy buttons on code
 * blocks and lets the reader tick checklist boxes (not saved: it is their own run-through).
 */
export function Prose({ html, copy, copied }: { html: string; copy: string; copied: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.querySelectorAll<HTMLButtonElement>("button[data-copy]").forEach((b) => {
      b.textContent = copy;
      b.setAttribute("aria-label", copy);
    });
    root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach((c) => {
      c.disabled = false;
      c.closest("li")?.classList.add("res-task");
    });
    const onClick = async (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-copy]");
      if (!b) return;
      const text = b.closest(".res-code")?.querySelector("code")?.textContent ?? "";
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      b.textContent = copied;
      b.dataset.done = "";
      window.setTimeout(() => {
        b.textContent = copy;
        delete b.dataset.done;
      }, 1600);
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, [copy, copied]);

  return <div ref={ref} className="res-prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
