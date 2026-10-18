// The companies and products in the Ventures section, in order. Their words are in
// each language file (ventures.items[id]); `stats` are the numbers, and each language
// gives the label under each one, in the same order.
export const ventures = [
  {
    id: "tonetech",
    name: "ToneTech",
    since: "2026",
    url: "https://tonetech.eskander-taher.dev",
    stats: ["110+", "$30k", "800k+"],
  },
  {
    id: "etleq",
    name: "Etleq",
    since: "2026",
    url: "https://etleq.com",
    stats: ["24", "30", "1st"],
  },
  {
    id: "servio",
    name: "Servio",
    since: "2027",
    url: "https://servio.eskander-taher.dev",
    stats: ["3", "40k+", "2"],
  },
  {
    id: "twoclocks",
    name: "two-clocks",
    since: "2026",
    url: "https://github.com/eskander-taher/two-clocks",
    stats: ["2.5k★", "40+", "MIT"],
  },
] as const;

export type VentureId = (typeof ventures)[number]["id"];
