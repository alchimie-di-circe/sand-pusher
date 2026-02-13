# Sand Pusher

A CLI and VS Code extension for generating AI development environments with Daytona integration.

## Overview

Sand Pusher helps developers quickly set up development environments for AI-assisted coding. It generates all necessary configurations, commands, and files for:

- **Daytona Sandboxes** - Pre-configured development environments
- **MCP Servers** - Model Context Protocol server configurations
- **CLI Agents** - AI coding assistants installation
- **Knowledge Bases** - SKILL/RULE files for AI context

## Packages

This is a monorepo with three packages:

| Package | Description |
|---------|-------------|
| `@sand-pusher/core` | Shared engine with types, registry, and artifact generation |
| `@sand-pusher/cli` | Terminal-first CLI with interactive wizard |
| `@sand-pusher/vscode-extension` | VS Code extension with GUI form |

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 8+

### Installation

```bash
# Install dependencies
cd sand-pusher
pnpm install

# Build all packages
pnpm build
```

### CLI Usage

```bash
# Start interactive wizard
sand-pusher init

# With options
sand-pusher init --write-md --write-json --write-bootstrap

# Use config file (non-interactive)
sand-pusher init --non-interactive --config .sandpush/config.json
```

### VS Code Extension

1. Open this project in VS Code
2. Press F5 to run the extension in debug mode
3. Use the "Sand Pusher" view in the explorer or command palette

## Architecture

```
sand-pusher/
├── packages/
│   ├── core/           # Shared logic
│   │   └── src/
│   │       ├── types.ts
│   │       ├── registry/     # Service registries
│   │       ├── daytona/      # Daytona integration
│   │       ├── knowledge/    # SKILL/RULE templates
│   │       └── generateArtifacts.ts
│   ├── cli/            # CLI application
│   │   └── src/
│   │       ├── index.ts
│   │       └── commands/
│   └── vscode-extension/  # VS Code extension
│       └── src/
│           └── extension.ts
```

## Development

```bash
# Build all packages
pnpm build

# Build specific package
pnpm build:core
pnpm build:cli
pnpm build:vscode

# Type checking
pnpm typecheck

# Linting
pnpm lint

# Testing
pnpm test
```

## Registry Entries

### MCP Servers
- exa, openai, anthropic, github, filesystem, postgres, brave-search, slack, notion, puppeteer

### CLI Agents
- claude, openai, github-copilot, aider, cursor, devin

### AI Frameworks
- langchain, llamaindex, autogen, crewai, semantic-kernel, huggingface, pytorch, tensorflow

### Frontends
- nextjs, react, vue, svelte, astro, nuxt

### Databases
- postgresql, mysql, mongodb, redis, sqlite, supabase, prisma, drizzle

### UI Libraries
- tailwind, shadcn-ui, radix-ui, headlessui, framer-motion, styled-components, emotion, chakra-ui, material-ui, antd

## License

MIT
