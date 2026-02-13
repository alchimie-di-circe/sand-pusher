// Registry Index - Re-exports all registry entries
// This file provides a single import point for all registry data

export { MCP_SERVERS, getMcpServerById, getAllMcpServerIds } from './mcpServers.js';
export type { RegistryEntry } from '../types.js';

export {
  CLI_AGENTS,
  getCliAgentById,
  getAllCliAgentIds,
  type CliAgentEntry
} from './cliAgents.js';

export {
  AI_FRAMEWORKS,
  getAiFrameworkById,
  getAllAiFrameworkIds
} from './aiFrameworks.js';

export {
  FRONTENDS,
  getFrontendById,
  getAllFrontendIds
} from './frontends.js';

export {
  DATABASES,
  getDatabaseById,
  getAllDatabaseIds
} from './databases.js';

export {
  UI_LIBS,
  getUiLibById,
  getAllUiLibIds
} from './uiLibs.js';

export {
  OUTPUT_TARGETS,
  getOutputTargetById,
  getAllOutputTargetIds
} from './outputTargets.js';

// Utility function to get all required environment variables from selected items
export function getAllRequiredEnv(
  mcpServers: string[],
  cliAgents: string[],
  aiFrameworks: string[],
  frontend: string | null,
  database: string | null,
  uiLibs: string[]
): string[] {
  const envSet = new Set<string>();

  // Add MCP server env vars
  for (const id of mcpServers) {
    const server = getMcpServerById(id);
    if (server) {
      server.requiredEnv.forEach(env => envSet.add(env));
    }
  }

  // Add CLI agent env vars
  for (const id of cliAgents) {
    const agent = getCliAgentById(id);
    if (agent) {
      agent.requiredEnv.forEach(env => envSet.add(env));
    }
  }

  // Add AI framework env vars
  for (const id of aiFrameworks) {
    const framework = getAiFrameworkById(id);
    if (framework) {
      framework.requiredEnv.forEach(env => envSet.add(env));
    }
  }

  // Add frontend env vars
  if (frontend) {
    const fe = getFrontendById(frontend);
    if (fe) {
      fe.requiredEnv.forEach(env => envSet.add(env));
    }
  }

  // Add database env vars
  if (database) {
    const db = getDatabaseById(database);
    if (db) {
      db.requiredEnv.forEach(env => envSet.add(env));
    }
  }

  // Add UI lib env vars
  for (const id of uiLibs) {
    const ui = getUiLibById(id);
    if (ui) {
      ui.requiredEnv.forEach(env => envSet.add(env));
    }
  }

  return Array.from(envSet).sort();
}
