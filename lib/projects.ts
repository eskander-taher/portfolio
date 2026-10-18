// The projects in the Work section, in order. Their words are in each language file
// (work.items[id]); screenshots come from `pnpm shots`.
export const projects = [
  {
    id: "autonpro",
    name: "Auton Pro",
    year: "2025—26",
    url: "https://autonpro.com",
    image: "/work/autonpro.jpg",
    stack: ["NestJS", "MongoDB", "Expo", "React", "Next.js", "Zod"],
  },
  {
    id: "voiceagent",
    name: "VoiceAgent",
    year: "2026",
    url: "https://voiceagent.eskander-taher.dev",
    image: "/work/voiceagent.jpg",
    stack: ["Realtime speech AI", "Asterisk", "NestJS", "React", "TypeScript"],
  },
  {
    id: "elevenpls",
    name: "Eleven Plus",
    year: "2025—26",
    url: "https://www.elevenpls.com",
    image: "/work/elevenpls.jpg",
    stack: ["Next.js", "Three.js", "GSAP", "Web Audio", "SEO"],
  },
  {
    id: "yemenhires",
    name: "Yemen Hires",
    year: "2024—25",
    url: "https://www.yemenhires.com",
    image: "/work/yemenhires.jpg",
    stack: ["Next.js", "Express", "MongoDB", "React admin"],
  },
  {
    id: "gordgroup",
    name: "Gord Group",
    year: "2025",
    url: "https://gordgroup.com",
    image: "/work/gordgroup.jpg",
    stack: ["Next.js", "next-intl", "Vercel"],
  },
  {
    id: "arabicdream",
    name: "Arabic Dream",
    year: "2025",
    url: "https://arabic-dream.ru",
    image: "/work/arabicdream.jpg",
    stack: ["Next.js", "Express", "MongoDB", "CI webhooks"],
  },
  {
    id: "alziyadimed",
    name: "Al-Ziyadi Med",
    year: "2025",
    url: "https://alziyadimed.com",
    image: "/work/alziyadimed.jpg",
    stack: ["Next.js", "next-intl", "SEO"],
  },
  {
    id: "amalalkhair",
    name: "Amal Al Khair",
    year: "2024—25",
    url: "https://amalalkhair.com",
    image: "/work/amalalkhair.jpg",
    stack: ["Next.js", "Express", "MongoDB", "Admin"],
  },
] as const;

export type ProjectId = (typeof projects)[number]["id"];
