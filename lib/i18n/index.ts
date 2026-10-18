import { en } from "./en";
import { ru } from "./ru";
import { ar } from "./ar";
import type { Dict, Lang } from "./types";

export * from "./types";

export const dictionaries: Record<Lang, Dict> = { en, ru, ar };

// Headlines mark their heavy words with stars: "I build software that *ships.*"
export type Word = { text: string; em: boolean };

export function emphasis(text: string): Word[] {
  let open = false;
  return text.split(" ").map((raw) => {
    const starts = raw.startsWith("*");
    const em = open || starts;
    if (starts) open = true;
    if (raw.length > 1 && raw.endsWith("*")) open = false;
    return { text: raw.replace(/\*/g, ""), em };
  });
}

export const plain = (text: string) => text.replace(/\*/g, "");
