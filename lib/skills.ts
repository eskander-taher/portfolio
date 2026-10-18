// The skill matrix: each group with its skills and a level from 1 to 4 (the level
// names are in each language file, skills.levels). Names show as written here unless
// a language translates them in skills.names.
export const skillGroups = [
  {
    id: "ai",
    items: [
      ["LLM APIs: Claude, OpenAI, Gemini", 4],
      ["Agents & tool use", 4],
      ["Realtime voice AI", 4],
      ["RAG & embeddings", 4],
      ["Evals & guardrails", 4],
      ["MCP servers", 4],
      ["LLM cost & latency tuning", 4],
      ["Fine-tuning & small models", 2],
    ],
  },
  {
    id: "backend",
    items: [
      ["Node.js", 4],
      ["NestJS", 4],
      ["PostgreSQL", 4],
      ["Python & FastAPI", 3],
      ["MongoDB", 3],
      ["Redis", 3],
      ["Kafka & RabbitMQ", 3],
      ["GraphQL & gRPC", 3],
    ],
  },
  {
    id: "frontend",
    items: [
      ["TypeScript", 4],
      ["React", 4],
      ["Next.js", 4],
      ["Web performance", 4],
      ["RTL & i18n", 4],
      ["Three.js & WebGL", 3],
      ["GSAP & motion", 3],
      ["Expo & React Native", 3],
      ["Accessibility", 3],
    ],
  },
  {
    id: "cloud",
    items: [
      ["Docker", 4],
      ["CI/CD & GitHub Actions", 4],
      ["Linux & Nginx", 4],
      ["Kubernetes", 3],
      ["Terraform", 3],
      ["AWS", 3],
      ["Observability: OpenTelemetry, Grafana", 3],
      ["Telephony: Asterisk & SIP", 3],
    ],
  },
  {
    id: "architecture",
    items: [
      ["System design", 4],
      ["Testing strategy", 4],
      ["Event-driven architecture", 3],
      ["Domain-driven design", 3],
      ["Security & compliance", 3],
      ["Load testing & scaling", 3],
    ],
  },
  {
    id: "leadership",
    items: [
      ["Technical leadership", 4],
      ["Product management", 3],
      ["Hiring & mentoring", 3],
      ["Sales & partnerships", 3],
      ["Tenders & proposals", 3],
      ["Fundraising", 2],
    ],
  },
] as const;

export type SkillGroupId = (typeof skillGroups)[number]["id"];
