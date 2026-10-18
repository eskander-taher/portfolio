import type { Dict } from "./types";

export const en: Dict = {
  meta: {
    title: "Eskander Taher — Full-stack & AI Engineer",
    description:
      "Software engineer building web platforms, APIs, mobile apps and AI agents end to end. 5+ years, 20+ products live. Moscow and remote, in English, Russian and Arabic.",
  },
  nav: {
    home: "Home",
    services: "Services",
    work: "Work",
    impact: "Impact",
    lab: "AI lab",
    experience: "Experience",
    why: "Why me",
    process: "Process",
    faq: "FAQ",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
  },
  ui: {
    hire: "Hire me",
    available: "Available for new projects",
    localTime: "in Moscow",
    copyEmail: "Copy email",
    copied: "Copied",
    downloadCv: "Download CV",
    palette: "Quick menu",
    language: "Language",
    scroll: "Scroll",
    visit: "Visit site",
    skip: "Skip to content",
  },
  boot: [
    "init eskander-taher.dev",
    "load 5 years of production code",
    "mount 20+ live products",
    "connect AI models",
    "ready",
  ],
  hero: {
    kicker: "Software engineer · Full-stack · AI",
    first: "Eskander",
    last: "Taher",
    roles: ["Full-stack engineer", "AI engineer", "Backend architect", "Product builder"],
    title: "I build software that *ships.*",
    lead: "Web platforms, APIs, mobile apps and AI agents — designed, built and launched end to end, from the first database table to the server it runs on.",
    ctaPrimary: "Start a project",
    ctaSecondary: "See the work",
    facts: ["5+ years in production", "20+ products live", "EN · RU · AR"],
  },
  stack: [
    "TypeScript",
    "Next.js",
    "React",
    "NestJS",
    "Node.js",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "RabbitMQ",
    "GraphQL",
    "WebSockets",
    "Expo",
    "Three.js",
    "Docker",
    "OpenAI",
    "Anthropic",
    "RAG",
    "Voice AI",
  ],
  services: {
    kicker: "Services",
    title: "One engineer. *The whole product.*",
    lead: "Hire me for one piece or for all of it. Every service below is something I have shipped to real users, not a skill on a list.",
    items: [
      {
        title: "Full-stack web apps",
        summary:
          "Platforms, dashboards, client portals, CRMs and booking systems — one TypeScript codebase from database to interface.",
        points: [
          "Next.js front ends with server rendering",
          "Role-based admin dashboards",
          "Payments, bookings, real-time status",
        ],
        tags: ["Next.js", "React", "NestJS", "PostgreSQL"],
      },
      {
        title: "AI engineering",
        summary:
          "AI features that earn their place: assistants that know your documents, agents that act through your APIs, voice agents that answer the phone.",
        points: [
          "RAG search over your own data",
          "Tool-using agents and automations",
          "Cost control: I cut one platform’s token bill by 65%",
        ],
        tags: ["OpenAI", "Anthropic", "RAG", "Agents", "Voice"],
      },
      {
        title: "Backend & APIs",
        summary:
          "REST and GraphQL APIs with auth, roles, queues and real-time events — designed to stay fast when traffic grows.",
        points: [
          "JWT, OAuth2, RBAC done properly",
          "RabbitMQ / BullMQ background jobs",
          "Redis caching, query-plan tuning",
        ],
        tags: ["NestJS", "Express", "RabbitMQ", "Redis", "GraphQL"],
      },
      {
        title: "Websites that perform",
        summary:
          "Company sites and landing pages with motion people remember, built for search engines and for Arabic, Russian and English readers.",
        points: [
          "WebGL, GSAP and scroll storytelling",
          "Technical SEO and structured data",
          "Right-to-left and multilingual by default",
        ],
        tags: ["Next.js", "Three.js", "GSAP", "SEO", "i18n"],
      },
      {
        title: "Mobile apps",
        summary:
          "iOS and Android apps in Expo that share their data types with your backend, so the app and the API never drift apart.",
        points: [
          "Customer and staff apps",
          "Push notifications, maps, bookings",
          "One schema shared by API and apps",
        ],
        tags: ["Expo", "React Native", "Zod"],
      },
      {
        title: "DevOps & rescue",
        summary:
          "Slow, fragile or stuck project? I audit it, fix what hurts and set it up to deploy safely — then hand it back documented.",
        points: [
          "Docker, Nginx, SSL, CI/CD",
          "Performance audits: 30 s → 2.5 s",
          "Clean handover docs on your accounts",
        ],
        tags: ["Docker", "GitHub Actions", "Nginx", "Lighthouse"],
      },
    ],
  },
  work: {
    kicker: "Selected work",
    title: "Live in production. *Used every day.*",
    lead: "A few of the products I designed, built and run — for clients in Saudi Arabia, Russia, Yemen and beyond.",
    built: "What I built",
    items: {
      autonpro: {
        kind: "Car-care platform · Saudi Arabia",
        summary:
          "Customers book mobile car detailing in an app, staff get dispatched to each job, admins run the business from one dashboard.",
        built: [
          "NestJS + MongoDB API",
          "Customer and staff apps in Expo",
          "Admin dashboard",
          "Bilingual marketing site",
        ],
      },
      voiceagent: {
        kind: "AI voice agent",
        summary:
          "An AI receptionist that answers real phone calls in Russian, understands the request and books the appointment live.",
        built: [
          "Phone line → Asterisk → realtime speech AI",
          "Function calls into a bookings API",
          "Live bookings dashboard",
        ],
      },
      elevenpls: {
        kind: "Agency websites",
        summary:
          "Two sister sites for a creative agency: a WebGL world that reacts to the visitor, generative sound and a pinned code scene.",
        built: ["WebGL particle field", "Scroll-driven scenes", "Arabic and English, full SEO"],
      },
      yemenhires: {
        kind: "Jobs & tenders platform",
        summary:
          "The job and tender board for Yemen: searchable listings, an advertise-with-us flow and an admin to approve everything.",
        built: ["Next.js site, Arabic and English", "Express + MongoDB API", "Admin panel"],
      },
      gordgroup: {
        kind: "Group of companies",
        summary:
          "Four websites for a group bridging Russia and the world: the group site and one for each company, sharing one look.",
        built: ["Four sites, one shared look", "Arabic and English", "Vercel hosting"],
      },
      arabicdream: {
        kind: "Cultural foundation · Moscow",
        summary:
          "A Russian–Arabic site for a cultural and educational foundation: programmes, news and internships, with its own admin and a pipeline that deploys on every push.",
        built: ["Next.js + Express/MongoDB", "Admin to publish", "Auto-deploy on push"],
      },
      alziyadimed: {
        kind: "Medical tourism",
        summary:
          "Medical treatment in Russia for Arab patients — a calm, trustworthy site that turns visitors into consultations.",
        built: ["Next.js, Arabic and English", "Request flow", "Search-ready content"],
      },
      amalalkhair: {
        kind: "Holding group",
        summary:
          "A group of companies in dates, feed, fish and poultry — one site that presents every company, managed from its own admin.",
        built: ["Next.js site, Arabic and English", "Express + MongoDB API", "Content admin"],
      },
    },
    moreTitle: "Also shipped",
    more: [
      "Masar Trading",
      "Aseeltex Travel",
      "Sharraf Travel",
      "Yemeni Cultural Attaché portal",
      "Greeting-card maker for Jamal Baghlaf Group",
      "Dia-Med clinic rebuild",
      "AI meme generator",
      "Gym-network CRM + Telegram bots",
      "Rahatak",
      "Focus Flow",
    ],
  },
  impact: {
    kicker: "Impact",
    title: "Numbers, *measured in production.*",
    items: [
      {
        value: 60,
        prefix: "−",
        suffix: "%",
        label: "JavaScript bundle",
        context: "Next.js app moved to Server Components, SSR and ISR",
      },
      {
        value: 70,
        prefix: "−",
        suffix: "%",
        label: "Server compute",
        context: "AI platform re-architected to preview first",
      },
      {
        value: 65,
        prefix: "−",
        suffix: "%",
        label: "OpenAI token spend",
        context: "Same platform: no full generation for discarded previews",
      },
      {
        value: 12,
        suffix: "×",
        label: "Faster page load",
        context: "Landing page from 30+ s down to ~2.5 s",
      },
      {
        value: 85,
        prefix: "−",
        suffix: "%",
        label: "HTTP requests",
        context: "Canvas frame animation replaced with tuned video",
      },
      {
        value: 40,
        prefix: "−",
        suffix: "%",
        label: "First contentful paint",
        context: "Same rendering refactor, faster first screen",
      },
    ],
  },
  lab: {
    kicker: "AI lab",
    title: "Watch an AI feature *come to life.*",
    lead: "This is how I build AI into a product: a model, your knowledge, real tools, a streamed answer — then it ships. Scroll to run it.",
    steps: ["Model", "Knowledge", "Tools", "Stream", "Live"],
    chatTitle: "Booking assistant",
    user: "Can I book a car wash for tomorrow at 10?",
    toolSearch: "searchDocs",
    toolSearchResult: "3 sources · opening hours, prices",
    toolBook: "bookSlot",
    toolBookResult: "Tomorrow 10:00 · confirmed",
    reply: "Done — you’re booked for tomorrow at 10:00. The full wash is 45 minutes; a confirmation is on its way to your phone.",
    live: "Live",
    input: "Ask anything…",
  },
  experience: {
    kicker: "Experience",
    title: "Five years of *shipping.*",
    now: "Now",
    jobs: [
      {
        period: "2025 — now",
        company: "Eleven Plus",
        role: "Full-stack developer",
        points: [
          "Led the rendering refactor of a Next.js app: JS bundle −60%, first paint −40%",
          "Replaced canvas frame animation with tuned video: −85% requests, no jitter",
          "Tuned PostgreSQL with composite indexes and query plans to cut p95 latency",
          "Own architecture decisions and code review across the team",
        ],
      },
      {
        period: "2024 — 2025",
        company: "Junzi Tech Solutions",
        role: "Full-stack developer",
        points: [
          "Re-architected an AI meme platform: −70% compute, −65% OpenAI tokens",
          "Took a landing page from 30+ s to ~2.5 s",
          "Built a gym-network CRM on NestJS + PostgreSQL with Telegram bots",
          "Added Redis caching, structured logs and metrics",
        ],
      },
      {
        period: "2022 — 2024",
        company: "Ceresoftware",
        role: "Full-stack developer",
        points: [
          "Delivered booking systems, e-commerce platforms and internal CRMs",
          "Introduced RabbitMQ to move slow work off the request path",
          "Built real-time booking status and chat over WebSockets",
          "Containerised services and deployed behind Nginx with automatic SSL",
        ],
      },
      {
        period: "2021 — 2022",
        company: "Freelance",
        role: "Full-stack developer",
        points: [
          "Shipped 10+ landing pages and full-stack apps for direct clients",
          "Secure auth flows: JWT, refresh tokens, password reset",
          "Ran VPS deployments end to end",
        ],
      },
    ],
    educationTitle: "Education",
    education: [
      {
        period: "2024 — 2026",
        school: "RUDN University, Moscow",
        degree: "M.Sc. Data-Driven Management & Business Analysis",
        note: "Engineering that speaks business",
      },
      {
        period: "2020 — 2024",
        school: "Ufa University of Science and Technology",
        degree: "B.Sc. Software Engineering",
        note: "Graduated with honours · GPA 4.83 / 5",
      },
    ],
    languagesTitle: "Languages",
    languages: ["Arabic — native", "English — fluent (C1)", "Russian — working (B1)"],
  },
  why: {
    kicker: "Why me",
    title: "What you get when you *hire me.*",
    items: [
      "One person from database to deployment — no hand-offs, nothing lost between teams.",
      "Results you can measure: every number on this page came from production.",
      "AI where it pays — and the judgement to say when it doesn’t.",
      "Arabic, English and Russian: multilingual and right-to-left are my default.",
      "A live link from week one, so you watch it being built.",
      "Code that is yours: documented, handed over, on your own accounts.",
      "I stay after launch — fixes, monitoring and the next feature.",
    ],
  },
  process: {
    kicker: "Process",
    title: "From first call to *launch.*",
    lead: "Simple, visible and predictable. You always know what is done, what is next and what it costs.",
    steps: [
      { title: "Call", text: "30 minutes, free. Your goal, your users, your deadline.", time: "Day 1" },
      {
        title: "Plan",
        text: "A written scope, the stack, milestones and a fixed quote.",
        time: "2–3 days",
      },
      {
        title: "Build",
        text: "Weekly demos on a live link. You steer while it is cheap to change.",
        time: "Weeks",
      },
      {
        title: "Launch",
        text: "Domains, hosting, analytics, SEO — switched on and checked.",
        time: "Launch day",
      },
      {
        title: "Grow",
        text: "Support, monitoring and new features as your product grows.",
        time: "Ongoing",
      },
    ],
  },
  interlude: {
    kicker: "In short",
    line: "Ideas in. *Products out.*",
    sub: "You bring the problem. I bring it to production.",
  },
  faq: {
    kicker: "FAQ",
    title: "Before you *ask.*",
    items: [
      {
        q: "Are you available right now?",
        a: "Yes. I take a limited number of projects at a time so each one gets full attention. Write to me and I usually answer within a day.",
      },
      {
        q: "Freelance project or full-time role?",
        a: "Both. I build products for clients on fixed-scope or monthly contracts, and I’m open to full-time and contract roles in strong product teams.",
      },
      {
        q: "Where are you, and can you work remotely?",
        a: "I live in Moscow with permanent residence (ВНЖ), so I can work in Russia without sponsorship. I work remotely worldwide and overlap easily with Europe and the Gulf.",
      },
      {
        q: "How much does a project cost?",
        a: "It depends on scope. After a short call you get a written plan and a fixed quote, so there are no surprises. Small sites take days, platforms take weeks.",
      },
      {
        q: "Can you join our existing codebase?",
        a: "Yes. I regularly take over projects, refactor them, speed them up and document them. I can also lead code review for your team.",
      },
      {
        q: "Who owns the code?",
        a: "You do — fully. Code, accounts, domains and documentation are yours, with a handover guide so anyone can pick it up.",
      },
    ],
  },
  contact: {
    kicker: "Contact",
    title: ["Have a project", "or a role?", "*Let’s talk.*"],
    lead: "Tell me what you’re building. You’ll get a real answer from me — not a template — usually within a day.",
    formTitle: "Start here",
    name: "Your name",
    email: "Your email",
    typeLabel: "What do you need?",
    types: ["Web app", "AI feature", "Backend / API", "Website", "Mobile app", "Full-time role"],
    budgetLabel: "Budget",
    budgets: ["< $2k", "$2k – 5k", "$5k – 15k", "$15k +", "Not sure"],
    message: "Tell me about it",
    messageHint: "Goal, deadline, links — anything helps.",
    sendEmail: "Send by email",
    sendTelegram: "Telegram",
    sendWhatsapp: "WhatsApp",
    note: "Opens your email or messenger with everything filled in.",
    subject: "New project",
    channels: {
      email: "Email",
      telegram: "Telegram",
      whatsapp: "WhatsApp",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    roleTitle: "Hiring?",
    roleText: "My CV in one click — PDF, one page of facts.",
  },
  footer: {
    tagline: "Full-stack & AI engineer. Building products people use, from Moscow to the world.",
    rights: "Eskander Taher",
    top: "Back to top",
    madeWith: "Designed and built by me, from scratch.",
  },
  palette: {
    placeholder: "Type a command or a section…",
    sections: "Go to",
    actions: "Actions",
    empty: "Nothing found",
    copyEmail: "Copy email address",
    telegram: "Message on Telegram",
    whatsapp: "Message on WhatsApp",
    cv: "Download CV (PDF)",
    github: "Open GitHub",
    hint: "Press",
  },
};
