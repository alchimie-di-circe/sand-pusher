# Sand Pusher

CLI + VS Code Extension per generare ambienti di sviluppo AI-ready (sandbox Daytona, setup MCP, tool CLI, bootstrap e knowledge files SKILL/RULE).

> Monorepo TypeScript con motore condiviso (`@sand-pusher/core`) usato sia da CLI che da estensione VS Code.

## Stato rispetto al PRD (allineamento)

In base al PRD ricostruito dalla memoria Kilo (`brief.md`, `product.md`, `context.md`), la codebase **non risulta “fuori traiettoria”**: i blocchi principali richiesti sono presenti e coerenti con l’obiettivo prodotto.

### Cosa è allineato ✅

- Motore centrale condiviso (`@sand-pusher/core`) per generazione artifact.
- Flusso CLI wizard (`sand-pusher init`) e modalità non-interattiva da config.
- Estensione VS Code con form GUI e salvataggio file nel workspace.
- Registry modulari (MCP, AI frameworks, frontend, database, UI libs, CLI tools).
- Generazione knowledge files in modalità `rule` / `skill`.

### Gap attuali (non deviazioni di scope) ⚠️

- Bug implementativi (es. path writing CLI) e punti di robustezza da hardenizzare.
- Validazione config ancora minimale (manca validazione “forte” su ID/consistenza).
- Test suite insufficiente per prevenire regressioni.

**Conclusione:** sì, la tua lettura è corretta. Lo stato attuale mostra soprattutto debito di qualità (test + bugfix), non uno scostamento funzionale dal PRD.

---

## Scope attuale ristretto (roadmap personale)

Per ridurre il lavoro di ricerca/registry e procedere a tranche mensili, lo scope documentato viene limitato ai soli stack indicati.

### Frontend framework

- Next.js
- TanStack Start
- SvelteKit
- Electron Forge
- Vite + React
- CopilotKit
- Astro

### AI framework / runtime

- Agno
- Agno AgentOS
- Mastra AI
- Cagent by Docker
- Inngest
- Inngest AgentKit
- Anthropic Agent SDK
- PydanticAI
- Vercel AI SDK
- Convex Agents *(componente agent, non Convex DB)*
- Docker Compose

### Database / ORM / Vector / storage

- Neon
- Convex
- Prisma
- Drizzle
- Redis
- Qdrant
- Pinecone
- Cloudflare R2
- Supabase
- Neo4j
- PostgreSQL

### MCP servers

- Ref
- Exa
- CONTEXT7
- Morph
- Taskmaster AI
- GitHub
- shadcn/ui
- shadcn-svelte
- Next DevTools
- Chrome DevTools
- TestSprite
- Sequential Thinking
- Svelte MCP
- Grep MCP (Vercel)
- Jina.ai Remote
- Firecrawl
- Linear
- Neon Remote
- Supabase MCP
- Neo4j MCP
- Qdrant MCP
- Prisma Local MCP
- Inngest DevServer MCP
- Agno AgentOS MCP
- Daytona MCP
- Mastra Docs MCP
- Convex Docs MCP
- CopilotKit Docs MCP (VibeCoding MCP)
- Google Stitch MCP
- Vercel MCP
- Render MCP
- Netlify MCP
- Semgrep MCP
- Codacy MCP
- Snyk MCP
- Sentry MCP
- Zen MCP (Beehive)

### CLI tools

- Taskmaster AI CLI
- Agent Browser CLI (Vercel)
- Vibe-tools-cli
- gh CLI
- Vercel CLI
- Docker CLI
- Daytona CLI
- Render CLI

### UI libraries

- shadcn/ui
- shadcn-svelte
- Bits UI
- Efferd UI
- Smooth UI
- Skiper UI
- DaisyUI / Tailwind
- ReactBits UI
- MUI

### Generative UI

- C1 (Thesys)
- AG-UI
- JSON Render (Vercel)
- A2UI (Google)
- MCP UI (Idosal)

---

## Deep research: knowledge base / registry (fonti ufficiali)

> Nota di metodo: qui i link sono separati per categoria, **senza confondere MCP con provider API**.

### A) Standard MCP + server/tooling MCP

- Model Context Protocol (spec + docs): https://modelcontextprotocol.io/docs
- MCP servers repository (riferimento ecosistema): https://github.com/modelcontextprotocol/servers
- Exa docs: https://docs.exa.ai
- Firecrawl docs: https://docs.firecrawl.dev
- Jina AI docs: https://jina.ai
- Linear API docs: https://developers.linear.app
- GitHub docs: https://docs.github.com
- Sentry docs: https://docs.sentry.io
- Snyk docs: https://docs.snyk.io
- Semgrep docs: https://semgrep.dev/docs
- Neon docs: https://neon.tech/docs
- Supabase docs: https://supabase.com/docs
- Neo4j docs: https://neo4j.com/docs
- Qdrant docs: https://qdrant.tech/documentation
- Prisma docs: https://www.prisma.io/docs
- Vercel docs: https://vercel.com/docs
- Netlify docs: https://docs.netlify.com
- Render docs: https://render.com/docs
- Daytona docs: https://www.daytona.io/docs

### B) AI frameworks / agent runtimes

- Agno docs: https://docs.agno.com
- Mastra docs: https://mastra.ai/en/docs
- Inngest docs: https://www.inngest.com/docs
- Anthropic docs (Agent/Claude APIs): https://docs.anthropic.com
- PydanticAI docs: https://ai.pydantic.dev
- Vercel AI SDK docs: https://ai-sdk.dev/docs
- Docker docs (Compose): https://docs.docker.com/compose
- Convex docs (agents + platform): https://docs.convex.dev

### C) Frontend stack

- Next.js docs: https://nextjs.org/docs
- TanStack Start docs: https://tanstack.com/start/latest/docs
- SvelteKit docs: https://svelte.dev/docs/kit
- Electron Forge docs: https://www.electronforge.io
- Vite docs: https://vite.dev/guide
- React docs: https://react.dev
- Astro docs: https://docs.astro.build
- CopilotKit docs: https://docs.copilotkit.ai

### D) Data/ORM/vector/storage

- PostgreSQL docs: https://www.postgresql.org/docs
- Neon docs: https://neon.tech/docs
- Prisma docs: https://www.prisma.io/docs
- Drizzle docs: https://orm.drizzle.team/docs
- Redis docs: https://redis.io/docs
- Pinecone docs: https://docs.pinecone.io
- Qdrant docs: https://qdrant.tech/documentation
- Supabase docs: https://supabase.com/docs
- Neo4j docs: https://neo4j.com/docs
- Cloudflare R2 docs: https://developers.cloudflare.com/r2

### E) UI + Generative UI

- shadcn/ui docs: https://ui.shadcn.com
- shadcn-svelte docs: https://www.shadcn-svelte.com
- Bits UI docs: https://www.bits-ui.com/docs
- DaisyUI docs: https://daisyui.com/docs
- MUI docs: https://mui.com/material-ui/getting-started
- AG-UI docs: https://docs.ag-ui.com

> I progetti “early-stage” (es. alcune librerie UI/community MCP) vanno verificati case-by-case prima di inserirli nel registry “stable”.

---

## Setup sviluppo

### Prerequisiti

- Node.js >= 20
- pnpm >= 8

### Installazione

```bash
cd sand-pusher
pnpm install
pnpm build
```

### Comandi utili

```bash
pnpm build
pnpm build:core
pnpm build:cli
pnpm build:vscode
pnpm typecheck
pnpm lint
```

---

## Utilizzo CLI

```bash
sand-pusher init
sand-pusher init --write-md --write-json --write-bootstrap
sand-pusher init --non-interactive --config .sandpush/config.json
```

---

## Utilizzo estensione VS Code

1. Apri il monorepo in VS Code.
2. Premi `F5` per avviare l'Extension Development Host.
3. Apri la view/comando **Sand Pusher**.
4. Compila il form e genera gli step.
5. Salva i file generati nel workspace.

---

## Roadmap operativa suggerita

1. Stabilizzare i bug di generazione/scrittura file.
2. Introdurre test suite minima (core generator + CLI file output).
3. Ridurre/curare registry per scope personale (questo documento).
4. Aggiungere mensilmente 3-4 framework + 3-4 librerie dopo deep research e test smoke.

---

## License

MIT
