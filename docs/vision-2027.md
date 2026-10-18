# Vision 2027: the checklist behind the portfolio

The `vision-2027` branch of this site describes Eskander in **October 2027**.
This file lists everything that has to become true for that page to be honest,
so the year has one plan. Written 2026-10-18.

## How this works

1. **Every line on the vision site is a claim.** Each claim below has a
   checkbox and a *done when*, the evidence that makes it true.
2. **When a claim becomes true, it moves to `main`,** the honest site that can be
   deployed at any time. Over the year `main` catches up with `vision-2027`.
   On 2027-10-18 the two branches should be the same.
3. **Review every Friday** (the internship rhythm in
   `D:\studio\growth\staff-internship.md`). Tick what shipped and move one claim
   to `main` if it's earned.
4. **Never deploy `vision-2027` publicly.** Clients and employers would read it as
   fact. It is a goal you can see, not a page to show.

Linked plans that already exist (don't duplicate them, follow them):

| Plan | Where | Covers |
|---|---|---|
| ToneTech master plan, stages S0–S5, releases R1–R6 | `D:\research\gcc-platform\PLAN.md`, `STATUS.md` | The company |
| $100k MRR maths and business operations | `D:\research\gcc-platform\BUSINESS-OS.md` | Sales, finance, hiring |
| Staff-engineer internship, phases 0–5 | `D:\studio\growth\staff-internship.md` | You as an engineer |
| Growth ladders, business and person | `D:\studio\growth\capability-ladder.md` | Studio → tender-ready |
| Level and salary report | `D:\career\cv\2026_05_25\eskander-level-and-roadmap-report.md` | Skill gaps |

---

## 1. The numbers on the page: today vs October 2027

| Claim on the site | Today (2026-10-18) | Target | Section |
|---|---|---|---|
| Years in production | 5 | 6+ | Hero |
| Products live | ~25 (`D:\sites\INDEX.md`) | 30+ | Hero, boot |
| Businesses on ToneTech | 0 paying | 110+ | Ventures, impact |
| ToneTech MRR | $0 | $30k | Ventures |
| Minutes answered by AI | internal test calls | 800k+ | Ventures, impact |
| Voice turn p50 | ~0.2 s measured on an older build | 200 ms on the latest build, measured | Impact |
| ToneTech team | you alone | 4 hired | Ventures, experience |
| Etleq team | you + co-founder (team beyond the founders) | 6 people | Ventures |
| Etleq SaaS products launched | 0 (site being built, Oct 2026) | 24 | Ventures |
| Government tenders won | 0 | 1 | Ventures, experience |
| Servio businesses live | 0 (Auton Pro only) | 3 | Ventures, work |
| Servio jobs dispatched | 0 | 40k+ | Ventures |
| Automated tests, all products | ~470 (ToneTech 468) + Auton Pro e2e | 4,000+ | Impact |
| two-clocks GitHub stars | not published | 2,500 | Ventures, writing |
| Payments lost | 0 (compare-and-set rule exists) | still 0 | Impact |
| Russian | B1 | B2+ (TORFL-2) | Experience |

Business ladder today: 100% / 63% / 20% / 0%. Person ladder: 29% / 0% / 0% / 0%.
Target for October 2027: business level 4 (tender-ready) started, person level 3
(tech lead) done.

---

## 2. Quarter by quarter

Each quarter has a **gate**: the one result that proves the quarter worked.

### Q4 2026 (Oct–Dec): first money, first proof
- Gate: **5 paying ToneTech pilots** and **Auton Pro launched**.
- ToneTech S1: 20 customer interviews, first Gulf number, 5 pilots at R1 Starter price.
- Auton Pro: client sign-off on the scope, live Paymob keys, both apps in the stores.
- Internship phase 0 done: 6+ changes written by hand, with tests.
- Publish **two-clocks** on GitHub with a README a stranger can follow.
- NestJS + PostgreSQL + TypeScript-depth sprint (the 2-week plan in the level report).

### Q1 2027 (Jan–Mar): a channel that works
- Gate: **$5k MRR** (~18 customers) and **ZATCA e-invoicing live** in Auton Pro.
- ToneTech R2 (WhatsApp) sellable; billing on Paymob subscriptions.
- Raise the ~$5k angel round (`decisions.md`, 2026-10-13), then register the company.
- Internship phases 1–2: the system explained back, the ZATCA design doc defended.
- First blog post; first meetup talk in Moscow.
- AWS Solutions Architect Associate passed.

### Q2 2027 (Apr–Jun): from solo to team
- Gate: **$12k MRR** (~42 customers) and **first ToneTech hire**.
- In-region hosting; native Arabic QA on every release (arabic-voice-evals).
- Start Servio: extract it from Auton Pro once a second service business signs.
- Start Sanad (document AI): first paying pilot or a tender that needs it.
- Internship phase 3: environments split, incident drills, backup restore proven.
- CKAD passed; TORFL-2 booked.

### Q3 2027 (Jul–Sep): scale and the first tender
- Gate: **$30k MRR** (~105 customers), **team of 4**, **first government tender won**.
- Partner programme live: agencies resell and set up ToneTech.
- Servio: 3 businesses live, a new brand launched in 2 weeks.
- Internship phases 4–5: load test, two instances, a junior engineer onboarded from your guide.
- Talks submitted and given: HolyJS, GDG Riyadh, LEAP (CFPs open months ahead: apply in Q1).
- Merge `vision-2027` into `main`, claim by claim; regenerate the CV.

---

## 3. Build: the products

### ToneTech: AI voice and WhatsApp agents (`D:\voiceagent`)
- [ ] **Paying customers: 5 → 35 → 105 → 110+.** Done when: invoices paid, listed in the billing system.
- [ ] **$30k MRR.** Done when: three months in a row at or above $30k.
- [ ] **800k+ minutes** handled. Done when: the usage dashboard shows the total.
- [ ] **0.2 s p50 turns on the latest build**, Arabic and English. Done when: measured on 100+ real calls, not test calls.
- [ ] **Six Arabic dialects checked by native speakers.** Done when: an eval report per dialect, signed off by a native ear.
- [ ] Gulf numbers in Riyadh and Dubai; carrier contract.
- [ ] In-region hosting (KSA or UAE).
- [ ] Billing: subscriptions, overage, VAT-inclusive prices, invoices (`pricing.md`).
- [ ] WhatsApp Cloud API sender, outbound templates, staff takeover (R2).
- [ ] Partner programme: agency portal, commission, setup checklist.
- [ ] Gross margin ≥ 70% per minute. Done when: the cost-per-minute report proves it.
- [ ] **Multi-tenant on PostgreSQL** (the site says NestJS + PostgreSQL; today it's MongoDB). Decide with an ADR: migrate, or change the claim.
- [ ] **Kubernetes** in production (the site lists it). Same rule: do it when two instances are needed, or change the claim.
- [ ] 1,800+ tests; evals run on every release in CI.
- [ ] Team of four hired: engineer, Arabic QA, customer success, sales (the order is in `BUSINESS-OS.md`).
- [ ] Pre-seed round from angels closed.

### Etleq: SaaS launch studio (co-founder, `D:\etleq`)
- [ ] etleq.com live: every stage of `docs/etleq-site-brief.md` accepted by both founders.
- [ ] **Etleq Core** built: the shared codebase with Arabic, mada payments and ZATCA-ready invoicing. Done when: a client product launches from it.
- [ ] First Launch 30 client live in 30 working days, on time. Then 24 launches by October 2027 (about two a month).
- [ ] Care plans: hosting, backups and monthly changes sold to most launched clients.
- [ ] **The methodology** written so someone else can follow it: start from `D:\studio`. Done when: a hire ships a feature by following it, without asking you.
- [ ] **Kickoff kit** (studio-kit): auth, billing, admin, CI and docs running in one day. Done when: a new project starts from it in under a day.
- [ ] 12 clients with written references (ask past clients now; references take months).
- [ ] Tender pack: company profile, CVs, references, a quality and security policy, SLA template, sample handover.
- [ ] Register on government procurement portals (Etimad in KSA; the UAE equivalents).
- [ ] **First government tender won.** Done when: a signed contract.
- [ ] Etleq team of 6 across engineering and delivery.
- [ ] Two engineers mentored from junior to independent.

### Auton Pro (client, `D:\autonpro`)
- [ ] Remaining requirement lines built; client sign-off on every feature.
- [ ] Customer and staff apps in the App Store and Google Play.
- [ ] **ZATCA e-invoicing**, phase 2 of the internship: design doc, no double invoices, retry queue, written by you.
- [ ] Odoo accounting sync.
- [ ] On-call and incident reviews (2 written), backup restore proven.
- [ ] Launch as tech lead; onboarding guide that someone else uses.

### Servio: white-label field service (new)
- [ ] Second service business signed (AC repair, cleaning…): the trigger to extract.
- [ ] Extract the general parts of Auton Pro (`D:\studio\products\service-providers\`), rule of three.
- [ ] Per-tenant branding, pricing rules, "the thing being serviced".
- [ ] Payouts and commissions (marketplace mode only when a client needs it).
- [ ] Monorepo with Turborepo; NestJS + PostgreSQL + Redis.
- [ ] 3 businesses live; a new brand launched in 2 weeks, measured.
- [ ] 40k+ jobs dispatched.
- [ ] Deployed at `servio.eskander-taher.dev`; replace the drawn screen on the site with a real screenshot.

### Sanad: Arabic document AI (new)
- [ ] Python + FastAPI service (new language for you: learn it while building this).
- [ ] OCR and layout-aware extraction for contracts, invoices, IDs (ToneTech already reads Saudi IDs, IBAN and Hijri dates: start there).
- [ ] RAG with citations over pgvector, Arabic and English.
- [ ] Eval suite; 97% field accuracy on a labelled set of 200+ documents.
- [ ] On-premise deployment (Docker Compose, then Kubernetes) for government data.
- [ ] First paying pilot or part of a tender.
- [ ] Deployed at `sanad.eskander-taher.dev`.

---

## 4. Learn: the skill matrix

Every **Expert** on the Skills section needs evidence anyone can check: a product
in production, a public repo, a post or a certificate. Levels: 1 Working,
2 Proficient, 3 Advanced, 4 Expert.

### AI engineering
- [ ] LLM APIs (Claude, OpenAI, Gemini) → 4. Evidence: ToneTech's multi-provider layer.
- [ ] Agents and tool use → 4. Evidence: booking, transfer and outbound tools in production.
- [ ] Realtime voice AI → 4. Evidence: the 0.2 s measurement and the post about it.
- [ ] RAG and embeddings → 4. Evidence: Sanad with citations; the ToneTech knowledge base.
- [ ] Evals and guardrails → 4. Evidence: arabic-voice-evals, public.
- [ ] MCP servers → 4. Evidence: ToneTech's MCP server documented.
- [ ] LLM cost and latency tuning → 4. Evidence: cost per minute ≤ 30% of price.
- [ ] Fine-tuning and small models → 2. One experiment: a small model fine-tuned for one Arabic dialect task, results written up.

### Backend and data
- [ ] NestJS → 4: guards, interceptors, pipes, modules, microservices transport.
- [ ] PostgreSQL → 4: schema design, indexes, `EXPLAIN ANALYZE`, transactions, migrations, partitioning basics.
- [ ] TypeScript depth: discriminated unions, conditional and mapped types, declaration files.
- [ ] Python and FastAPI → 3, through Sanad.
- [ ] MongoDB → 3: aggregation pipelines, compound indexes, `explain()`.
- [ ] Redis → 3: caching, rate limits, BullMQ.
- [ ] Kafka and RabbitMQ → 3: one real pipeline in production (call events → analytics).
- [ ] GraphQL and gRPC → 3: one internal service on gRPC.

### Frontend and mobile
- [ ] Web performance → 4: Core Web Vitals green on every site; one documented audit.
- [ ] Accessibility → 3: WCAG AA audit of this site and the ToneTech dashboard.
- [ ] Expo and React Native → 3: two apps in the stores (Auton Pro), OTA updates.
- [ ] Three.js / WebGL and GSAP → 3: already there (this site, Eleven Plus).

### Cloud and DevOps
- [ ] Docker → 4: multi-stage builds, Compose for every product.
- [ ] CI/CD → 4: build → test → deploy with staging, zero-downtime deploys, rollback.
- [ ] Kubernetes → 3: **CKAD** passed; one product on a cluster.
- [ ] Terraform → 3: ToneTech infrastructure as code.
- [ ] AWS → 3: **Solutions Architect Associate** passed.
- [ ] Observability → 3: OpenTelemetry traces end to end; Grafana dashboards; alerts.
- [ ] Linux and Nginx → 4: systemd, permissions, networking, hardening checklist.
- [ ] Asterisk and SIP → 3: carrier trunk in the Gulf configured by you.

### Architecture and quality
- [ ] System design → 4: weekly design exercises (internship phase 4), answers saved as studio cards.
- [ ] Testing strategy → 4: unit, integration, e2e and contract tests as a habit; 4,000+ tests.
- [ ] Event-driven architecture → 3: domain events → Kafka in one product.
- [ ] Domain-driven design → 3: bounded contexts written down for ToneTech.
- [ ] Security and compliance → 3: PDPL (KSA) and UAE data-protection checklist; a security review before each launch.
- [ ] Load testing and scaling → 3: k6 test at 10× expected traffic, limits written down.
- [ ] Git mastery: rebase, conflict resolution, reflog, a PR review flow with your first hire.

### Leadership and business
- [ ] Technical leadership → 4: Auton Pro launched as tech lead; ADRs; code review for the team.
- [ ] Product management → 3: ToneTech releases R1–R3 shipped from written specs.
- [ ] Hiring and mentoring → 3: four hires, two mentees, an onboarding guide.
- [ ] Sales and partnerships → 3: the interview and demo playbook in `research\gcc-platform\sales\` used on 50+ calls.
- [ ] Tenders and proposals → 3: three tender responses submitted, one won.
- [ ] Fundraising → 2: deck, data room, one round closed.

---

## 5. Certificates and education

- [ ] AWS Certified Solutions Architect: Associate (Q1 2027).
- [ ] Certified Kubernetes Application Developer, CKAD (Q2 2027).
- [ ] Anthropic course: Building with the Claude API.
- [ ] TORFL-2 / ТРКИ-2, Russian B2 (Q3 2027).
- [ ] IELTS Academic 7.5 (useful for Gulf tenders and visas).
- [ ] **NUST MISIS M.Sc. Data Science** defended and graduated (the thesis is in `D:\study\misis\thesis`). Done when: the diploma; then change "Now" to the year on `main`.

---

## 6. Give back: open source, writing, talks

- [ ] **two-clocks** published, README, examples, a launch post. 2,500 stars. Done when: GitHub shows them.
- [ ] **arabic-voice-evals**: extract ToneTech's Arabic evals into a public repo. 900 stars.
- [ ] **studio-kit**: publish the kickoff kit. 600 stars.
- [ ] **rtl-motion**: extract the right-to-left scroll and motion helpers from this site. 400 stars.
- [ ] Five posts (titles on the Writing section), one of them on the Hacker News front page, one on Habr.
- [ ] Talks: a Moscow frontend meetup (2026), GDG Riyadh, HolyJS Moscow, LEAP Riyadh (2027). Apply to the CFPs as soon as they open.

---

## 7. The site itself

- [ ] Real domains live: `tonetech.eskander-taher.dev`, `servio…`, `sanad…`.
- [ ] Replace the drawn ToneTech, Servio and Sanad screens with real screenshots (`pnpm shots`).
- [ ] New one-page CV PDF matching the site (`public/cv/`).
- [ ] LinkedIn and GitHub profiles updated as each claim lands.
- [ ] Real testimonials from real clients, with permission. Never invented ones.
- [ ] Case-study pages for ToneTech, Auton Pro and Servio (problem → architecture → numbers).
- [ ] "Between Moscow and Riyadh": a real presence in the Gulf (visits for pilots, or a move).

---

## 8. If the year is too short

This plan is deliberately hard. If something has to give, keep this order:

1. **ToneTech revenue.** It pays for everything else and is the strongest
   founder story. Protect the weekly sales calls.
2. **Auton Pro launch and ZATCA.** It's the real client, the tech-lead proof and
   the first reference for tenders.
3. **The staff internship.** Hands on the keyboard, written down.
4. **Two certificates and two talks.** Cheap credibility.
5. **Servio.** Only after a second service business signs.
6. **Sanad.** Only with a paying pilot or a tender that needs it.
7. **Open-source stars.** They follow good posts; don't chase them.

A target missed but honestly measured beats a target faked: on 2027-10-18,
anything not done stays off `main`, or gets a new date on this list.
