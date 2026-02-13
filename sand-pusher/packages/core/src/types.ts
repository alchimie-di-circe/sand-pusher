// ============================================================================
// Type Aliases for Registry IDs
// ============================================================================

export type McpServerId = string;
export type CliAgentId = string;
export type AiFrameworkId = string;
export type FrontendId = string;
export type DatabaseId = string;
export type UiLibId = string;
export type OutputTargetId = string;

// ============================================================================
// Registry Entry Interface
// ============================================================================

export interface RegistryEntry {
  id: string;
  displayName: string;
  requiredEnv: string[];
  apiDocsUrl?: string;
  defaultKnowledgeMode: 'skill' | 'rule';
}

// ============================================================================
// Knowledge Mode
// ============================================================================

export type KnowledgeMode = 'auto' | 'rule' | 'skill';

export type KnowledgeModePerService = Record<string, KnowledgeMode>;

// ============================================================================
// Primary Language
// ============================================================================

export type PrimaryLanguage = 'python' | 'typescript' | 'javascript';

// ============================================================================
// Secrets Provider
// ============================================================================

export type SecretsProvider = 'none' | '1password' | 'vault';

export interface OnePasswordConfig {
  serviceAccountToken: string;
  perServiceReferences: Record<string, string>; // envName -> op:// reference
}

export interface VaultConfig {
  addr: string;
  token: string;
  path: string;
}

// ============================================================================
// GitHub Repo
// ============================================================================

export interface GitHubRepo {
  owner: string;
  name: string;
  fullName: string;
}

// ============================================================================
// CLI Agent Provider
// ============================================================================

export type CliAgentProvider = 'openai' | 'anthropic' | 'web-login' | 'azure-openai' | 'google';

export interface CliAgentConfig {
  id: CliAgentId;
  provider: CliAgentProvider;
  model?: string;
}

// ============================================================================
// Output Target
// ============================================================================

export type OutputTarget = 'daytona';

// ============================================================================
// Sand Pusher Configuration (Input)
// ============================================================================

export interface SandPusherConfig {
  outputTarget: OutputTarget;
  githubRepo: GitHubRepo | null;
  mcpServers: McpServerId[];
  cliAgents: CliAgentConfig[];
  aiFrameworks: AiFrameworkId[];
  frontend: FrontendId | null;
  database: DatabaseId | null;
  uiLibs: UiLibId[];
  secretsProvider: SecretsProvider;
  onePasswordConfig?: OnePasswordConfig;
  vaultConfig?: VaultConfig;
  knowledgeModePerService: KnowledgeModePerService;
  enableShellCompletion: boolean;
  enableSandboxLsp: boolean;
  primaryLanguage: PrimaryLanguage;
}

// ============================================================================
// Generated Command Step
// ============================================================================

export interface GeneratedCommand {
  id: string;
  label: string;
  description?: string;
  shellSnippet: string;
}

// ============================================================================
// Generated File
// ============================================================================

export interface GeneratedFile {
  path: string;
  content: string;
}

// ============================================================================
// Generated Artifacts (Output)
// ============================================================================

export interface GeneratedArtifacts {
  commands: GeneratedCommand[];
  files: GeneratedFile[];
}

// ============================================================================
// Validation Helpers
// ============================================================================

export function isValidMcpServerId(id: string): id is McpServerId {
  return MCP_SERVERS.some(s => s.id === id);
}

export function isValidCliAgentId(id: string): id is CliAgentId {
  return CLI_AGENTS.some(a => a.id === id);
}

// Re-export registry for convenience
import { MCP_SERVERS } from './registry/mcpServers.js';
import { CLI_AGENTS } from './registry/cliAgents.js';
