<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg">
  <img src="./assets/hero-light.svg" width="100%" alt="MD Abdul Jabbar Adnan, software and AI engineer in Melbourne. My software is in daily use on a children's cancer ward. PulseNote is in daily clinical use, Onco Scanner is in clinical validation, Travista OS runs a business end to end, and the PHOSB website is live.">
</picture>

<p align="center">
  <a href="https://ajadnan.com"><b>ajadnan.com</b></a> ·
  <a href="https://www.linkedin.com/in/md-abdul-jabbar-2b888b1a0"><b>LinkedIn</b></a> ·
  <a href="mailto:adnan@pulse-note.com"><b>adnan@pulse-note.com</b></a>
</p>

> Most of the engineering in a clinical AI product goes into deciding what the AI is not permitted to do.

Swinburne BEng (Software), 2026. Looking for a full-time junior software or AI engineering role in Melbourne.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/section-healthcare-dark.svg">
  <img src="./assets/section-healthcare-light.svg" width="100%" alt="01 Healthcare: software for a children's cancer ward">
</picture>

<a href="https://pulse-note.com">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/pulsenote-dark.svg">
  <img src="./assets/pulsenote-light.svg" width="100%" alt="PulseNote, an electronic medical record in daily clinical use. Example Pulse AI answer with invented data: the server writes the finding, the model's sentence containing a digit is rejected, and the answer ends: This is not an all clear.">
</picture>
</a>

I founded PulseNote Pty Ltd and lead its engineering. It is in daily clinical use on the paediatric haematology and oncology ward at Bangladesh Medical University, on the web and on Google Play.

- **Pulse AI never writes a number.** The server computes every finding; the model writes the words, and an answer containing a digit is rejected.
- **Drug names are checked** against the national register of about 40,000 medicines before a model may name one.
- **Doses are arithmetic, not generation.** An LLM-free dose engine with hard caps, 27 tests and 29 curated drug rules. Built and tested, not yet switched on.
- **FHIR R4 export**, with a conformance check against Bangladesh's BD Core profiles in CI.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/onco-dark.svg">
  <img src="./assets/onco-light.svg" width="100%" alt="Onco Scanner: early signs of childhood cancer from a routine blood test. The reassuring result 'No concern. This child appears well.' was removed. It flags a case or stays silent. It never reassures.">
</picture>

Helps frontline doctors catch early signs of cancer in children from a routine blood test. In safety, integrity and quality validation at Bangladesh Medical University. The feature I am proudest of is the one I deleted: it never tells a doctor a child is fine.

**PHOSB website.** The bilingual (English and Bangla) website and staff admin panel for the Paediatric Haematology and Oncology Society of Bangladesh: membership applications, the member directory, events, and the election notices the society's constitution requires. Next.js and Payload CMS on Postgres. Live.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/section-transformation-dark.svg">
  <img src="./assets/section-transformation-light.svg" width="100%" alt="02 Digital transformation: businesses off paper, onto one system">
</picture>

<a href="https://travistabd.com">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/travista-dark.svg">
  <img src="./assets/travista-light.svg" width="100%" alt="Travista OS: online store, corporate portal, wholesale portal, point of sale, admin and CRM, and an Android staff app, all on one codebase and one database.">
</picture>
</a>

A platform that takes a business off paper and runs it on one system. It started with my family's luggage and lifestyle business, which ran on ledgers and phone calls, where nobody on the shop floor is technical. It is now built to run more than one business: each gets its own shop, staff, locations and storefront from the same code.

| Surface | What it does |
|---|---|
| **Online store** | Bilingual (English and Bangla) storefront: collections, product pages, cart, customer accounts |
| **Corporate portal** | Company buyers sign in to a catalogue, request quotes, and see their invoices, payments and statement |
| **Wholesale portal** | Wholesale buyers track their orders and account |
| **Point of sale** | Cashier tools, transactions, corporate sales and reports at the till |
| **Admin and CRM** | Inventory (stock levels, out of stock, slow movers, bulk upload), orders, quotes, approvals, supplier goods receipts, corporate billing and invoicing, analytics, website content, access control and audit logs |
| **Staff app** | React Native on Android: scan stock in, receive goods from suppliers, record expenses, reconcile the cash drawer, take payments from corporate clients and share invoices |
| **Platform console** | One operator panel over every business: onboarding, modules, locations, suspension. In progress |

- **The role comes from the database, never from the token.** About 158 enforcement points go through one check, so a user cannot raise their own privileges by editing a token. It costs a query. It is worth it.
- **A goods receipt is one transaction.** The receipt, its line items, the stock update and the audit entry all land or none do. Stock cannot half happen.

**IT hardware inventory.** A multi-tenant asset register for company laptops, phones and peripherals, live with a client. Tenant isolation is enforced in Postgres row-level security, not left to a `where` clause someone might forget. Next.js, Prisma, Supabase.

**Social Office.** A 2D virtual office, built with [@SadmanNooh](https://github.com/SadmanNooh): walk an avatar around, talk to whoever is near you, present from a stage. The server is authoritative for movement, and the same movement code predicts on the client. Phaser, Colyseus, LiveKit, Postgres. In progress.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/section-ai-dark.svg">
  <img src="./assets/section-ai-light.svg" width="100%" alt="03 AI engineering: measuring the model and fencing it in">
</picture>

The model is the easy part. Most of the work is measuring it and fencing it in.

- **Evaluation harness.** Runs the real Pulse AI request path against development charts, for every command the assistant offers, and scores each answer. Outputs stay on the machine; only totals are reported.
- **Model bake-off.** Sends one byte-identical prompt, with the same retrieval and the same context, to several model deployments in a single run, and records latency and token cost for each. Models are compared on the prompt a doctor would actually send, not a hand-written stand-in.
- **Extraction benchmark.** Scores document extraction field by field: precision and recall per class, dose accuracy reported on its own because it is the field that hurts when wrong, cost and latency per document, and results per slice so handwritten Bengali prescriptions are not averaged away. Runs in CI on changes to the ingestion code.
- **Guardrails in code, not in the prompt.** The server computes every number, drug names are checked against the national register, doses come from a rule engine, and an answer that breaks the contract is rejected.
- **AI-assisted engineering, openly.** I build with Claude Code and coding agents every day, with tests and a separate review before anything merges. The calls stay mine.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/section-stack-dark.svg">
  <img src="./assets/section-stack-light.svg" width="100%" alt="04 What I build on: languages, cloud and AI tooling">
</picture>

| | |
|---|---|
| **Languages** | TypeScript, JavaScript, SQL, Python |
| **Frontend** | React, Next.js, React Native (Android), Tailwind |
| **Backend** | Node, Azure Functions, Express, REST APIs, Next.js server actions, Prisma, Payload CMS |
| **Data** | Postgres, Supabase, Firestore, row-level security, field-level encryption |
| **Cloud and delivery** | Azure, Firebase, AWS Bedrock, Railway, Vercel, Cloudflare, Docker, GitHub Actions CI/CD, gitleaks secret scanning |
| **AI** | Retrieval augmented generation on Azure AI Search, an LLM hosted in Azure, Gemini for transcription and document extraction, citation grounding, deterministic rule engines beside the model |

**Before this:** full-stack engineering intern at CogniBuild, data analytics intern at Prompcorp, student representative on Swinburne's Academic Senate, and president of the Swinburne Islamic Society.

<sub>Most of these repositories are private. Architecture details on request. Cards are generated by <code>build-assets.mjs</code>; every patient value shown is invented.</sub>
