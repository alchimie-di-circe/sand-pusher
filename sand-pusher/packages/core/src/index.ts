// Sand Pusher Core - Main Export
// This is the shared engine used by both CLI and VS Code extension

// Types
export * from './types.js';

// Registry
export * from './registry/index.js';

// Generators
export { generateArtifacts, validateConfig } from './generateArtifacts.js';

// Daytona helpers
export * from './daytona/daytonaTemplates.js';

// Knowledge templates
export * from './knowledge/ruleTemplates.js';

// Default config factory
import type { SandPusherConfig } from './types.js';

export function createDefaultConfig(): SandPusherConfig {
  return {
    outputTarget: 'daytona',
    githubRepo: null,
    mcpServers: [],
    cliAgents: [],
    aiFrameworks: [],
    frontend: null,
    database: null,
    uiLibs: [],
    secretsProvider: 'none',
    knowledgeModePerService: {},
    enableShellCompletion: true,
    enableSandboxLsp: true,
    primaryLanguage: 'typescript',
  };
}
