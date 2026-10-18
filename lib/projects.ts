// The projects in the Work section, in order. Their words are in each language file
// (work.items[id]); screenshots come from `pnpm shots`. Projects without a public page
// (ToneTech, Servio, Sanad) are drawn in code instead, in components/sections/work.tsx.
export const projects = [
  {
    id: "tonetech",
    name: "ToneTech",
    year: "2026—27",
    url: "https://tonetech.eskander-taher.dev",
    image: "/work/tonetech.jpg",
    stack: ["NestJS", "PostgreSQL", "Realtime speech AI", "Asterisk / SIP", "WhatsApp API", "MCP", "Kubernetes"],
  },
  {
    id: "autonpro",
    name: "Auton Pro",
    year: "2025—27",
    url: "https://autonpro.com",
    image: "/work/autonpro.jpg",
    stack: ["NestJS", "MongoDB", "Expo", "React", "Socket.IO", "ZATCA", "Odoo"],
  },
  {
    id: "servio",
    name: "Servio",
    year: "2027",
    url: "https://servio.eskander-taher.dev",
    image: "/work/servio.jpg",
    stack: ["NestJS", "PostgreSQL", "Expo", "Next.js", "Redis", "Paymob", "Turborepo"],
  },
  {
    id: "sanad",
    name: "Sanad",
    year: "2027",
    url: "https://sanad.eskander-taher.dev",
    image: "/work/sanad.jpg",
    stack: ["Python", "FastAPI", "pgvector", "Claude", "OCR", "Evals", "Next.js"],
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
] as const;

export type ProjectId = (typeof projects)[number]["id"];
